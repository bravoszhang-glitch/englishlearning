import { useState, useEffect } from 'react';
import {
  getSpacedItems,
  saveSpacedItems,
  calculateNextReview,
} from '../utils/storage';
import type { SpacedItem } from '../utils/storage';
import { defaultCards, principles } from '../data/words';
import PrincipleModal from '../components/PrincipleModal';
import { speak } from '../utils/speech';

interface Props {
  onBack: () => void;
}

type Phase = 'list' | 'review' | 'add';

export default function Spaced({ onBack }: Props) {
  const [phase, setPhase] = useState<Phase>('list');
  const [showPrinciple, setShowPrinciple] = useState(false);
  const [items, setItems] = useState<SpacedItem[]>([]);
  const [reviewQueue, setReviewQueue] = useState<SpacedItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');

  useEffect(() => {
    let stored = getSpacedItems();
    if (stored.length === 0) {
      stored = defaultCards.map((c, i) => ({
        id: `default-${i}`,
        front: c.front,
        back: c.back,
        level: 0,
        nextReview: Date.now(),
        lastReview: 0,
        easeFactor: 2.5,
        interval: 0,
      }));
      saveSpacedItems(stored);
    }
    setItems(stored);
  }, []);

  const dueItems = items.filter((item) => item.nextReview <= Date.now());
  const masteredItems = items.filter((item) => item.level >= 3);

  const startReview = () => {
    const due = items
      .filter((item) => item.nextReview <= Date.now())
      .sort((a, b) => a.nextReview - b.nextReview);
    if (due.length === 0) return;
    setReviewQueue(due);
    setCurrentIdx(0);
    setShowAnswer(false);
    setPhase('review');
  };

  const rateCard = (quality: number) => {
    const current = reviewQueue[currentIdx];
    const updated = calculateNextReview(current, quality);
    const newItems = items.map((item) =>
      item.id === current.id ? updated : item
    );
    setItems(newItems);
    saveSpacedItems(newItems);

    if (currentIdx < reviewQueue.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setShowAnswer(false);
    } else {
      setPhase('list');
    }
  };

  const addCard = () => {
    if (!newFront.trim() || !newBack.trim()) return;
    const newItem: SpacedItem = {
      id: `custom-${Date.now()}`,
      front: newFront.trim(),
      back: newBack.trim(),
      level: 0,
      nextReview: Date.now(),
      lastReview: 0,
      easeFactor: 2.5,
      interval: 0,
    };
    const newItems = [...items, newItem];
    setItems(newItems);
    saveSpacedItems(newItems);
    setNewFront('');
    setNewBack('');
    setPhase('list');
  };

  const deleteCard = (id: string) => {
    const newItems = items.filter((item) => item.id !== id);
    setItems(newItems);
    saveSpacedItems(newItems);
  };

  const currentCard = reviewQueue[currentIdx];

  const getLevelLabel = (level: number) => {
    if (level === 0) return { text: '新卡片', color: 'var(--text-light)' };
    if (level === 1) return { text: '初学', color: 'var(--danger)' };
    if (level === 2) return { text: '学习中', color: '#E17055' };
    if (level >= 3) return { text: '已掌握', color: 'var(--success)' };
    return { text: '未知', color: 'var(--text-light)' };
  };

  // Render code blocks in card back
  const renderBack = (text: string) => {
    const parts = text.split(/(```python\n[\s\S]*?\n```)/);
    return parts.map((part, i) => {
      if (part.startsWith('```python\n')) {
        const code = part.replace(/```python\n/, '').replace(/\n```$/, '');
        return (
          <pre
            key={i}
            style={{
              background: '#1E1E2E',
              color: '#CDD6F4',
              padding: 12,
              borderRadius: 8,
              fontSize: '0.78rem',
              lineHeight: 1.5,
              overflow: 'auto',
              margin: '8px 0',
            }}
          >
            <code>{code}</code>
          </pre>
        );
      }
      return (
        <span key={i} style={{ whiteSpace: 'pre-wrap' }}>
          {part}
        </span>
      );
    });
  };

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="page-title">间隔复习</h2>
        <button
          className="btn-ghost"
          style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--primary)' }}
          onClick={() => setShowPrinciple(true)}
        >
          📈 原理说明
        </button>
      </div>

      {showPrinciple && (
        <PrincipleModal
          principle={principles.spaced}
          onClose={() => setShowPrinciple(false)}
        />
      )}

      {phase === 'list' && (
        <div className="fade-in">
          {/* Principle card */}
          <div
            className="card"
            onClick={() => setShowPrinciple(true)}
            style={{
              marginBottom: 16,
              cursor: 'pointer',
              background: 'linear-gradient(135deg, #00B89420, #6C5CE720)',
              border: '1px solid #00B89430',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: '2rem' }}>📈</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 2 }}>
                  间隔重复 + 测试效应
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5 }}>
                  SM-2 算法根据你的回忆表现动态调整复习间隔。点击查看原理 →
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="card" style={{
            background: 'linear-gradient(135deg, #00B894, #00CEC9)',
            color: 'white',
            marginBottom: 16,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-around' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{dueItems.length}</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>待复习</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{masteredItems.length}</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>已掌握</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{items.length}</div>
                <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>总卡片</div>
              </div>
            </div>
          </div>

          {/* Memory strength chart */}
          <div className="card" style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 600, marginBottom: 12, fontSize: '0.9rem' }}>
              记忆强度分布
            </div>
            <div style={{ display: 'flex', gap: 4, height: 60, alignItems: 'flex-end' }}>
              {[
                { level: 0, label: '新', color: '#DDD' },
                { level: 1, label: '初学', color: '#FF7675' },
                { level: 2, label: '学习', color: '#FDCB6E' },
                { level: 3, label: '掌握', color: '#00B894' },
                { level: 4, label: '熟练', color: '#00CEC9' },
                { level: 5, label: '精通', color: '#6C5CE7' },
              ].map((l) => {
                const count = items.filter((i) => i.level === l.level).length;
                const height = items.length > 0 ? (count / items.length) * 100 : 0;
                return (
                  <div key={l.level} style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginBottom: 2 }}>
                      {count || ''}
                    </div>
                    <div style={{
                      height: `${Math.max(height, 4)}%`,
                      background: l.color,
                      borderRadius: '4px 4px 0 0',
                      minHeight: 4,
                      transition: 'height 0.3s',
                    }} />
                    <div style={{ fontSize: '0.6rem', color: 'var(--text-light)', marginTop: 4 }}>
                      {l.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <button
              className="btn-primary"
              onClick={startReview}
              disabled={dueItems.length === 0}
              style={{ opacity: dueItems.length === 0 ? 0.5 : 1 }}
            >
              {dueItems.length > 0 ? `开始复习 (${dueItems.length})` : '暂无待复习卡片'}
            </button>
          </div>
          <button className="btn-secondary" onClick={() => setPhase('add')} style={{ marginBottom: 16 }}>
            + 添加自定义卡片
          </button>

          {/* Card list */}
          <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 10 }}>
            所有卡片 ({items.length})
          </div>
          {items.map((item) => {
            const level = getLevelLabel(item.level);
            return (
              <div
                key={item.id}
                className="card"
                style={{ marginBottom: 8, padding: '12px 14px' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: 4 }}>
                      {item.front}
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{
                        fontSize: '0.7rem',
                        color: level.color,
                        fontWeight: 600,
                      }}>
                        ● {level.text}
                      </span>
                      {item.interval > 0 && (
                        <span style={{ fontSize: '0.68rem', color: 'var(--text-light)' }}>
                          间隔 {item.interval}天
                        </span>
                      )}
                      {item.nextReview <= Date.now() && (
                        <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>
                          待复习
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    className="btn-ghost"
                    onClick={() => deleteCard(item.id)}
                    style={{ color: 'var(--danger)', fontSize: '0.78rem', padding: '2px 6px' }}
                  >
                    删除
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {phase === 'review' && currentCard && (
        <div className="fade-in" style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--text-secondary)', marginBottom: 8, fontSize: '0.85rem' }}>
            {currentIdx + 1} / {reviewQueue.length}
          </div>
          <div className="progress-bar" style={{ marginBottom: 24 }}>
            <div
              className="progress-bar-fill"
              style={{ width: `${((currentIdx + 1) / reviewQueue.length) * 100}%` }}
            />
          </div>

          <div
            className="card"
            onClick={() => !showAnswer && setShowAnswer(true)}
            style={{
              padding: 28,
              marginBottom: 20,
              cursor: showAnswer ? 'default' : 'pointer',
              minHeight: 220,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textAlign: 'left',
            }}
          >
            <div style={{
              fontSize: '1.8rem',
              fontWeight: 700,
              marginBottom: showAnswer ? 16 : 0,
              color: 'var(--primary)',
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
            }}>
              <span>{currentCard.front}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  const text = currentCard.front.replace(/[^\x00-\x7F]/g, '').trim();
                  speak(text || currentCard.front);
                }}
                style={{ background: 'none', border: 'none', fontSize: '1.4rem', cursor: 'pointer', padding: 6 }}
                title="听发音"
              >🔊</button>
            </div>
            {showAnswer ? (
              <div className="fade-in">
                <div style={{
                  width: '100%',
                  height: 1,
                  background: '#E8E8F0',
                  margin: '0 0 16px',
                }} />
                <div style={{
                  fontSize: '0.9rem',
                  lineHeight: 1.7,
                  color: '#4A4A4A',
                }}>
                  {renderBack(currentCard.back)}
                </div>
              </div>
            ) : (
              <div style={{
                color: 'var(--text-light)',
                marginTop: 16,
                fontSize: '0.85rem',
                textAlign: 'center',
              }}>
                先在心里想一下中文意思,再点一下看答案
              </div>
            )}
          </div>

          {showAnswer && (
            <div className="fade-in">
              <div style={{ color: 'var(--text-secondary)', marginBottom: 12, fontSize: '0.85rem' }}>
                这个单词记得怎么样?
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {[
                  { q: 1, label: '全忘了', emoji: '😵', bg: 'rgba(255,118,117,0.1)', color: 'var(--danger)' },
                  { q: 3, label: '有点糊', emoji: '🤔', bg: 'rgba(253,203,110,0.15)', color: '#E17055' },
                  { q: 4, label: '想起来', emoji: '😊', bg: 'rgba(0,184,148,0.1)', color: 'var(--success)' },
                  { q: 5, label: '太熟啦', emoji: '⭐', bg: 'rgba(108,92,231,0.1)', color: 'var(--primary)' },
                ].map((opt) => (
                  <button
                    key={opt.q}
                    onClick={() => rateCard(opt.q)}
                    style={{
                      flex: 1,
                      padding: '12px 4px',
                      borderRadius: 10,
                      background: opt.bg,
                      color: opt.color,
                      fontWeight: 600,
                      fontSize: '0.78rem',
                    }}
                  >
                    <div style={{ fontSize: '1.2rem' }}>{opt.emoji}</div>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'add' && (
        <div className="fade-in">
          <div className="card" style={{ marginBottom: 20 }}>
            <h3 style={{ marginBottom: 16, fontSize: '1rem' }}>添加自己的单词卡</h3>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                正面(英文单词)
              </label>
              <input
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="例如:flower"
              />
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: 6 }}>
                背面(中文意思 / 例句)
              </label>
              <textarea
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                placeholder="例如:花 / The flower is pretty."
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn-secondary" onClick={() => setPhase('list')}>取消</button>
            <button className="btn-primary" onClick={addCard}>保存卡片</button>
          </div>
        </div>
      )}
    </div>
  );
}
