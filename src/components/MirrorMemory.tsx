import { useEffect, useRef, useState } from 'react';
import Disclosure from './Disclosure';

const pipeline = [
  { label: 'Documents',     detail: 'PDF · DOCX · TXT · ingestion complete'                 },
  { label: 'Extraction',    detail: 'Format detection · text extraction · batch processing' },
  { label: 'Cleaning',      detail: 'Normalization · whitespace cleanup'                    },
  { label: 'Chunking',      detail: 'Configurable size · overlap'                            },
  { label: 'Embeddings',    detail: 'FastEmbed · Hugging Face · Safetensors · Candle'        },
  { label: 'Vector Storage',detail: 'Qdrant integration · completed'                         },
  { label: 'Retrieval',     detail: 'Vector-based semantic retrieval · completed'            },
  { label: 'Context',       detail: 'Context construction · in progress'                         },
  { label: 'LLM',           detail: 'LLM integration · planned'                              },
  { label: 'Response',      detail: 'End-to-end RAG response · planned'                      },
];

const implemented = [
  'Document ingestion: PDF, DOCX and TXT, with batch processing',
  'Text processing: cleaning, normalization and configurable, overlapping chunks',
  'Embeddings: fine-tuned model, FastEmbed and Hugging Face providers, Safetensors',
  'Storage and retrieval: Qdrant vector storage and semantic search',
  'Memory management',
  'Automated tests for core processing modules',
];

const planned = [
  'Context construction (in progress)',
  'LLM integration',
  'End-to-end response generation',
  'Self-contained executable or distribution',
  'Bundled runtime, with no separate Rust, Cargo, Docker or Qdrant installation',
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

function PipelineStep({
  step, index, lit, isLast, onClick,
}: {
  step: typeof pipeline[0];
  index: number;
  lit: boolean;
  isLast: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
      <button
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          padding: '12px 10px',
          background: hovered ? 'var(--hover-bg)' : 'transparent',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
          width: '100%',
          transform: hovered ? 'translateY(-1px)' : 'translateY(0)',
          transition: 'background 0.25s ease, transform 0.25s ease',
        }}
      >
        {/* Step dot */}
        <div style={{
          width: '36px', height: '36px', flexShrink: 0,
          border: `1px solid ${lit ? 'var(--foreground)' : 'var(--border)'}`,
          background: lit ? 'var(--foreground)' : 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        }}>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: lit ? 'var(--background)' : 'var(--muted-foreground)',
            transition: 'color 0.4s ease',
          }}>
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Label + detail */}
        <div style={{ flex: 1 }}>
          <span style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
            color: lit ? 'var(--foreground)' : 'var(--muted-foreground)',
            display: 'block',
            transform: hovered ? 'translateX(4px)' : 'translateX(0)',
            transition: 'color 0.4s ease, transform 0.3s cubic-bezier(0.4,0,0.2,1)',
          }}>
            {step.label}
          </span>
          <span style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            letterSpacing: '0.12em',
            color: 'var(--muted-foreground)',
            opacity: lit ? 1 : 0.8,
            transition: 'opacity 0.4s ease',
          }}>
            {step.detail}
          </span>
        </div>

        {/* Active indicator */}
        <div style={{
          width: '6px', height: '6px', borderRadius: '50%',
          background: 'var(--foreground)',
          opacity: lit ? 1 : 0,
          transition: 'opacity 0.4s ease',
          flexShrink: 0,
        }} />
      </button>

      {/* Connector line */}
      {!isLast && (
        <div style={{ display: 'flex', alignItems: 'flex-start', paddingLeft: '17px', height: '24px' }}>
          <div style={{
            width: '1px',
            height: '100%',
            background: lit ? 'var(--foreground)' : 'var(--border)',
            transition: 'background 0.4s ease',
          }} />
        </div>
      )}
    </div>
  );
}

function StatusRow({ text, isPlanned }: { text: string; isPlanned: boolean }) {
  const [hovered, setHovered] = useState(false);
  return (
    <li
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: '12px',
        padding: '10px 0',
        borderBottom: '1px solid var(--border)',
        background: hovered ? 'var(--hover-bg)' : 'transparent',
        transition: 'background 0.25s ease',
        listStyle: 'none',
        cursor: 'default',
      }}
    >
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '12px',
        color: 'var(--muted-foreground)',
        marginTop: '2px', flexShrink: 0,
        transform: hovered ? 'translateX(2px)' : 'translateX(0)',
        transition: 'transform 0.25s ease',
      }}>
        {isPlanned ? '○' : '—'}
      </span>
      <span style={{
        fontSize: '13px',
        lineHeight: 1.6,
        color: isPlanned ? 'var(--muted-foreground)' : 'var(--foreground)',
        transform: hovered ? 'translateX(2px)' : 'translateX(0)',
        transition: 'transform 0.25s ease',
      }}>
        {text}
      </span>
    </li>
  );
}

export default function MirrorMemory() {
  const { ref: sectionRef, visible: sectionVisible } = useReveal(0.04);
  const { ref: pipelineRef, visible: pipelineVisible } = useReveal(0.15);
  const { ref: statusRef, visible: statusVisible } = useReveal(0.1);
  const [activeStep, setActiveStep] = useState(0);

  // Auto-advance pipeline when it enters view
  useEffect(() => {
    if (!pipelineVisible) return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      if (i >= pipeline.length) { clearInterval(iv); return; }
      setActiveStep(i);
    }, 180);
    return () => clearInterval(iv);
  }, [pipelineVisible]);

  const fadeIn = (delay = 0) => ({
    opacity: sectionVisible ? 1 : 0,
    transform: sectionVisible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.8s ${delay}s cubic-bezier(0.4,0,0.2,1), transform 0.8s ${delay}s cubic-bezier(0.4,0,0.2,1)`,
  });

  return (
    <section
      id="mirror-memory"
      ref={sectionRef}
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <div className="section-pad">

        {/* ── Section marker ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px', ...fadeIn(0) }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--signal)', letterSpacing: '0.2em' }}>01</span>
          <span style={{ height: '1px', width: '32px', background: 'var(--border)' }} />
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', color: 'var(--muted-foreground)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Flagship Project</span>
        </div>

        {/* ── Title block ── */}
        <div className="split" style={{ marginBottom: '32px', ...fadeIn(0.05) }}>
          <div>
          {/* Dev status badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            border: '1px solid var(--border)', padding: '8px 16px',
            marginBottom: '20px',
          }}>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: 'var(--muted-foreground)',
              animation: 'pulse-dot 2.4s ease-in-out infinite',
            }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
              Currently Under Development
            </span>
          </div>

          <h2 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            lineHeight: 0.92, letterSpacing: '-0.01em',
            color: 'var(--foreground)',
            marginBottom: 0,
          }}>
            Mirror<br /><span style={{ fontStyle: 'italic' }}>Memory</span>
          </h2>
          </div>

          <p style={{ fontSize: '18px', lineHeight: 1.65, color: 'var(--muted-foreground)', maxWidth: '480px', fontWeight: 300 }}>
            Mirror Memory is a high-performance Rust library for Retrieval-Augmented Generation (RAG) and long-term AI agent memory. It is designed to provide reusable memory infrastructure that applications and AI models can use to store, organize and retrieve information.
          </p>
        </div>

        {/* ── Meta tags ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0', marginBottom: '32px', borderTop: '1px solid var(--border)', ...fadeIn(0.1) }}>
          {[
            { k: 'Language',     v: 'Rust'         },
            { k: 'Inference',    v: 'Candle'        },
            { k: 'Model format', v: 'Safetensors'   },
            { k: 'Status',       v: 'In development'},
          ].map(({ k, v }) => (
            <div key={k} style={{
              padding: '20px 28px',
              borderRight: '1px solid var(--border)',
              borderBottom: '1px solid var(--border)',
            }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '6px' }}>{k}</span>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '13px', color: 'var(--foreground)' }}>{v}</span>
            </div>
          ))}
        </div>

          <Disclosure title="Data flow" hint="10 steps, documents to response">
{/* Pipeline */}
          <div ref={pipelineRef} style={{ opacity: pipelineVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '0 48px' }}>
              {pipeline.map((step, i) => (
                <PipelineStep
                  key={step.label}
                  step={step}
                  index={i}
                  lit={i <= activeStep}
                  isLast={i === pipeline.length - 1}
                  onClick={() => setActiveStep(i)}
                />
              ))}
            </div>
          </div>
</Disclosure>

<Disclosure title="Progress so far" hint="What is implemented and what is planned">
{/* Status columns */}
          <div ref={statusRef} style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
            gap: '0',
            border: '1px solid var(--border)',
            opacity: statusVisible ? 1 : 0,
            transform: statusVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
          }}>

            {/* Implemented */}
            <div style={{ padding: '36px 32px', borderRight: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--foreground)', flexShrink: 0 }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--foreground)' }}>Implemented</span>
              </div>
              <ul style={{ margin: 0, padding: 0 }}>
                {implemented.map(t => <StatusRow key={t} text={t} isPlanned={false} />)}
              </ul>
            </div>

            {/* Planned */}
            <div style={{ padding: '36px 32px', background: 'var(--secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', border: '1px solid var(--muted-foreground)', flexShrink: 0 }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>Planned</span>
              </div>
              <ul style={{ margin: 0, padding: 0 }}>
                {planned.map(t => <StatusRow key={t} text={t} isPlanned={true} />)}
              </ul>
            </div>
          </div>

        {/* ── Closing note ── */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', maxWidth: '560px', marginTop: '24px', ...fadeIn(0.15) }}>
          <span style={{ width: '1px', minHeight: '48px', background: 'var(--border)', flexShrink: 0, marginTop: '4px' }} />
          <p style={{ fontSize: '13px', lineHeight: 1.75, color: 'var(--muted-foreground)' }}>
            Mirror Memory has evolved from its initial document-processing foundation into a more complete memory infrastructure. Its development now covers document ingestion, text processing, embedding provider integration, vector storage through Qdrant, semantic retrieval and memory management. The project is progressing toward a self-contained executable or distribution that packages the required runtime components so developers do not need to install Rust, Cargo, Docker or Qdrant separately.
          </p>
        </div>
</Disclosure>

      </div>
    </section>
  );
}
