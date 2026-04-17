import type { PsychPrinciple } from '../data/words';

interface Props {
  principle: PsychPrinciple;
  onClose: () => void;
}

export default function PrincipleModal({ principle, onClose }: Props) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.5)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--bg-card)',
          maxWidth: 480,
          width: '100%',
          maxHeight: '85vh',
          borderRadius: '20px 20px 0 0',
          padding: '24px 20px 40px',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Handle */}
        <div style={{
          width: 40,
          height: 4,
          background: '#DDD',
          borderRadius: 2,
          margin: '0 auto 20px',
        }} />

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{principle.icon}</div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: 4 }}>
            {principle.title}
          </h2>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            {principle.subtitle}
          </div>
        </div>

        {/* Theory */}
        <Section title="核心理论" emoji="📖">
          {principle.theory}
        </Section>

        {/* Research */}
        <Section title="实验证据" emoji="🔬">
          {principle.research}
        </Section>

        {/* How it works here */}
        <Section title="本模块如何运用" emoji="⚙️">
          {principle.howItWorks}
        </Section>

        {/* Tips */}
        <div style={{ marginBottom: 20 }}>
          <SectionHeader emoji="💡" title="使用技巧" />
          <div style={{
            background: '#FFFCF0',
            border: '1px solid #FFF0C0',
            borderRadius: 12,
            padding: 16,
          }}>
            {principle.tips.map((tip, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  gap: 8,
                  fontSize: '0.9rem',
                  lineHeight: 1.6,
                  color: '#4A4A4A',
                  marginBottom: i < principle.tips.length - 1 ? 10 : 0,
                }}
              >
                <span style={{ color: 'var(--primary)', fontWeight: 600, flexShrink: 0 }}>
                  {i + 1}.
                </span>
                <span>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* References */}
        <div style={{ marginBottom: 8 }}>
          <SectionHeader emoji="📚" title="参考文献" />
          <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            {principle.references.map((ref, i) => (
              <div key={i}>• {ref}</div>
            ))}
          </div>
        </div>

        <button
          className="btn-primary"
          onClick={onClose}
          style={{ marginTop: 20 }}
        >
          我了解了，开始训练
        </button>
      </div>
    </div>
  );
}

function SectionHeader({ emoji, title }: { emoji: string; title: string }) {
  return (
    <div style={{
      fontWeight: 700,
      fontSize: '0.95rem',
      marginBottom: 8,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
    }}>
      <span>{emoji}</span>
      <span>{title}</span>
    </div>
  );
}

function Section({ title, emoji, children }: { title: string; emoji: string; children: string }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <SectionHeader emoji={emoji} title={title} />
      <div style={{
        fontSize: '0.9rem',
        lineHeight: 1.8,
        color: '#4A4A4A',
        background: 'var(--bg)',
        padding: 16,
        borderRadius: 12,
      }}>
        {children}
      </div>
    </div>
  );
}
