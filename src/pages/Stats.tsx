import { getRecords } from '../utils/storage';
import type { TrainingRecord } from '../utils/storage';

interface Props {
  onBack: () => void;
}

export default function Stats({ onBack }: Props) {
  const records = getRecords();

  const byDate = records.reduce((acc, r) => {
    if (!acc[r.date]) acc[r.date] = [];
    acc[r.date].push(r);
    return acc;
  }, {} as Record<string, TrainingRecord[]>);

  const dates = Object.keys(byDate).sort().reverse().slice(0, 14);

  const byModule = records.reduce((acc, r) => {
    if (!acc[r.module]) acc[r.module] = [];
    acc[r.module].push(r);
    return acc;
  }, {} as Record<string, TrainingRecord[]>);

  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    const dayRecords = byDate[ds] || [];
    last7.push({
      label: ['日', '一', '二', '三', '四', '五', '六'][d.getDay()],
      count: dayRecords.length,
      date: ds,
    });
  }
  const maxCount = Math.max(...last7.map((d) => d.count), 1);

  return (
    <div className="page fade-in">
      <div className="page-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <h2 className="page-title">学习统计</h2>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--primary)' }}>
              {records.length}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>总练习次数</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent)' }}>
              {dates.length}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>活跃天数</div>
          </div>
          <div>
            <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--success)' }}>
              {records.length > 0
                ? Math.round(
                    (records.reduce((s, r) => s + r.score / r.total, 0) / records.length) * 100
                  )
                : 0}%
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>平均正确率</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 16 }}>最近 7 天</div>
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 80 }}>
          {last7.map((d) => (
            <div key={d.date} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 600, marginBottom: 4, color: 'var(--text-secondary)' }}>
                {d.count || ''}
              </div>
              <div
                style={{
                  height: `${Math.max((d.count / maxCount) * 50, 4)}px`,
                  background: d.count > 0
                    ? 'linear-gradient(180deg, var(--primary), var(--primary-light))'
                    : '#E8E8F0',
                  borderRadius: 4,
                  transition: 'height 0.3s',
                }}
              />
              <div style={{ fontSize: '0.7rem', color: 'var(--text-light)', marginTop: 4 }}>
                {d.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 600, marginBottom: 12 }}>各小游戏表现</div>
        {Object.entries(byModule).map(([mod, recs]) => {
          const avg = Math.round(
            (recs.reduce((s, r) => s + r.score / r.total, 0) / recs.length) * 100
          );
          return (
            <div key={mod} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: '0.9rem' }}>{mod}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {recs.length}次 · {avg}%
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${avg}%` }} />
              </div>
            </div>
          );
        })}
        {Object.keys(byModule).length === 0 && (
          <div style={{ textAlign: 'center', color: 'var(--text-light)', padding: 20, fontSize: '0.9rem' }}>
            还没有练习记录,快去学几个单词吧 ⭐
          </div>
        )}
      </div>

      {dates.length > 0 && (
        <div>
          <div style={{ fontWeight: 600, marginBottom: 12 }}>练习历史</div>
          {dates.map((date) => (
            <div key={date} style={{ marginBottom: 12 }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 6 }}>
                {date}
              </div>
              {byDate[date].map((r, i) => (
                <div
                  key={i}
                  className="card"
                  style={{ padding: '10px 14px', marginBottom: 4 }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                    <span>{r.module}</span>
                    <span style={{
                      color: r.score / r.total >= 0.7 ? 'var(--success)' : 'var(--danger)',
                      fontWeight: 600,
                    }}>
                      {r.score}/{r.total}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
