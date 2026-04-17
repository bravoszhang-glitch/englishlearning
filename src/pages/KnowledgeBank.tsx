import { useMemo, useState, useEffect } from 'react';
import {
  domains,
  DIFFICULTY_LABEL,
  getConceptsByDomain,
} from '../data/words';
import type { Concept } from '../data/words';
import { speak } from '../utils/speech';
import {
  getUserQAs,
  addUserQA,
  deleteUserQA,
  getActiveFilter,
  saveActiveFilter,
} from '../utils/storage';
import type { UserQA, ActiveFilter } from '../utils/storage';

interface Props {
  onBack: () => void;
}

type Item =
  | { kind: 'official'; concept: Concept }
  | { kind: 'user'; qa: UserQA };

const ALL_DOMAIN = { id: 'all', name: '全部', icon: '✨', color: '#6C5CE7' };

export default function KnowledgeBank({ onBack }: Props) {
  const [filter, setFilter] = useState<ActiveFilter>(() => getActiveFilter());
  const [userQAs, setUserQAs] = useState<UserQA[]>(() => getUserQAs());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  // form state
  const [draftQ, setDraftQ] = useState('');
  const [draftA, setDraftA] = useState('');
  const [draftDomain, setDraftDomain] = useState('animals');
  const [draftDiff, setDraftDiff] = useState<1 | 2 | 3>(1);

  useEffect(() => {
    saveActiveFilter(filter);
  }, [filter]);

  const items: Item[] = useMemo(() => {
    const officials: Item[] = getConceptsByDomain(filter.domain)
      .filter((c) => filter.difficulty === 'all' || c.difficulty === filter.difficulty)
      .map((c) => ({ kind: 'official' as const, concept: c }));

    const customs: Item[] = userQAs
      .filter((q) => filter.domain === 'all' || q.domain === filter.domain)
      .filter((q) => filter.difficulty === 'all' || q.difficulty === filter.difficulty)
      .sort((a, b) => b.createdAt - a.createdAt)
      .map((q) => ({ kind: 'user' as const, qa: q }));

    return [...customs, ...officials];
  }, [filter, userQAs]);

  const officialCount = items.filter((i) => i.kind === 'official').length;
  const userCount = items.filter((i) => i.kind === 'user').length;

  const submitQA = () => {
    const q = draftQ.trim();
    const a = draftA.trim();
    if (!q || !a) return;
    addUserQA({
      domain: draftDomain,
      difficulty: draftDiff,
      question: q,
      answer: a,
    });
    setUserQAs(getUserQAs());
    setDraftQ('');
    setDraftA('');
    setShowAdd(false);
  };

  const handleDelete = (id: string) => {
    if (!confirm('删除这条笔记吗？')) return;
    deleteUserQA(id);
    setUserQAs(getUserQAs());
  };

  const colorFor = (domainId: string) =>
    domains.find((d) => d.id === domainId)?.color || '#6C5CE7';
  const iconFor = (domainId: string) =>
    domains.find((d) => d.id === domainId)?.icon || '📘';
  const nameFor = (domainId: string) =>
    domains.find((d) => d.id === domainId)?.name || domainId;

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="page-title">单词本</h2>
        <button
          className="btn-ghost"
          onClick={() => setShowAdd(true)}
          style={{
            marginLeft: 'auto',
            color: 'var(--primary)',
            fontWeight: 600,
            fontSize: '0.85rem',
          }}
        >
          + 添加
        </button>
      </div>

      {/* 介绍卡片 */}
      <div
        className="card"
        style={{
          marginBottom: 14,
          background: 'linear-gradient(135deg, #6C5CE715, #00CEC915)',
          border: '1px solid #6C5CE730',
        }}
      >
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: 4 }}>
          📚 选一个主题和难度开始吧
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.5 }}>
          四个主题 × 三档难度,按需筛选。学到新单词可以「+ 添加」,下次一起复习。
        </div>
      </div>

      {/* 主题筛选 */}
      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
        主题
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
        {[ALL_DOMAIN, ...domains].map((d) => {
          const active = filter.domain === d.id;
          return (
            <button
              key={d.id}
              onClick={() => setFilter({ ...filter, domain: d.id })}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: '0.78rem',
                fontWeight: 600,
                background: active ? d.color : `${d.color}15`,
                color: active ? '#fff' : d.color,
                border: 'none',
              }}
            >
              <span style={{ marginRight: 4 }}>{d.icon}</span>
              {d.name}
            </button>
          );
        })}
      </div>

      {/* 难度筛选 */}
      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
        难度
      </div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {([
          { v: 'all' as const, label: '全部' },
          { v: 1 as const, label: '初级' },
          { v: 2 as const, label: '中级' },
          { v: 3 as const, label: '高级' },
        ]).map((d) => {
          const active = filter.difficulty === d.v;
          return (
            <button
              key={String(d.v)}
              onClick={() => setFilter({ ...filter, difficulty: d.v })}
              style={{
                flex: 1,
                padding: '8px 0',
                borderRadius: 8,
                fontSize: '0.8rem',
                fontWeight: 600,
                background: active ? 'var(--primary)' : '#fff',
                color: active ? '#fff' : 'var(--text-secondary)',
                border: active ? 'none' : '1px solid #E8E8F0',
              }}
            >
              {d.label}
            </button>
          );
        })}
      </div>

      {/* 统计行 */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          fontSize: '0.78rem',
          color: 'var(--text-secondary)',
          marginBottom: 12,
        }}
      >
        <span>📖 官方 {officialCount}</span>
        <span>📝 我的 {userCount}</span>
        <span style={{ marginLeft: 'auto' }}>共 {items.length} 条</span>
      </div>

      {/* 列表 */}
      {items.length === 0 ? (
        <div
          className="card"
          style={{ textAlign: 'center', color: 'var(--text-light)', padding: 30 }}
        >
          <div style={{ fontSize: '2rem', marginBottom: 8 }}>🔍</div>
          <div style={{ fontSize: '0.88rem', marginBottom: 4 }}>这个筛选下还没有内容</div>
          <div style={{ fontSize: '0.78rem' }}>试试切换难度，或自己添加一条</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {items.map((it) => {
            const isUser = it.kind === 'user';
            const id = isUser ? it.qa.id : it.concept.id;
            const domainId = isUser ? it.qa.domain : it.concept.domain;
            const diff = isUser ? it.qa.difficulty : it.concept.difficulty;
            const title = isUser ? it.qa.question : it.concept.term;
            const isOpen = expandedId === id;
            const color = colorFor(domainId);

            return (
              <div
                key={id}
                className="card"
                onClick={() => setExpandedId(isOpen ? null : id)}
                style={{
                  cursor: 'pointer',
                  padding: '14px 16px',
                  borderLeft: `4px solid ${color}`,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: '0.78rem' }}>{iconFor(domainId)}</span>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      color,
                      fontWeight: 600,
                    }}
                  >
                    {nameFor(domainId)}
                  </span>
                  <span
                    className="badge"
                    style={{
                      background: '#F0F0F8',
                      color: 'var(--text-secondary)',
                      fontSize: '0.65rem',
                      padding: '2px 8px',
                    }}
                  >
                    {DIFFICULTY_LABEL[diff]}
                  </span>
                  {isUser && (
                    <span
                      className="badge"
                      style={{
                        background: '#FFF3E0',
                        color: '#E17055',
                        fontSize: '0.65rem',
                        padding: '2px 8px',
                      }}
                    >
                      我的笔记
                    </span>
                  )}
                  <span style={{ marginLeft: 'auto', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                    {isOpen ? '▾' : '▸'}
                  </span>
                </div>

                <div style={{ fontWeight: 600, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
                  {!isUser && (it as { kind: 'official'; concept: Concept }).concept.emoji && (
                    <span>{(it as { kind: 'official'; concept: Concept }).concept.emoji}</span>
                  )}
                  <span>{title}</span>
                  {!isUser && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speak((it as { kind: 'official'; concept: Concept }).concept.term);
                      }}
                      style={{ background: 'none', border: 'none', fontSize: '0.95rem', cursor: 'pointer', padding: 2 }}
                      title="听发音"
                    >🔊</button>
                  )}
                </div>

                {isOpen && (
                  <div className="fade-in" style={{ marginTop: 10 }}>
                    {it.kind === 'official' ? (
                      <>
                        <div
                          style={{
                            fontSize: '0.85rem',
                            lineHeight: 1.6,
                            color: '#444',
                            marginBottom: 10,
                          }}
                        >
                          {it.concept.definition}
                        </div>
                        {it.concept.example && (
                          <div
                            style={{
                              background: '#F0F4FF',
                              border: '1px solid #D0D8F0',
                              color: '#3F51B5',
                              padding: 10,
                              borderRadius: 8,
                              fontSize: '0.85rem',
                              lineHeight: 1.5,
                              marginBottom: 8,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 8,
                            }}
                          >
                            <span>📝 {it.concept.example}</span>
                            <button
                              onClick={(e) => { e.stopPropagation(); speak(it.concept.example || ''); }}
                              style={{ background: 'none', border: 'none', fontSize: '0.95rem', cursor: 'pointer' }}
                            >🔊</button>
                          </div>
                        )}
                        {it.concept.mnemonicHint && (
                          <div
                            style={{
                              background: '#FFF8E1',
                              padding: 8,
                              borderRadius: 6,
                              fontSize: '0.78rem',
                              color: '#8D6E63',
                            }}
                          >
                            💡 {it.concept.mnemonicHint}
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div
                          style={{
                            fontSize: '0.85rem',
                            lineHeight: 1.6,
                            color: '#444',
                            whiteSpace: 'pre-wrap',
                            marginBottom: 10,
                          }}
                        >
                          {it.qa.answer}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <button
                            className="btn-ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(it.qa.id);
                            }}
                            style={{
                              color: 'var(--danger)',
                              fontSize: '0.78rem',
                              padding: '4px 10px',
                            }}
                          >
                            删除
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* 添加 Q&A 弹窗 */}
      {showAdd && (
        <div
          onClick={() => setShowAdd(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            zIndex: 200,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fade-in"
            style={{
              background: '#fff',
              width: '100%',
              maxWidth: 480,
              borderRadius: '20px 20px 0 0',
              padding: 20,
              maxHeight: '92vh',
              overflowY: 'auto',
            }}
          >
            <div
              style={{
                width: 40,
                height: 4,
                background: '#E0E0E0',
                borderRadius: 2,
                margin: '0 auto 14px',
              }}
            />
            <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>添加一个新单词</h3>
            <p
              style={{
                color: 'var(--text-secondary)',
                fontSize: '0.78rem',
                marginBottom: 14,
                lineHeight: 1.5,
              }}
            >
              学到新单词?记到这里,跟书本里的单词一起复习。
            </p>

            <div style={{ marginBottom: 12 }}>
              <label
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  display: 'block',
                  marginBottom: 4,
                }}
              >
                所属主题
              </label>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {domains.map((d) => {
                  const active = draftDomain === d.id;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setDraftDomain(d.id)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 999,
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        background: active ? d.color : `${d.color}15`,
                        color: active ? '#fff' : d.color,
                        border: 'none',
                      }}
                    >
                      <span style={{ marginRight: 4 }}>{d.icon}</span>
                      {d.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  display: 'block',
                  marginBottom: 4,
                }}
              >
                难度
              </label>
              <div style={{ display: 'flex', gap: 6 }}>
                {([1, 2, 3] as const).map((v) => {
                  const active = draftDiff === v;
                  return (
                    <button
                      key={v}
                      onClick={() => setDraftDiff(v)}
                      style={{
                        flex: 1,
                        padding: '8px 0',
                        borderRadius: 8,
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        background: active ? 'var(--primary)' : '#fff',
                        color: active ? '#fff' : 'var(--text-secondary)',
                        border: active ? 'none' : '1px solid #E8E8F0',
                      }}
                    >
                      {DIFFICULTY_LABEL[v]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ marginBottom: 12 }}>
              <label
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  display: 'block',
                  marginBottom: 4,
                }}
              >
                英文单词
              </label>
              <input
                value={draftQ}
                onChange={(e) => setDraftQ(e.target.value)}
                placeholder="例如:flower"
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--text-secondary)',
                  display: 'block',
                  marginBottom: 4,
                }}
              >
                中文意思 / 例句
              </label>
              <textarea
                value={draftA}
                onChange={(e) => setDraftA(e.target.value)}
                placeholder="例如:花 / The flower is pretty."
                style={{ minHeight: 120 }}
              />
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-secondary" onClick={() => setShowAdd(false)}>
                取消
              </button>
              <button
                className="btn-primary"
                onClick={submitQA}
                disabled={!draftQ.trim() || !draftA.trim()}
                style={{
                  opacity: !draftQ.trim() || !draftA.trim() ? 0.5 : 1,
                }}
              >
                保存到单词本
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
