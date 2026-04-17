import { useState, useCallback } from 'react';
import { palaceScenes, getAllConcepts, principles } from '../data/words';
import type { Concept } from '../data/words';
import { addRecord, getTodayStr } from '../utils/storage';
import PrincipleModal from '../components/PrincipleModal';
import { speak } from '../utils/speech';

interface Props {
  onBack: () => void;
}

type Phase = 'intro' | 'place' | 'recall' | 'result';

interface Placement {
  scene: string;
  location: string;
  visualHint: string;
  concept: Concept;
}

export default function Palace({ onBack }: Props) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [showPrinciple, setShowPrinciple] = useState(false);
  const [sceneCount, setSceneCount] = useState(2);
  const [placements, setPlacements] = useState<Placement[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [startTime, setStartTime] = useState(0);
  const [userImagery, setUserImagery] = useState<Record<string, string>>({});

  const startGame = useCallback(() => {
    const scenes = [...palaceScenes].sort(() => Math.random() - 0.5).slice(0, sceneCount);
    const concepts = [...getAllConcepts()]
      .sort(() => Math.random() - 0.5)
      .slice(0, sceneCount * 4);

    const newPlacements: Placement[] = [];
    let idx = 0;
    for (const scene of scenes) {
      for (const loc of scene.locations) {
        if (idx < concepts.length) {
          newPlacements.push({
            scene: scene.name,
            location: loc.name,
            visualHint: loc.visualHint,
            concept: concepts[idx],
          });
          idx++;
        }
      }
    }
    setPlacements(newPlacements);
    setCurrentIdx(0);
    setAnswers({});
    setUserImagery({});
    setStartTime(Date.now());
    setPhase('place');
  }, [sceneCount]);

  const nextPlacement = () => {
    if (currentIdx < placements.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setCurrentIdx(0);
      setPhase('recall');
    }
  };

  const submitRecall = () => {
    const duration = Math.round((Date.now() - startTime) / 1000);
    let correct = 0;
    placements.forEach((p) => {
      const key = `${p.scene}-${p.location}`;
      const ans = (answers[key] || '').trim().toLowerCase();
      const term = p.concept.term.toLowerCase();
      const shortTerm = p.concept.term.split('（')[0].toLowerCase();
      if (ans && (term.includes(ans) || ans.includes(shortTerm) || shortTerm.includes(ans))) {
        correct++;
      }
    });
    addRecord({
      date: getTodayStr(),
      module: '记忆宫殿',
      score: correct,
      total: placements.length,
      duration,
    });
    setPhase('result');
  };

  // Group by scene
  const sceneGroups = placements.reduce((acc, p) => {
    if (!acc[p.scene]) acc[p.scene] = [];
    acc[p.scene].push(p);
    return acc;
  }, {} as Record<string, Placement[]>);

  const current = placements[currentIdx];
  const currentScene = palaceScenes.find((s) => s.name === current?.scene);

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="page-title">记忆宫殿</h2>
        <button
          className="btn-ghost"
          style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--primary)' }}
          onClick={() => setShowPrinciple(true)}
        >
          🏛️ 原理说明
        </button>
      </div>

      {showPrinciple && (
        <PrincipleModal
          principle={principles.palace}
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
              background: 'linear-gradient(135deg, #E1705520, #FF767520)',
              border: '1px solid #E1705530',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: '2rem' }}>🏛️</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 2 }}>
                  位置记忆法 · Method of Loci
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  利用空间记忆，把知识点「放置」在你熟悉的场景中。
                  点击查看完整原理 →
                </div>
              </div>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 12, fontSize: '1rem' }}>训练流程</h3>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.8 }}>
              <p><strong>放置阶段</strong> — 在每个场景位置,你会看到一个英语单词。</p>
              <p>请在脑中创造一个<strong>生动好玩的画面</strong>,把单词和位置联系起来。</p>
              <p><strong>回忆阶段</strong> — 在脑中「走」一遍路线,说出每个位置的单词。</p>
            </div>
          </div>

          <div className="card" style={{ marginBottom: 20 }}>
            <div style={{ marginBottom: 12, fontWeight: 600 }}>选择场景数量</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setSceneCount(n)}
                  style={{
                    flex: 1,
                    padding: '12px 0',
                    borderRadius: 8,
                    fontWeight: 600,
                    background: sceneCount === n ? '#E17055' : 'var(--bg)',
                    color: sceneCount === n ? 'white' : 'var(--text)',
                    border: sceneCount === n ? 'none' : '1px solid #E8E8F0',
                  }}
                >
                  <div>{n}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.7, marginTop: 2 }}>
                    {n * 4} 知识点
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ fontWeight: 600, marginBottom: 10, fontSize: '0.95rem' }}>场景列表</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
            {palaceScenes.map((s) => (
              <div
                key={s.name}
                className="card"
                style={{ padding: '10px 14px', flex: '1 1 45%' }}
              >
                <span style={{ fontSize: '1.3rem' }}>{s.icon}</span>
                <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{s.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {s.locations.length} 个位置
                </div>
              </div>
            ))}
          </div>

          <button className="btn-primary" onClick={startGame}>
            开始训练
          </button>
        </div>
      )}

      {phase === 'place' && current && (
        <div className="fade-in" key={currentIdx}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              {currentIdx + 1} / {placements.length}
            </span>
          </div>
          <div className="progress-bar" style={{ marginBottom: 20 }}>
            <div
              className="progress-bar-fill"
              style={{ width: `${((currentIdx + 1) / placements.length) * 100}%` }}
            />
          </div>

          {/* Scene & Location */}
          <div className="card" style={{ marginBottom: 12, textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 6 }}>{currentScene?.icon}</div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
              {current.scene}
            </div>
            <div style={{
              color: 'var(--primary)',
              fontWeight: 600,
              fontSize: '0.95rem',
              marginTop: 4,
            }}>
              📍 {current.location}
            </div>
            <div style={{
              color: 'var(--text-secondary)',
              fontSize: '0.82rem',
              marginTop: 4,
              fontStyle: 'italic',
            }}>
              {current.visualHint}
            </div>
          </div>

          {/* Concept to place */}
          <div className="card" style={{ marginBottom: 12, borderLeft: '4px solid var(--primary)' }}>
            <span className="badge badge-primary" style={{ marginBottom: 8 }}>
              {current.concept.category}
            </span>
            <h3 style={{ fontSize: '1.6rem', color: 'var(--primary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
              {current.concept.emoji && <span>{current.concept.emoji}</span>}
              <span>{current.concept.term}</span>
              <button
                onClick={() => speak(current.concept.term)}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', padding: 4 }}
                title="听发音"
              >🔊</button>
            </h3>
            <div style={{ fontSize: '0.88rem', color: '#4A4A4A', lineHeight: 1.6, marginBottom: 10 }}>
              {current.concept.definition}
            </div>
            {current.concept.mnemonicHint && (
              <div style={{
                fontSize: '0.82rem',
                color: '#5D4037',
                background: '#FFF8E1',
                padding: '8px 10px',
                borderRadius: 8,
              }}>
                💡 {current.concept.mnemonicHint}
              </div>
            )}
          </div>

          {/* User imagery input */}
          <div className="card" style={{ marginBottom: 16, background: '#FAFBFF' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 6 }}>
              ✍️ 你的视觉联想（可选但推荐）
            </div>
            <input
              value={userImagery[`${current.scene}-${current.location}`] || ''}
              onChange={(e) => setUserImagery({
                ...userImagery,
                [`${current.scene}-${current.location}`]: e.target.value,
              })}
              placeholder={`想象 ${current.concept.term} 在${current.location}是什么画面?`}
              style={{ fontSize: '0.85rem', padding: '10px 12px' }}
            />
          </div>

          <button className="btn-primary" onClick={nextPlacement}>
            {currentIdx < placements.length - 1 ? '下一个位置 →' : '全部放好了，开始回忆'}
          </button>
        </div>
      )}

      {phase === 'recall' && (
        <div className="fade-in">
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700, marginBottom: 6, fontSize: '1rem' }}>
              🧠 在脑中走一遍路线
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>
              回想每个场景的每个位置,你放了什么英语单词?写出来即可(大小写不影响)。
            </p>
          </div>

          {Object.entries(sceneGroups).map(([scene, items]) => {
            const sceneInfo = palaceScenes.find((s) => s.name === scene);
            return (
              <div key={scene} className="card" style={{ marginBottom: 12 }}>
                <div style={{ fontWeight: 700, marginBottom: 12, fontSize: '1.05rem' }}>
                  {sceneInfo?.icon} {scene}
                </div>
                {items.map((p) => {
                  const key = `${p.scene}-${p.location}`;
                  return (
                    <div key={key} style={{ marginBottom: 10 }}>
                      <div style={{
                        fontSize: '0.82rem',
                        color: 'var(--text-secondary)',
                        marginBottom: 4,
                      }}>
                        📍 {p.location}
                        {userImagery[key] && (
                          <span style={{ color: 'var(--text-light)', fontStyle: 'italic' }}>
                            {' '}— {userImagery[key]}
                          </span>
                        )}
                      </div>
                      <input
                        value={answers[key] || ''}
                        onChange={(e) => setAnswers({ ...answers, [key]: e.target.value })}
                        placeholder="放了什么单词?"
                        style={{ fontSize: '0.88rem', padding: '10px 12px' }}
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}

          <button className="btn-primary" style={{ marginTop: 8 }} onClick={submitRecall}>
            提交答案
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div className="fade-in">
          {(() => {
            let correct = 0;
            placements.forEach((p) => {
              const key = `${p.scene}-${p.location}`;
              const ans = (answers[key] || '').trim().toLowerCase();
              const term = p.concept.term.toLowerCase();
              const shortTerm = p.concept.term.split('（')[0].toLowerCase();
              if (ans && (term.includes(ans) || ans.includes(shortTerm) || shortTerm.includes(ans))) {
                correct++;
              }
            });
            const pct = Math.round((correct / placements.length) * 100);
            return (
              <div style={{ textAlign: 'center', marginBottom: 20 }}>
                <div style={{ fontSize: '3rem', marginBottom: 8 }}>
                  {pct >= 80 ? '🏆' : pct >= 50 ? '🏰' : '💪'}
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 2 }}>
                  {correct} / {placements.length}
                </div>
                <div style={{ color: 'var(--text-secondary)' }}>
                  回忆准确率 {pct}%
                </div>
              </div>
            );
          })()}

          {Object.entries(sceneGroups).map(([scene, items]) => {
            const sceneInfo = palaceScenes.find((s) => s.name === scene);
            return (
              <div key={scene} className="card" style={{ marginBottom: 12 }}>
                <div style={{ fontWeight: 700, marginBottom: 10, color: 'var(--primary)' }}>
                  {sceneInfo?.icon} {scene}
                </div>
                {items.map((p) => {
                  const key = `${p.scene}-${p.location}`;
                  const ans = (answers[key] || '').trim().toLowerCase();
                  const shortTerm = p.concept.term.split('（')[0].toLowerCase();
                  const isCorrect = ans && (
                    p.concept.term.toLowerCase().includes(ans) ||
                    ans.includes(shortTerm) ||
                    shortTerm.includes(ans)
                  );
                  return (
                    <div
                      key={key}
                      style={{
                        padding: '8px 0',
                        borderBottom: '1px solid #F5F5F5',
                        fontSize: '0.88rem',
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}>
                        <div>
                          <span style={{ color: 'var(--text-secondary)' }}>
                            📍 {p.location}:
                          </span>
                          <strong style={{ color: 'var(--primary)' }}>
                            {p.concept.emoji} {p.concept.term}
                          </strong>
                          <button
                            onClick={(e) => { e.stopPropagation(); speak(p.concept.term); }}
                            style={{ background: 'none', border: 'none', fontSize: '0.9rem', cursor: 'pointer', marginLeft: 4 }}
                          >🔊</button>
                        </div>
                        <span style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)' }}>
                          {isCorrect ? '✓' : ans ? '✗' : '—'}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                        {p.concept.definition.slice(0, 60)}...
                      </div>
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
