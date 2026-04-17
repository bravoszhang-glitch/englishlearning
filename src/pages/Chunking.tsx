import { useState, useMemo } from 'react';
import { chunkGroups, getConceptById, principles } from '../data/words';
import type { Concept } from '../data/words';
import { addRecord, getTodayStr } from '../utils/storage';
import PrincipleModal from '../components/PrincipleModal';
import { speak } from '../utils/speech';

interface Props {
  onBack: () => void;
}

type Phase = 'intro' | 'classify' | 'result';

interface ClassifyItem {
  concept: Concept;
  correctCategory: string;
}

export default function Chunking({ onBack }: Props) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [showPrinciple, setShowPrinciple] = useState(false);
  const [items, setItems] = useState<ClassifyItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [startTime, setStartTime] = useState(0);

  const categories = useMemo(() => chunkGroups.map((g) => g.category), []);

  const startGame = () => {
    // Pick random concepts from all groups, shuffle
    const allItems: ClassifyItem[] = [];
    chunkGroups.forEach((group) => {
      const shuffled = [...group.conceptIds].sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, 3); // 3 per category
      selected.forEach((id) => {
        const concept = getConceptById(id);
        if (concept) {
          allItems.push({ concept, correctCategory: group.category });
        }
      });
    });
    setItems(allItems.sort(() => Math.random() - 0.5));
    setCurrentIdx(0);
    setUserAnswers({});
    setStartTime(Date.now());
    setPhase('classify');
  };

  const selectCategory = (category: string) => {
    const current = items[currentIdx];
    setUserAnswers({ ...userAnswers, [current.concept.id]: category });
    if (currentIdx < items.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      // Finish
      const duration = Math.round((Date.now() - startTime) / 1000);
      const newAnswers = { ...userAnswers, [current.concept.id]: category };
      let correct = 0;
      items.forEach((item) => {
        if (newAnswers[item.concept.id] === item.correctCategory) correct++;
      });
      addRecord({
        date: getTodayStr(),
        module: '单词分类',
        score: correct,
        total: items.length,
        duration,
      });
      setUserAnswers(newAnswers);
      setPhase('result');
    }
  };

  const getResults = () => {
    let correct = 0;
    items.forEach((item) => {
      if (userAnswers[item.concept.id] === item.correctCategory) correct++;
    });
    return { correct, total: items.length };
  };

  const current = items[currentIdx];

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="page-title">单词分类</h2>
        <button
          className="btn-ghost"
          style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--primary)' }}
          onClick={() => setShowPrinciple(true)}
        >
          🧩 原理说明
        </button>
      </div>

      {showPrinciple && (
        <PrincipleModal
          principle={principles.chunking}
          onClose={() => setShowPrinciple(false)}
        />
      )}

      {phase === 'intro' && (
        <div className="fade-in">
          <div
            className="card"
            onClick={() => setShowPrinciple(true)}
            style={{
              marginBottom: 20,
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #00CEC920, #00B89420)',
              border: '1px solid #00CEC930',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: '2rem' }}>🧩</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 2 }}>
                  组块化记忆 · Chunking
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  把一个单词放进正确的类别,大脑就像抽屉一样整整齐齐。
                  点击查看完整原理 →
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12, fontSize: '1rem' }}>训练流程</h3>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.8 }}>
              <p><strong>挑战</strong> — 一个个英语单词出现,你来选它属于哪一类</p>
              <p><strong>目标</strong> — 把单词分组记住(水果?饮料?动物?),比死记更轻松</p>
              <p><strong>意义</strong> — 分对了说明你真懂,分错的单词正好知道哪里要加强</p>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 600, marginBottom: 12 }}>分类预览</div>
            {chunkGroups.map((g) => (
              <div key={g.category} style={{ marginBottom: 10 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 4 }}>
                  {g.category}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                  {g.description}({g.conceptIds.length} 个单词)
                </div>
              </div>
            ))}
          </div>

          <button className="btn-primary" onClick={startGame}>
            开始分类挑战 ⭐
          </button>
        </div>
      )}

      {phase === 'classify' && current && (
        <div className="fade-in">
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              {currentIdx + 1} / {items.length}
            </span>
          </div>
          <div className="progress-bar" style={{ marginBottom: 20 }}>
            <div
              className="progress-bar-fill"
              style={{ width: `${((currentIdx + 1) / items.length) * 100}%` }}
            />
          </div>

          <div className="card" style={{ marginBottom: 20, padding: 24 }}>
            <div style={{
              textAlign: 'center',
              marginBottom: 16,
            }}>
              <div style={{
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                marginBottom: 8,
              }}>
                这个单词属于哪一类?
              </div>
              <h3 style={{
                fontSize: '2rem',
                color: 'var(--primary)',
                marginBottom: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
              }}>
                {current.concept.emoji && <span>{current.concept.emoji}</span>}
                <span>{current.concept.term}</span>
                <button
                  onClick={() => speak(current.concept.term)}
                  style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', padding: 6 }}
                  title="听发音"
                >🔊</button>
              </h3>
              <div style={{
                fontSize: '0.92rem',
                color: '#4A4A4A',
                lineHeight: 1.6,
              }}>
                {current.concept.definition}
              </div>
            </div>

            {current.concept.example && (
              <div style={{
                background: '#F0F4FF',
                border: '1px solid #D0D8F0',
                padding: 10,
                borderRadius: 10,
                fontSize: '0.85rem',
                color: '#3F51B5',
                textAlign: 'center',
              }}>
                📝 {current.concept.example}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => selectCategory(cat)}
                style={{
                  padding: '14px 20px',
                  borderRadius: 12,
                  background: 'var(--bg-card)',
                  border: '2px solid #E8E8F0',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  textAlign: 'left',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span>{cat}</span>
                <span style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>→</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {phase === 'result' && (
        <div className="fade-in">
          {(() => {
            const { correct, total } = getResults();
            const pct = Math.round((correct / total) * 100);
            return (
              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <div style={{ fontSize: '3rem', marginBottom: 8 }}>
                  {pct >= 80 ? '🎯' : pct >= 60 ? '👍' : '💪'}
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 2 }}>
                  {correct} / {total}
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  分类准确率 {pct}%
                </div>
              </div>
            );
          })()}

          {/* Results grouped by category */}
          {chunkGroups.map((group) => {
            const groupItems = items.filter((i) => i.correctCategory === group.category);
            if (groupItems.length === 0) return null;
            return (
              <div key={group.category} className="card" style={{ marginBottom: 12 }}>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 10, color: 'var(--primary)' }}>
                  {group.category}
                </div>
                {groupItems.map((item) => {
                  const userAnswer = userAnswers[item.concept.id];
                  const isCorrect = userAnswer === item.correctCategory;
                  return (
                    <div
                      key={item.concept.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 0',
                        borderBottom: '1px solid #F5F5F5',
                        fontSize: '0.88rem',
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 600 }}>{item.concept.emoji} {item.concept.term}</span>
                        {!isCorrect && (
                          <span style={{ color: 'var(--danger)', fontSize: '0.78rem', marginLeft: 8 }}>
                            你选了「{userAnswer}」
                          </span>
                        )}
                      </div>
                      <span style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)' }}>
                        {isCorrect ? '✓' : '✗'}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button className="btn-secondary" onClick={onBack}>返回首页</button>
            <button className="btn-primary" onClick={startGame}>再来一次</button>
          </div>
        </div>
      )}
    </div>
  );
}
