import { useEffect, useRef, useState } from 'react';

const CATEGORIES = [
  {
    index: '01',
    label: 'Languages',
    items: ['Python', 'C', 'C++', 'Rust', 'JavaScript'],
  },
  {
    index: '02',
    label: 'AI / ML',
    items: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Transformers', 'Sentence Transformers', 'RAG', 'Embeddings'],
  },
  {
    index: '03',
    label: 'AI Infrastructure',
    items: ['Candle', 'Qdrant'],
  },
  {
    index: '04',
    label: 'Web',
    items: ['HTML', 'CSS', 'Flask', 'FastAPI'],
  },
];

function useReveal(threshold = 0.06) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Mono({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <span style={{ fontFamily: "'JetBrains Mono', monospace", ...style }}>{children}</span>;
}

function TechPill({ name, visible, delay }: { name: string; visible: boolean; delay: number }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        border: `1px solid ${hov ? 'var(--foreground)' : 'var(--border)'}`,
        background: hov ? 'var(--hover-bg)' : 'transparent',
        padding: '8px 18px',
        cursor: 'default',
        transform: visible
          ? hov ? 'translateY(-1px)' : 'translateY(0)'
          : 'translateY(10px)',
        opacity: visible ? 1 : 0,
        transition: `opacity 0.55s ${delay}s cubic-bezier(0.4,0,0.2,1),
                     transform 0.55s ${delay}s cubic-bezier(0.4,0,0.2,1),
                     border-color 0.25s ease,
                     background 0.25s ease`,
      }}
    >
      <span style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: '13px',
        letterSpacing: '0.02em',
        color: hov ? 'var(--foreground)' : 'var(--muted-foreground)',
        transition: 'color 0.25s ease',
        whiteSpace: 'nowrap',
      }}>
        {name}
      </span>
    </div>
  );
}

function CategoryRow({
  category,
  rowIndex,
  visible,
}: {
  category: typeof CATEGORIES[0];
  rowIndex: number;
  visible: boolean;
}) {
  const baseDelay = rowIndex * 0.12;

  return (
    <div>
      {/* Top divider */}
      <div style={{
        height: '1px',
        background: 'var(--border)',
        opacity: visible ? 1 : 0,
        transition: `opacity 0.6s ${baseDelay}s ease`,
      }} />

      <div style={{
        display: 'grid',
        gridTemplateColumns: '200px 1fr',
        gap: '32px',
        alignItems: 'flex-start',
        padding: '28px 0',
      }}
        className="skills-row"
      >
        {/* Category label */}
        <div style={{
          display: 'flex',
          alignItems: 'baseline',
          gap: '12px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateX(0)' : 'translateX(-8px)',
          transition: `opacity 0.6s ${baseDelay}s ease, transform 0.6s ${baseDelay}s ease`,
          paddingTop: '2px',
        }}>
          <Mono style={{
            fontSize: '10px',
            letterSpacing: '0.18em',
            color: 'var(--muted-foreground)',
            flexShrink: 0,
          }}>
            {category.index}
          </Mono>
          <span style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: '15px',
            color: 'var(--foreground)',
            lineHeight: 1.2,
          }}>
            {category.label}
          </span>
        </div>

        {/* Technology pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignContent: 'flex-start' }}>
          {category.items.map((item, i) => (
            <TechPill
              key={item}
              name={item}
              visible={visible}
              delay={baseDelay + 0.08 + i * 0.05}
            />
          ))}
        </div>
      </div>

      {/* Bottom divider on last row */}
      {rowIndex === CATEGORIES.length - 1 && (
        <div style={{
          height: '1px',
          background: 'var(--border)',
          opacity: visible ? 1 : 0,
          transition: `opacity 0.6s ${baseDelay + 0.3}s ease`,
        }} />
      )}
    </div>
  );
}

export default function Skills() {
  const { ref, visible } = useReveal(0.05);

  return (
    <section id="skills" style={{ borderBottom: '1px solid var(--border)' }}>
      <div
        ref={ref}
        style={{ maxWidth: '1400px', margin: '0 auto', padding: '96px 48px' }}
      >
        {/* Section marker */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '16px',
          marginBottom: '64px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(14px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>08</Mono>
          <span style={{ height: '1px', width: '32px', background: 'var(--border)' }} />
          <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Skills
          </Mono>
        </div>

        {/* Heading */}
        <div style={{
          marginBottom: '72px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(14px)',
          transition: 'opacity 0.8s 0.05s ease, transform 0.8s 0.05s ease',
        }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
            lineHeight: 0.95,
            letterSpacing: '-0.01em',
            color: 'var(--foreground)',
            marginBottom: '20px',
          }}>
            Technology
          </h2>
          <p style={{
            fontSize: '15px',
            lineHeight: 1.65,
            color: 'var(--muted-foreground)',
            maxWidth: '440px',
          }}>
            Tools and languages I use to build, experiment and understand systems.
          </p>
        </div>

        {/* Category rows */}
        <div>
          {CATEGORIES.map((cat, i) => (
            <CategoryRow
              key={cat.index}
              category={cat}
              rowIndex={i}
              visible={visible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
