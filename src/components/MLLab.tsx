import { useEffect, useRef, useState } from 'react';

// ── types & data ──────────────────────────────────────────────────────────────

const PIPELINE = [
  {
    index: '01',
    label: 'Pretrained Model',
    value: 'BAAI/bge-small-en-v1.5',
    note: 'Starting checkpoint — general-purpose English embedding model',
  },
  {
    index: '02',
    label: 'Dataset',
    value: 'GooAQ',
    note: 'Google AutoComplete question-answer pairs for retrieval fine-tuning',
  },
  {
    index: '03',
    label: 'Fine-Tuning',
    value: 'MultipleNegativesRankingLoss',
    note: 'Contrastive loss that pushes query–answer pairs closer in embedding space',
  },
  {
    index: '04',
    label: 'Evaluation',
    value: 'BEIR Benchmark',
    note: 'Recall@1 · NDCG@10 · MRR@10 measured on held-out retrieval tasks',
  },
  {
    index: '05',
    label: 'Inference Optimization',
    value: 'Export pipeline',
    note: 'PyTorch model exported to Safetensors for lightweight, portable inference',
  },
  {
    index: '06',
    label: 'Python → Rust',
    value: 'Language boundary',
    note: 'Rebuilding the inference path in Rust for use inside Mirror Memory',
  },
  {
    index: '07',
    label: 'Candle',
    value: 'Rust ML framework',
    note: "HuggingFace's Candle loads and runs the exported Safetensors model",
  },
  {
    index: '08',
    label: 'High-Performance Inference',
    value: 'Final goal',
    note: 'Embedding generation inside a Rust library — no Python runtime required',
  },
];

const METRICS = [
  { label: 'Recall@1',  value: 82.37, unit: '%' },
  { label: 'NDCG@10',   value: 90.75, unit: '%' },
  { label: 'MRR@10',    value: 88.37, unit: '%' },
];

// ── helpers ───────────────────────────────────────────────────────────────────

function useReveal(threshold = 0.07) {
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

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(parseFloat((eased * target).toFixed(2)));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return display;
}

function Mono({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <span style={{ fontFamily: "'JetBrains Mono', monospace", ...style }}>{children}</span>;
}

// ── Metric card with animated count-up ───────────────────────────────────────

function MetricCard({ label, value, unit, active }: { label: string; value: number; unit: string; active: boolean }) {
  const [hov, setHov] = useState(false);
  const displayed = useCountUp(value, active, 1600);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        border: `1px solid ${hov ? 'var(--foreground)' : 'var(--border)'}`,
        background: hov ? 'var(--hover-bg)' : 'transparent',
        padding: '36px 32px',
        transition: 'border-color 0.3s ease, background 0.3s ease',
        cursor: 'default',
        flex: '1 1 200px',
      }}
    >
      <Mono style={{
        fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase',
        color: 'var(--muted-foreground)', display: 'block', marginBottom: '20px',
        transform: hov ? 'translateY(-1px)' : 'translateY(0)',
        transition: 'transform 0.25s ease',
      }}>
        {label}
      </Mono>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
        <span style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
          lineHeight: 1, color: 'var(--foreground)',
          fontVariantNumeric: 'tabular-nums',
        }}>
          {displayed.toFixed(2)}
        </span>
        <Mono style={{ fontSize: '14px', color: 'var(--muted-foreground)' }}>{unit}</Mono>
      </div>
    </div>
  );
}

// ── Pipeline row ──────────────────────────────────────────────────────────────

function PipelineRow({
  step, lit, isLast,
}: {
  step: typeof PIPELINE[0];
  lit: boolean;
  isLast: boolean;
}) {
  const [hov, setHov] = useState(false);

  return (
    <div>
      <div
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
        style={{
          display: 'flex', alignItems: 'stretch',
          borderTop: '1px solid var(--border)',
          background: hov ? 'var(--hover-bg)' : 'transparent',
          transition: 'background 0.25s ease',
          cursor: 'default',
        }}
      >
        {/* Index */}
        <div style={{
          display: 'flex', alignItems: 'center',
          padding: '18px 20px 18px 0',
          borderRight: '1px solid var(--border)',
          width: '36px', flexShrink: 0,
        }}>
          <Mono style={{ fontSize: '10px', color: lit ? 'var(--foreground)' : 'var(--muted-foreground)', letterSpacing: '0.1em', transition: 'color 0.5s ease' }}>
            {step.index}
          </Mono>
        </div>

        {/* Marker */}
        <div style={{
          display: 'flex', alignItems: 'center',
          padding: '18px 18px',
          borderRight: '1px solid var(--border)',
          flexShrink: 0,
        }}>
          <div style={{
            width: '6px', height: '6px', borderRadius: '50%',
            background: lit ? 'var(--foreground)' : 'transparent',
            border: `1px solid ${lit ? 'var(--foreground)' : 'var(--border)'}`,
            transition: 'all 0.5s ease',
          }} />
        </div>

        {/* Label + value */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flex: 1, padding: '18px 20px',
          gap: '16px',
        }}>
          <div>
            <span style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: lit ? 'var(--foreground)' : 'var(--muted-foreground)',
              display: 'block', lineHeight: 1.2,
              transform: hov ? 'translateX(3px)' : 'translateX(0)',
              transition: 'color 0.5s ease, transform 0.3s cubic-bezier(0.4,0,0.2,1)',
            }}>
              {step.label}
            </span>
          </div>
          <div style={{ textAlign: 'right', flexShrink: 0 }}>
            <Mono style={{
              fontSize: '11px', letterSpacing: '0.1em',
              color: lit ? 'var(--foreground)' : 'var(--muted-foreground)',
              display: 'block',
              transition: 'color 0.5s ease',
            }}>
              {step.value}
            </Mono>
            <span style={{
              fontSize: '11px', color: 'var(--muted-foreground)',
              display: 'none',
            }}
              className="pipeline-note"
            >
              {step.note}
            </span>
          </div>
        </div>
      </div>

      {/* Hover note revealed via CSS */}
      {hov && (
        <div style={{
          padding: '10px 20px 10px 74px',
          borderTop: '1px solid var(--border)',
          background: 'var(--secondary)',
        }}>
          <span style={{ fontSize: '11px', lineHeight: 1.6, color: 'var(--muted-foreground)' }}>
            {step.note}
          </span>
        </div>
      )}

      {/* Connector */}
      {!isLast && (
        <div style={{ paddingLeft: '55px', height: '20px', display: 'flex', alignItems: 'center' }}>
          <div style={{ width: '1px', height: '100%', background: lit ? 'var(--foreground)' : 'var(--border)', transition: 'background 0.5s ease' }} />
        </div>
      )}
    </div>
  );
}

// ── Main section ──────────────────────────────────────────────────────────────

export default function MLLab() {
  const { ref: headerRef, visible: headerVisible } = useReveal(0.05);
  const { ref: pipelineRef, visible: pipelineVisible } = useReveal(0.08);
  const { ref: metricsRef, visible: metricsVisible } = useReveal(0.15);
  const { ref: notesRef, visible: notesVisible } = useReveal(0.1);

  const [litIndex, setLitIndex] = useState(-1);

  useEffect(() => {
    if (!pipelineVisible) return;
    let i = -1;
    const iv = setInterval(() => {
      i++;
      setLitIndex(i);
      if (i >= PIPELINE.length - 1) clearInterval(iv);
    }, 200);
    return () => clearInterval(iv);
  }, [pipelineVisible]);

  const fade = (visible: boolean, delay = 0): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.85s ${delay}s cubic-bezier(0.4,0,0.2,1), transform 0.85s ${delay}s cubic-bezier(0.4,0,0.2,1)`,
  });

  return (
    <section id="mllab" style={{ borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '96px 48px' }}>

        {/* ── Section marker ── */}
        <div
          ref={headerRef}
          style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '64px', ...fade(headerVisible) }}
        >
          <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>07</Mono>
          <span style={{ height: '1px', width: '32px', background: 'var(--border)' }} />
          <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            ML Lab
          </Mono>
        </div>

        {/* ── Opening question ── */}
        <div style={{ marginBottom: '72px', ...fade(headerVisible, 0.05) }}>
          <p style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: 'italic',
            fontSize: 'clamp(2rem, 4.5vw, 4rem)',
            lineHeight: 1.1, color: 'var(--foreground)',
            maxWidth: '700px', marginBottom: '24px',
          }}>
            "How do you make a model retrieve better?"
          </p>
          <p style={{ fontSize: '15px', lineHeight: 1.75, color: 'var(--muted-foreground)', maxWidth: '560px' }}>
            An experiment in embedding fine-tuning — starting from a pretrained model, training on a retrieval dataset, measuring what improved, then rebuilding the inference path in Rust.
          </p>
        </div>

        {/* ── Two-column layout: pipeline + metrics ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>

          {/* Pipeline */}
          <div ref={pipelineRef} style={{ opacity: pipelineVisible ? 1 : 0, transition: 'opacity 0.6s ease' }}>
            <Mono style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '24px' }}>
              Engineering progression
            </Mono>
            <div>
              {PIPELINE.map((step, i) => (
                <PipelineRow
                  key={step.index}
                  step={step}
                  lit={i <= litIndex}
                  isLast={i === PIPELINE.length - 1}
                />
              ))}
              {/* Final border */}
              <div style={{ borderTop: '1px solid var(--border)' }} />
            </div>
          </div>

          {/* Metrics + notes */}
          <div>
            {/* Metrics */}
            <div ref={metricsRef}>
              <Mono style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '24px', ...fade(metricsVisible) }}>
                Evaluation results
              </Mono>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1px', background: 'var(--border)', marginBottom: '32px' }}>
                {METRICS.map(m => (
                  <MetricCard key={m.label} {...m} active={metricsVisible} />
                ))}
              </div>
              <div style={{ ...fade(metricsVisible, 0.1) }}>
                <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '16px', marginBottom: '24px' }}>
                  <Mono style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '6px' }}>
                    Benchmark
                  </Mono>
                  <span style={{ fontSize: '13px', color: 'var(--foreground)' }}>BEIR benchmark suite</span>
                </div>
                <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '16px' }}>
                  <Mono style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '6px' }}>
                    Training objective
                  </Mono>
                  <span style={{ fontSize: '13px', color: 'var(--foreground)' }}>MultipleNegativesRankingLoss</span>
                </div>
              </div>
            </div>

            {/* Engineering notes */}
            <div ref={notesRef} style={{ marginTop: '40px', ...fade(notesVisible) }}>
              <Mono style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '20px' }}>
                Engineering notes
              </Mono>
              {[
                {
                  heading: 'Fine-tuning',
                  body: 'BAAI/bge-small-en-v1.5 was fine-tuned on GooAQ — a large-scale question-answer dataset derived from Google AutoComplete. MultipleNegativesRankingLoss encourages the model to pull query–answer pairs closer together in embedding space.',
                },
                {
                  heading: 'Export & inference',
                  body: 'After training, the model weights were exported from PyTorch to Safetensors format. The inference path was then rebuilt in Rust using Candle, eliminating the Python runtime dependency for embedding generation inside Mirror Memory.',
                },
              ].map(({ heading, body }) => (
                <NoteBlock key={heading} heading={heading} body={body} />
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

function NoteBlock({ heading, body }: { heading: string; body: string }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        borderTop: '1px solid var(--border)',
        padding: '16px 0',
        background: hov ? 'var(--hover-bg)' : 'transparent',
        paddingLeft: hov ? '12px' : '0',
        transition: 'background 0.25s ease, padding-left 0.25s ease',
      }}
    >
      <Mono style={{ fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '8px' }}>
        {heading}
      </Mono>
      <p style={{ fontSize: '13px', lineHeight: 1.72, color: 'var(--muted-foreground)', margin: 0 }}>
        {body}
      </p>
    </div>
  );
}
