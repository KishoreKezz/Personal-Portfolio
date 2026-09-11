import { useEffect, useRef, useState } from 'react';

const chain = [
  { label: 'Solved Mirror',           sub: 'Company',                        root: true  },
  { label: 'Deep Search Engineering', sub: 'Core discipline',                root: false },
  { label: 'RAG Systems',             sub: 'Retrieval-Augmented Generation', root: false },
  { label: 'Embedding Models',        sub: 'Semantic representation',        root: false },
  { label: 'Retrieval',               sub: 'Query-time relevance',           root: false },
  { label: 'AI Memory',               sub: 'Long-term agent context',        root: false },
  { label: 'Mirror Memory',           sub: 'Flagship library',               root: false },
];

function useSectionReveal() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

export default function Experience() {
  const { ref, visible } = useSectionReveal();

  return (
    <section
      id="experience"
      ref={ref}
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '96px 48px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.8s cubic-bezier(0.4,0,0.2,1), transform 0.8s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {/* ── Section marker ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '80px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>
            04
          </span>
          <span style={{ height: '1px', width: '32px', background: 'var(--border)' }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Experience
          </span>
        </div>

        {/* ── Header row ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '48px', marginBottom: '80px' }}>
          <div>
            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', marginBottom: '20px' }}>
              June 2026 — Present
            </p>

            <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 0.95, color: 'var(--foreground)', marginBottom: '16px' }}>
              Solved Mirror
            </h2>

            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', letterSpacing: '0.14em', color: 'var(--muted-foreground)', marginBottom: '40px' }}>
              Deep Search Engineer Intern
            </p>

            <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '6px', border: '1px solid var(--border)', padding: '16px 20px', marginBottom: '40px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  width: '6px', height: '6px', borderRadius: '50%',
                  background: 'var(--foreground)',
                  animation: 'pulse-dot 2.4s ease-in-out infinite',
                }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--foreground)' }}>
                  Active
                </span>
              </span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', letterSpacing: '0.12em', color: 'var(--muted-foreground)' }}>
                Internship · Remote
              </span>
            </div>

            <p style={{ fontSize: '15px', lineHeight: 1.75, color: 'var(--muted-foreground)', maxWidth: '520px' }}>
              Working inside Solved Mirror's deep search infrastructure — building the systems that let AI agents find, surface, and retain knowledge over time. The work sits at the intersection of retrieval engineering, embedding pipelines, and long-term memory for language models.
            </p>
          </div>
        </div>

        {/* ── Engineering chain ── */}
        <div style={{ marginBottom: '64px' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', marginBottom: '32px' }}>
            Engineering scope
          </p>

          <div>
            {chain.map((item, i) => (
              <ChainRow key={item.label} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* ── Context note ── */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', maxWidth: '560px' }}>
          <span style={{ width: '1px', minHeight: '48px', background: 'var(--border)', flexShrink: 0, marginTop: '4px' }} />
          <p style={{ fontSize: '13px', lineHeight: 1.75, color: 'var(--muted-foreground)' }}>
            The internship is centered on building retrieval and memory primitives from the ground up — understanding the full pipeline from raw document ingestion through vector indexing to query-time retrieval. Mirror Memory is the direct output of this engineering work.
          </p>
        </div>
      </div>
    </section>
  );
}

function ChainRow({ item, index }: { item: typeof chain[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'stretch',
        borderTop: index === 0 ? '1px solid var(--border)' : 'none',
        borderBottom: '1px solid var(--border)',
        background: hovered ? 'var(--hover-bg)' : 'transparent',
        transition: 'background 0.25s ease',
        cursor: 'default',
      }}
    >
      {/* Index */}
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '20px 24px 20px 0',
        borderRight: '1px solid var(--border)',
        width: '40px', flexShrink: 0,
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '10px', color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Connector */}
      <div style={{
        display: 'flex', alignItems: 'center',
        padding: '20px',
        borderRight: '1px solid var(--border)',
        flexShrink: 0,
      }}>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '12px',
          color: hovered ? 'var(--foreground)' : 'var(--muted-foreground)',
          transition: 'color 0.25s ease',
        }}>
          {item.root ? '◈' : '↓'}
        </span>
      </div>

      {/* Label + sub */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: 1, padding: '20px 24px' }}>
        <span style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontStyle: item.root ? 'italic' : 'normal',
          fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
          color: 'var(--foreground)',
          transform: hovered ? 'translateX(4px)' : 'translateX(0)',
          transition: 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
          display: 'block',
        }}>
          {item.label}
        </span>
        <span style={{
          fontFamily: "'JetBrains Mono', monospace", fontSize: '11px',
          letterSpacing: '0.12em',
          color: 'var(--muted-foreground)',
          opacity: hovered ? 1 : 0.6,
          transition: 'opacity 0.25s ease',
          display: 'none',
        }}
          className="chain-sub"
        >
          {item.sub}
        </span>
      </div>
    </div>
  );
}
