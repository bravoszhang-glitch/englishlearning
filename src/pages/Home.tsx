import {
  getRecords,
  getTodayStr,
  getSpacedItems,
  getUserQAs,
} from '../utils/storage';
import { domains, getAllConcepts } from '../data/words';

interface Props {
  onNavigate: (page: string) => void;
}

const modules = [
  {
    id: 'association',
    icon: '🧬',
    title: '故事联想',
    desc: '用一个小故事把一组单词串起来,越好玩越记得牢',
    color: '#6C5CE7',
    principle: '精细化编码',
  },
  {
    id: 'chunking',
    icon: '🧩',
    title: '单词分类',
    desc: '判断单词属于哪一类:水果?动物?颜色?',
    color: '#00CEC9',
    principle: '组块化记忆',
  },
  {
    id: 'palace',
    icon: '🏛️',
    title: '记忆宫殿',
    desc: '把单词藏在动物园、家、彩虹里,边走边记',
    color: '#E17055',
    principle: '位置记忆法',
  },
  {
    id: 'spaced',
    icon: '📈',
    title: '间隔复习',
    desc: '聪明的单词卡,自动安排什么时候再复习',
    color: '#00B894',
    principle: '间隔重复',
  },
];

export default function Home({ onNavigate }: Props) {
  const records = getRecords();
  const todayRecords = records.filter((r) => r.date === getTodayStr());
  const spacedItems = getSpacedItems();
  const dueCount = spacedItems.filter((i) => i.nextReview <= Date.now()).length;
  const totalConcepts = getAllConcepts().length;
  const userNotes = getUserQAs().length;

  const totalToday = todayRecords.length;
  const avgScore =
    todayRecords.length > 0
      ? Math.round(
          (todayRecords.reduce((s, r) => s + r.score / r.total, 0) /
            todayRecords.length) *
            100
        )
      : 0;

  return (
    <div className="page fade-in">
      {/* Header */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            小小英语 Kid English
          </h1>
          {domains.map((d) => (
            <span
              key={d.id}
              className="badge"
              style={{
                background: `${d.color}20`,
                color: d.color,
                fontSize: '0.7rem',
              }}
            >
              {d.icon} {d.name}
            </span>
          ))}
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
          给 6–9 岁小朋友的英语记忆 App,按主题和难度分级,一起快乐学英语 ⭐
        </p>
      </div>

      {/* Today Stats */}
      <div
        className="card"
        style={{
          background: 'linear-gradient(135deg, #2D3436, #636E72)',
          color: 'white',
          marginBottom: 20,
        }}
      >
        <div style={{ fontSize: '0.82rem', opacity: 0.7, marginBottom: 10 }}>
          今天学了多少 🌟
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>{totalToday}</div>
            <div style={{ fontSize: '0.78rem', opacity: 0.7 }}>练习次数</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700 }}>
              {avgScore > 0 ? `${avgScore}%` : '--'}
            </div>
            <div style={{ fontSize: '0.78rem', opacity: 0.7 }}>正确率</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: dueCount > 0 ? '#FDCB6E' : '#81ECEC' }}>
              {dueCount}
            </div>
            <div style={{ fontSize: '0.78rem', opacity: 0.7 }}>待复习</div>
          </div>
        </div>
      </div>

      {/* Quick review prompt */}
      {dueCount > 0 && (
        <div
          className="card"
          onClick={() => onNavigate('spaced')}
          style={{
            marginBottom: 16,
            cursor: 'pointer',
            background: '#FFF8E1',
            border: '1px solid #FFE082',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span style={{ fontSize: '1.5rem' }}>⏰</span>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>
              有 {dueCount} 个单词等着复习啦
            </div>
            <div style={{ fontSize: '0.8rem', color: '#8D6E63' }}>
              快来看看是哪些单词 →
            </div>
          </div>
        </div>
      )}

      {/* Featured: Knowledge Bank */}
      <div
        className="card"
        onClick={() => onNavigate('bank')}
        style={{
          marginBottom: 14,
          cursor: 'pointer',
          background: 'linear-gradient(135deg, #6C5CE7, #00CEC9)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            flexShrink: 0,
          }}
        >
          📚
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 3 }}>
            单词本
          </div>
          <div style={{ fontSize: '0.78rem', opacity: 0.9, lineHeight: 1.45 }}>
            {totalConcepts} 个单词 · {userNotes} 条我加的 · 按主题和难度筛选
          </div>
        </div>
        <div style={{ fontSize: '1.2rem', opacity: 0.85 }}>›</div>
      </div>

      {/* 训练模块标题 */}
      <div
        style={{
          fontSize: '0.78rem',
          color: 'var(--text-secondary)',
          fontWeight: 600,
          marginBottom: 8,
          marginTop: 6,
        }}
      >
        🧠 四种记忆小游戏
      </div>

      {/* Module Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {modules.map((m) => (
          <div
            key={m.id}
            className="card"
            onClick={() => onNavigate(m.id)}
            style={{ cursor: 'pointer', display: 'flex', gap: 14, alignItems: 'center' }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: `${m.color}12`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                flexShrink: 0,
              }}
            >
              {m.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                <span style={{ fontWeight: 700, fontSize: '0.98rem' }}>{m.title}</span>
                <span className="badge" style={{
                  background: `${m.color}15`,
                  color: m.color,
                  fontSize: '0.7rem',
                }}>
                  {m.principle}
                </span>
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', lineHeight: 1.4 }}>
                {m.desc}
              </div>
            </div>
            <div style={{ color: 'var(--text-light)', fontSize: '1.1rem' }}>›</div>
          </div>
        ))}
      </div>

      {/* Knowledge base info */}
      <div
        className="card"
        style={{
          marginTop: 20,
          background: '#F8F9FE',
          border: '1px solid #E8E8F0',
        }}
      >
        <div style={{ fontSize: '0.82rem', fontWeight: 600, marginBottom: 8 }}>
          📖 关于学习方法
        </div>
        <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          这四种方法都经过心理学家验证——最适合用来记单词的组合。
          每个模块顶部都有<strong>「原理说明」</strong>按钮,爸爸妈妈可以点开看原理。
        </div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', marginTop: 8 }}>
          理论依据:Ebbinghaus 遗忘曲线 · SM-2 算法 · 测试效应
        </div>
      </div>
    </div>
  );
}
