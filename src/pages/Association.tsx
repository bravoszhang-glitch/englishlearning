import { useState, useEffect, useCallback } from 'react';
import { associationChains, getConceptById, principles } from '../data/words';
import type { Concept } from '../data/words';
import { addRecord, getTodayStr } from '../utils/storage';
import PrincipleModal from '../components/PrincipleModal';
import { speak } from '../utils/speech';

interface Props {
  onBack: () => void;
}

type Phase = 'intro' | 'learn' | 'story' | 'recall' | 'result';

export default function Association({ onBack }: Props) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [showPrinciple, setShowPrinciple] = useState(false);
  const [chain, setChain] = useState(associationChains[0]);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [currentLearnIdx, setCurrentLearnIdx] = useState(0);
  const [story, setStory] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startTime, setStartTime] = useState(0);

  const startGame = useCallback((selectedChain: typeof chain) => {
    setChain(selectedChain);
    const loaded = selectedChain.conceptIds
      .map(getConceptById)
      .filter(Boolean) as Concept[];
    setConcepts(loaded);
    setCurrentLearnIdx(0);
    setStory('');
    setAnswers({});
    setStartTime(Date.now());
    setPhase('learn');
  }, []);

  // Auto advance in learn phase
  const [learnTimer, setLearnTimer] = useState(0);
  useEffect(() => {
    if (phase !== 'learn' || learnTimer <= 0) return;
    const t = setTimeout(() => setLearnTimer(learnTimer - 1), 1000);
    return () => clearTimeout(t);
  }, [learnTimer, phase]);

  const startLearnConcept = useCallback(() => {
    setLearnTimer(15); // 15 seconds per concept
  }, []);

  useEffect(() => {
    if (phase === 'learn') startLearnConcept();
  }, [phase, currentLearnIdx, startLearnConcept]);

  const nextConcept = () => {
    if (currentLearnIdx < concepts.length - 1) {
      setCurrentLearnIdx(currentLearnIdx + 1);
    } else {
      setPhase('story');
    }
  };

  const finishRecall = () => {
    const duration = Math.round((Date.now() - startTime) / 1000);
    let correct = 0;
    concepts.forEach((c) => {
      const ans = (answers[c.id] || '').trim().toLowerCase();
      if (ans && (
        c.definition.toLowerCase().includes(ans) ||
        c.term.toLowerCase().includes(ans) ||
        ans.includes(c.term.replace(/（.*）/, '').toLowerCase())
      )) {
        correct++;
      }
    });
    addRecord({
      date: getTodayStr(),
      module: '故事联想',
      score: correct,
      total: concepts.length,
      duration,
    });
    setPhase('result');
  };

  const getScore = () => {
    let correct = 0;
    concepts.forEach((c) => {
      const ans = (answers[c.id] || '').trim().toLowerCase();
      if (ans && (
        c.definition.toLowerCase().includes(ans) ||
        c.term.toLowerCase().includes(ans) ||
        ans.includes(c.term.replace(/（.*）/, '').toLowerCase())
      )) {
        correct++;
      }
    });
    return correct;
  };

  const currentConcept = concepts[currentLearnIdx];

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="page-title">故事联想</h2>
        <button
          className="btn-ghost"
          style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--primary)' }}
          onClick={() => setShowPrinciple(true)}
        >
          🧬 原理说明
        </button>
      </div>

      {showPrinciple && (
        <PrincipleModal
          principle={principles.association}
          onClose={() => setShowPrinciple(false)}
        />
      )}

      {phase === 'intro' && (
        <div className="fade-in">
          {/* Brief principle intro */}
          <div
            className="card"
            onClick={() => setShowPrinciple(true)}
            style={{
              marginBottom: 20,
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #667eea20, #764ba220)',
              border: '1px solid #667eea30',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: '2rem' }}>🧬</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 2 }}>
                  精细化编码 · Elaborative Encoding
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  把一组单词用一个小故事串起来,大脑更容易记住。
                  点击查看完整原理 →
                </div>
              </div>
            </div>
          </div>

          {/* How it works */}
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12, fontSize: '1rem' }}>训练流程</h3>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.8 }}>
              <p><strong>第一步</strong> — 逐个学习一组有故事关联的英语单词</p>
              <p><strong>第二步</strong> — 用你自己的话编一个小故事把它们串起来</p>
              <p><strong>第三步</strong> — 看着每个单词,说出它的中文意思</p>
            </div>
          </div>

          {/* Chain selection */}
          <div style={{ fontWeight: 600, marginBottom: 12, fontSize: '0.95rem' }}>
            选一个故事开始学
          </div>
          {associationChains.map((c, i) => {
            const concepts = c.conceptIds.map(getConceptById).filter(Boolean) as Concept[];
            return (
              <div
                key={i}
                className="card"
                style={{ marginBottom: 10, cursor: 'pointer' }}
                onClick={() => startGame(c)}
              >
                <div style={{ fontWeight: 700, marginBottom: 4, fontSize: '0.95rem' }}>
                  {c.title}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: 8 }}>
                  {c.description}
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {concepts.map((concept) => (
                    <span
                      key={concept.id}
                      className="badge"
                      style={{
                        background: concept.difficulty === 1 ? '#E8F5E9' : concept.difficulty === 2 ? '#FFF3E0' : '#FCE4EC',
                        color: concept.difficulty === 1 ? '#2E7D32' : concept.difficulty === 2 ? '#E65100' : '#C62828',
                        fontSize: '0.75rem',
                      }}
                    >
                      {concept.emoji} {concept.term}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {phase === 'learn' && currentConcept && (
        <div className="fade-in">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 8,
          }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              {currentLearnIdx + 1} / {concepts.length}
            </span>
            <span style={{
              fontSize: '0.85rem',
              fontWeight: 600,
              color: learnTimer <= 5 ? 'var(--danger)' : 'var(--text-secondary)',
            }}>
              {learnTimer}s
            </span>
          </div>
          <div className="progress-bar" style={{ marginBottom: 20 }}>
            <div
              className="progress-bar-fill"
              style={{ width: `${((currentLearnIdx + 1) / concepts.length) * 100}%` }}
            />
          </div>

          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 12,
            }}>
              <span className="badge badge-primary">{currentConcept.category}</span>
              <span className="badge" style={{
                background: currentConcept.difficulty === 1 ? '#E8F5E9' : currentConcept.difficulty === 2 ? '#FFF3E0' : '#FCE4EC',
                color: currentConcept.difficulty === 1 ? '#2E7D32' : currentConcept.difficulty === 2 ? '#E65100' : '#C62828',
              }}>
                {'★'.repeat(currentConcept.difficulty)}
              </span>
            </div>

            <h3 style={{ fontSize: '2rem', marginBottom: 10, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 12 }}>
              {currentConcept.emoji && <span>{currentConcept.emoji}</span>}
              <span>{currentConcept.term}</span>
              <button
                onClick={() => speak(currentConcept.term)}
                style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', padding: 6 }}
                title="听发音"
              >🔊</button>
            </h3>

            <div style={{
              fontSize: '1rem',
              lineHeight: 1.7,
              color: '#4A4A4A',
              marginBottom: 14,
            }}>
              {currentConcept.definition}
            </div>

            {currentConcept.example && (
              <div style={{
                background: '#F0F4FF',
                border: '1px solid #D0D8F0',
                padding: 12,
                borderRadius: 10,
                fontSize: '0.92rem',
                color: '#3F51B5',
                marginBottom: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                justifyContent: 'space-between',
              }}>
                <span>📝 {currentConcept.example}</span>
                <button
                  onClick={() => speak(currentConcept.example || '')}
                  style={{ background: 'none', border: 'none', fontSize: '1rem', cursor: 'pointer' }}
                  title="听例句"
                >🔊</button>
              </div>
            )}

            {currentConcept.mnemonicHint && (
              <div style={{
                background: '#FFF8E1',
                border: '1px solid #FFE082',
                padding: 12,
                borderRadius: 10,
                fontSize: '0.85rem',
                color: '#5D4037',
              }}>
                💡 <strong>助记</strong>：{currentConcept.mnemonicHint}
              </div>
            )}
          </div>

          <button className="btn-primary" onClick={nextConcept}>
            {currentLearnIdx < concepts.length - 1 ? '下一个单词 →' : '全部学完,开始编故事'}
          </button>
        </div>
      )}

      {phase === 'story' && (
        <div className="fade-in">
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 10, fontSize: '1rem' }}>
              ✍️ 编一个你自己的小故事
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: 12 }}>
              用一个好玩的故事把这些英语单词串起来。你自己编的故事比老师讲的更好记!
            </p>
            <div style={{
              background: 'var(--bg)',
              padding: 12,
              borderRadius: 10,
              marginBottom: 12,
              fontSize: '0.85rem',
            }}>
              <div style={{ fontWeight: 600, marginBottom: 6, color: 'var(--primary)' }}>
                这组单词:
              </div>
              {concepts.map((c) => (
                <div key={c.id} style={{ marginBottom: 4, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>• {c.emoji} <strong>{c.term}</strong> — {c.definition}</span>
                  <button
                    onClick={() => speak(c.term)}
                    style={{ background: 'none', border: 'none', fontSize: '0.9rem', cursor: 'pointer' }}
                  >🔊</button>
                </div>
              ))}
            </div>
            <div style={{
              background: '#F0F4FF',
              border: '1px solid #D0D8F0',
              padding: 12,
              borderRadius: 10,
              fontSize: '0.82rem',
              color: '#546E7A',
              lineHeight: 1.6,
            }}>
              <strong>老师的小提示:</strong>{chain.narrative}
            </div>
          </div>

          <textarea
            value={story}
            onChange={(e) => setStory(e.target.value)}
            placeholder="用你自己的话编一个小故事把这些单词串起来...&#10;&#10;想象一下:这些东西在一起会发生什么好玩的事情?"
            style={{ marginBottom: 16, minHeight: 140 }}
          />
          <button
            className="btn-primary"
            onClick={() => setPhase('recall')}
            disabled={!story.trim()}
            style={{ opacity: story.trim() ? 1 : 0.5 }}
          >
            编好啦,来试试能记多少
          </button>
        </div>
      )}

      {phase === 'recall' && (
        <div className="fade-in">
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 6, fontSize: '1rem' }}>
              🧠 来试试能记多少
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>
              想想刚才的故事,把每个单词的中文意思写出来。
              写错了没关系,重要的是用脑袋回忆一遍!
            </p>
          </div>

          {concepts.map((c) => (
            <div key={c.id} className="card" style={{ marginBottom: 10 }}>
              <div style={{
                fontWeight: 700,
                color: 'var(--primary)',
                marginBottom: 8,
                fontSize: '1.3rem',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}>
                {c.emoji && <span>{c.emoji}</span>}
                <span>{c.term}</span>
                <button
                  onClick={() => speak(c.term)}
                  style={{ background: 'none', border: 'none', fontSize: '1rem', cursor: 'pointer' }}
                >🔊</button>
              </div>
              <input
                value={answers[c.id] || ''}
                onChange={(e) => setAnswers({ ...answers, [c.id]: e.target.value })}
                placeholder="中文意思是?"
                style={{ fontSize: '0.95rem', padding: '10px 12px' }}
              />
            </div>
          ))}

          <button className="btn-primary" style={{ marginTop: 8 }} onClick={finishRecall}>
            我写完啦,看结果
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div className="fade-in">
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            {(() => {
              const score = getScore();
              const pct = Math.round((score / concepts.length) * 100);
              return (
                <>
                  <div style={{ fontSize: '3rem', marginBottom: 8 }}>
                    {pct >= 80 ? '🎉' : pct >= 50 ? '👍' : '💪'}
                  </div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 2 }}>
                    {score} / {concepts.length}
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    记住了 {pct}% 的单词!
                  </div>
                </>
              );
            })()}
          </div>

          {/* Detailed comparison */}
          {concepts.map((c) => {
            const ans = (answers[c.id] || '').trim();
            const isCorrect = ans && (
              c.definition.toLowerCase().includes(ans.toLowerCase()) ||
              c.term.toLowerCase().includes(ans.toLowerCase()) ||
              ans.toLowerCase().includes(c.term.replace(/（.*）/, '').toLowerCase())
            );
            return (
              <div
                key={c.id}
                className="card"
                style={{
                  marginBottom: 10,
                  borderLeft: `4px solid ${isCorrect ? 'var(--success)' : 'var(--danger)'}`,
                }}
              >
                <div style={{
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  marginBottom: 6,
                  display: 'flex',
                  justifyContent: 'space-between',
                }}>
                  <span>{c.term}</span>
                  <span style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)' }}>
                    {isCorrect ? '✓' : '✗'}
                  </span>
                </div>
                <div style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                  marginBottom: ans ? 8 : 0,
                }}>
                  <strong>正确定义：</strong>{c.definition}
                </div>
                {ans && (
                  <div style={{
                    fontSize: '0.82rem',
                    padding: '8px 10px',
                    background: isCorrect ? '#E8F5E920' : '#FFEBEE40',
                    borderRadius: 6,
                    color: isCorrect ? '#2E7D32' : '#C62828',
                  }}>
                    你的回答：{ans}
                  </div>
                )}
                {c.mnemonicHint && (
                  <div style={{ fontSize: '0.8rem', color: '#8D6E63', marginTop: 6 }}>
                    💡 {c.mnemonicHint}
                  </div>
                )}
              </div>
            );
          })}

          {story && (
            <div className="card" style={{ marginTop: 12, marginBottom: 16 }}>
              <div style={{ fontWeight: 600, marginBottom: 6, fontSize: '0.9rem' }}>你的联想叙事</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                {story}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn-secondary" onClick={onBack}>返回首页</button>
            <button className="btn-primary" onClick={() => setPhase('intro')}>
              选择其他概念链
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
