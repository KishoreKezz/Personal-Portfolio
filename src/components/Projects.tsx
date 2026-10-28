import { useEffect, useRef, useState } from 'react';

// ── types ─────────────────────────────────────────────────────────────────────

interface Tag { label: string }

// ── data ──────────────────────────────────────────────────────────────────────

const AGRO = {
  index: '01',
  title: 'Agro Smart Monitor',
  subtitle: 'AI-Powered Smart Agriculture System',
  description:
    'A system designed to monitor agricultural environments using sensor data and machine learning — helping identify patterns in soil, moisture, and climate conditions relevant to crop health.',
  problem:
    'Manual crop monitoring is slow and reactive. Small farms lack affordable infrastructure to track environmental variables continuously and act before damage occurs.',
  approach:
    'Sensor data from the field is collected and processed through an ML pipeline that analyses environmental conditions. The system surfaces patterns and anomalies rather than generating prescriptive advice.',
  tags: ['Python', 'Machine Learning', 'Sensor Data', 'Data Pipeline', 'Agriculture'],
};

const COMPLAINT = {
  index: '02',
  title: 'AI-Enabled Complaint Management System',
  subtitle: 'Intelligent Complaint Routing',
  description:
    'A software system that uses natural language processing to classify and route incoming complaints to the appropriate department or handler automatically.',
  problem:
    'Manual complaint triage is labour-intensive and inconsistent. Misrouted complaints delay resolution and degrade user trust.',
  approach:
    'Incoming complaint text is classified using an NLP model trained to distinguish complaint categories. Classified complaints are routed to the correct handler without human triage.',
  keyFunctions: [
    'Text-based complaint classification',
    'Automated department routing',
    'Category-based prioritisation',
    'Structured complaint logging',
  ],
  tags: ['Python', 'NLP', 'Text Classification', 'Automation'],
};

const MNIST = {
  index: '03',
  title: 'Handwritten Digit Classification',
  subtitle: 'ML Fundamentals — MNIST',
  description:
    'A handwritten digit classifier trained on the MNIST dataset using PyTorch. A deliberate exercise in understanding model architecture, training loops, loss functions and evaluation.',
  tags: ['PyTorch', 'MNIST', 'Python', 'CNN'],
};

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

function Mono({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <span style={{ fontFamily: "'JetBrains Mono', monospace", ...style }}>{children}</span>
  );
}

function Tag({ label }: Tag) {
  const [hov, setHov] = useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-block',
        border: `1px solid ${hov ? 'var(--foreground)' : 'var(--border)'}`,
        padding: '5px 12px',
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: '10px', letterSpacing: '0.14em',
        color: hov ? 'var(--foreground)' : 'var(--muted-foreground)',
        background: hov ? 'var(--hover-bg)' : 'transparent',
        transition: 'all 0.25s ease',
        cursor: 'default',
      }}
    >
      {label}
    </span>
  );
}

// ── Project 01: AGRO SMART MONITOR — large editorial feature ──────────────────

function AgroFeature() {
  const { ref, visible } = useReveal(0.06);
  const [hov, setHov] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? hov ? 'translateY(-4px)' : 'translateY(0)'
          : 'translateY(24px)',
        border: `1px solid ${hov ? 'var(--foreground)' : 'var(--border)'}`,
        background: hov ? 'var(--hover-bg)' : 'transparent',
        transition: 'opacity 0.9s cubic-bezier(0.4,0,0.2,1), transform 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease, background 0.3s ease',
      }}
    >
      {/* Top bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 32px',
        borderBottom: '1px solid var(--border)',
      }}>
        <Mono style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
          {AGRO.index} — Featured Project
        </Mono>
        <Mono style={{ fontSize: '10px', color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
          Python · ML
        </Mono>
      </div>

      {/* Main body */}
      <div style={{ padding: '48px 32px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '48px' }}>
        {/* Left */}
        <div>
          <h3 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 'clamp(2rem, 4vw, 3.4rem)',
            lineHeight: 1.0, color: 'var(--foreground)',
            marginBottom: '8px',
          }}>
            Agro Smart<br />
            <span style={{ fontStyle: 'italic' }}>Monitor</span>
          </h3>
          <Mono style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '28px' }}>
            {AGRO.subtitle}
          </Mono>
          <p style={{ fontSize: '14px', lineHeight: 1.75, color: 'var(--muted-foreground)', marginBottom: '32px', maxWidth: '400px' }}>
            {AGRO.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {AGRO.tags.map(t => <Tag key={t} label={t} />)}
          </div>
        </div>

        {/* Right */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Problem */}
          <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '20px' }}>
            <Mono style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '8px' }}>
              Problem
            </Mono>
            <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--foreground)', margin: 0 }}>
              {AGRO.problem}
            </p>
          </div>

          {/* Approach */}
          <div style={{ borderLeft: '1px solid var(--border)', paddingLeft: '20px' }}>
            <Mono style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '8px' }}>
              Approach
            </Mono>
            <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--foreground)', margin: 0 }}>
              {AGRO.approach}
            </p>
          </div>
        </div>
      </div>

      {/* Visual pipeline row */}
      <div style={{
        borderTop: '1px solid var(--border)',
        padding: '20px 32px',
        display: 'flex', alignItems: 'center', gap: '0', overflowX: 'auto',
      }}>
        {['Sensors', 'Data Collection', 'ML Pipeline', 'Pattern Detection', 'Insight'].map((s, i, arr) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
            <Mono style={{ fontSize: '10px', letterSpacing: '0.12em', color: i === arr.length - 1 ? 'var(--foreground)' : 'var(--muted-foreground)', padding: '0 6px' }}>
              {s}
            </Mono>
            {i < arr.length - 1 && (
              <span style={{ color: 'var(--border)', fontSize: '12px', padding: '0 4px' }}>→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Project 02: COMPLAINT MANAGEMENT — medium feature ─────────────────────────

function ComplaintFeature() {
  const { ref, visible } = useReveal(0.07);
  const [hov, setHov] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? hov ? 'translateY(-4px)' : 'translateY(0)'
          : 'translateY(20px)',
        border: `1px solid ${hov ? 'var(--foreground)' : 'var(--border)'}`,
        background: hov ? 'var(--hover-bg)' : 'transparent',
        transition: 'opacity 0.85s 0.05s cubic-bezier(0.4,0,0.2,1), transform 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease, background 0.3s ease',
      }}
    >
      {/* Top bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px 28px', borderBottom: '1px solid var(--border)',
      }}>
        <Mono style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
          {COMPLAINT.index}
        </Mono>
        <Mono style={{ fontSize: '10px', color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
          NLP · Python
        </Mono>
      </div>

      <div style={{ padding: '36px 28px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '32px' }}>
        {/* Left */}
        <div>
          <h3 style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontStyle: 'italic',
            fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
            lineHeight: 1.1, color: 'var(--foreground)',
            marginBottom: '8px',
          }}>
            AI-Enabled Complaint Management System
          </h3>
          <Mono style={{ fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '20px' }}>
            {COMPLAINT.subtitle}
          </Mono>
          <p style={{ fontSize: '13px', lineHeight: 1.7, color: 'var(--muted-foreground)', marginBottom: '24px' }}>
            {COMPLAINT.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {COMPLAINT.tags.map(t => <Tag key={t} label={t} />)}
          </div>
        </div>

        {/* Right: key functions */}
        <div>
          <Mono style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '16px' }}>
            Key functionality
          </Mono>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {COMPLAINT.keyFunctions.map((fn, i) => (
              <div key={fn} style={{
                display: 'flex', alignItems: 'flex-start', gap: '12px',
                padding: '10px 0',
                borderBottom: i < COMPLAINT.keyFunctions.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <Mono style={{ fontSize: '10px', color: 'var(--muted-foreground)', flexShrink: 0, marginTop: '1px' }}>
                  {String(i + 1).padStart(2, '0')}
                </Mono>
                <span style={{ fontSize: '13px', color: 'var(--foreground)', lineHeight: 1.5 }}>{fn}</span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '24px', borderLeft: '1px solid var(--border)', paddingLeft: '16px' }}>
            <Mono style={{ fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)', display: 'block', marginBottom: '8px' }}>
              Problem
            </Mono>
            <p style={{ fontSize: '12px', lineHeight: 1.65, color: 'var(--muted-foreground)', margin: 0 }}>
              {COMPLAINT.problem}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Project 03: MNIST — compact ───────────────────────────────────────────────

function MnistFeature() {
  const { ref, visible } = useReveal(0.08);
  const [hov, setHov] = useState(false);

  // Minimal digit grid — deterministic visual only
  const digits = [3, 7, 1, 9, 0, 4, 8, 2, 6, 5, 1, 7];

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? hov ? 'translateY(-4px)' : 'translateY(0)'
          : 'translateY(16px)',
        border: `1px solid ${hov ? 'var(--foreground)' : 'var(--border)'}`,
        background: hov ? 'var(--hover-bg)' : 'transparent',
        transition: 'opacity 0.8s 0.1s cubic-bezier(0.4,0,0.2,1), transform 0.35s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease, background 0.3s ease',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      }}
    >
      {/* Info */}
      <div style={{ padding: '28px 28px', borderRight: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
          <Mono style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted-foreground)' }}>
            {MNIST.index}
          </Mono>
          <Mono style={{ fontSize: '10px', color: 'var(--muted-foreground)' }}>PyTorch · MNIST</Mono>
        </div>
        <h3 style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
          color: 'var(--foreground)', marginBottom: '10px', lineHeight: 1.2,
        }}>
          {MNIST.title}
        </h3>
        <p style={{ fontSize: '12px', lineHeight: 1.7, color: 'var(--muted-foreground)', margin: '0 0 20px' }}>
          {MNIST.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {MNIST.tags.map(t => <Tag key={t} label={t} />)}
        </div>
      </div>

      {/* Digit grid — purely decorative, monochrome */}
      <div style={{ padding: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '8px' }}>
          {digits.map((d, i) => (
            <div key={i} style={{
              width: '36px', height: '36px',
              border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'var(--secondary)',
              opacity: 0.6 + (i % 3) * 0.15,
              transition: 'opacity 0.3s ease',
            }}>
              <Mono style={{ fontSize: '16px', color: 'var(--foreground)', lineHeight: 1 }}>{d}</Mono>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setHeaderVisible(true); },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" style={{ borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '96px 48px' }}>

        {/* Section marker */}
        <div
          ref={headerRef}
          style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            marginBottom: '80px',
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}
        >
          <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>06</Mono>
          <span style={{ height: '1px', width: '32px', background: 'var(--border)' }} />
          <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Featured Work
          </Mono>
        </div>

        {/* Projects stacked with deliberate spacing */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <AgroFeature />
          <ComplaintFeature />
          <MnistFeature />
        </div>

      </div>
    </section>
  );
}
