import { useEffect, useRef, useState } from 'react';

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

function FooterLink({ label, href, external = true }: { label: string; href: string; external?: boolean }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        textDecoration: 'none',
        color: hov ? 'var(--foreground)' : 'var(--muted-foreground)',
        background: hov ? 'var(--hover-bg)' : 'transparent',
        padding: '6px 10px',
        margin: '-6px -10px',
        transform: hov ? 'translateY(-1px)' : 'translateY(0)',
        transition: 'color 0.25s ease, background 0.25s ease, transform 0.25s ease',
      }}
    >
      <Mono style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
        {label}
      </Mono>
      <span style={{
        fontSize: '11px',
        opacity: hov ? 1 : 0,
        transform: hov ? 'translateX(0)' : 'translateX(-4px)',
        transition: 'opacity 0.25s ease, transform 0.25s ease',
      }}>
        ↗
      </span>
    </a>
  );
}

export default function Footer() {
  const { ref: contactRef, visible: contactVisible } = useReveal(0.06);
  const { ref: footerRef, visible: footerVisible } = useReveal(0.08);
  const [mailHov, setMailHov] = useState(false);

  return (
    <>
      {/* ── Contact section ────────────────────────────────────────────── */}
      <section id="contact" style={{ borderBottom: '1px solid var(--border)' }}>
        <div
          ref={contactRef}
          style={{ maxWidth: '1400px', margin: '0 auto', padding: '140px 48px 112px' }}
        >
          {/* Section marker */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '16px',
            marginBottom: '64px',
            opacity: contactVisible ? 1 : 0,
            transform: contactVisible ? 'translateY(0)' : 'translateY(14px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
          }}>
            <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em' }}>09</Mono>
            <span style={{ height: '1px', width: '32px', background: 'var(--border)' }} />
            <Mono style={{ fontSize: '11px', color: 'var(--muted-foreground)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              Contact
            </Mono>
          </div>

          {/* Main heading */}
          <div style={{
            maxWidth: '900px',
            marginBottom: '48px',
            opacity: contactVisible ? 1 : 0,
            transform: contactVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.9s 0.06s cubic-bezier(0.4,0,0.2,1), transform 0.9s 0.06s cubic-bezier(0.4,0,0.2,1)',
          }}>
            <h2 style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontStyle: 'italic',
              fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
              lineHeight: 1.0,
              color: 'var(--foreground)',
              marginBottom: '28px',
              letterSpacing: '-0.01em',
            }}>
              Have an idea?<br />Let's talk.
            </h2>
            <p style={{
              fontSize: '16px',
              lineHeight: 1.72,
              color: 'var(--muted-foreground)',
              maxWidth: '480px',
            }}>
              I'm always interested in exploring difficult problems, building useful systems, and learning something new.
            </p>
          </div>

          {/* CTA */}
          <div style={{
            opacity: contactVisible ? 1 : 0,
            transform: contactVisible ? 'translateY(0)' : 'translateY(16px)',
            transition: 'opacity 0.8s 0.15s ease, transform 0.8s 0.15s ease',
          }}>
            <a
              href="mailto:kish2008.orev@gmail.com"
              onMouseEnter={() => setMailHov(true)}
              onMouseLeave={() => setMailHov(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '16px',
                textDecoration: 'none',
                padding: '20px 36px',
                border: `1px solid ${mailHov ? 'var(--foreground)' : 'var(--border)'}`,
                background: mailHov ? 'var(--foreground)' : 'transparent',
                transform: mailHov ? 'translateY(-2px)' : 'translateY(0)',
                transition: 'background 0.3s cubic-bezier(0.4,0,0.2,1), border-color 0.3s ease, transform 0.25s cubic-bezier(0.4,0,0.2,1)',
              }}
            >
              <Mono style={{
                fontSize: '13px',
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: mailHov ? 'var(--background)' : 'var(--foreground)',
                transition: 'color 0.3s ease',
              }}>
                Mail Me
              </Mono>
              <span style={{
                fontSize: '18px',
                color: mailHov ? 'var(--background)' : 'var(--foreground)',
                transform: mailHov ? 'translateX(4px)' : 'translateX(0)',
                transition: 'color 0.3s ease, transform 0.3s cubic-bezier(0.4,0,0.2,1)',
                lineHeight: 1,
              }}>
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer>
        <div
          ref={footerRef}
          style={{
            maxWidth: '1400px', margin: '0 auto',
            padding: '56px 48px 64px',
            opacity: footerVisible ? 1 : 0,
            transition: 'opacity 0.8s ease',
          }}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            alignItems: 'end',
          }}
            className="footer-grid"
          >
            {/* Name + statement */}
            <div>
              <Mono style={{
                fontSize: '13px',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--foreground)',
                display: 'block',
                marginBottom: '12px',
              }}>
                Kishore V
              </Mono>
              <p style={{
                fontSize: '12px',
                lineHeight: 1.65,
                color: 'var(--muted-foreground)',
                maxWidth: '280px',
                fontStyle: 'italic',
                fontFamily: "'Instrument Serif', Georgia, serif",
              }}>
                "I build systems that make information useful."
              </p>
            </div>

            {/* Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <FooterLink label="GitHub"   href="https://github.com/KishoreKezz"                       external={true} />
              <FooterLink label="LinkedIn" href="https://www.linkedin.com/in/kishore-v-838362381"      external={true} />
              <FooterLink label="Email"    href="mailto:kish2008.orev@gmail.com"                       external={false} />
            </div>

            {/* Copyright */}
            <div style={{ textAlign: 'right' }} className="footer-copy">
              <Mono style={{
                fontSize: '10px',
                letterSpacing: '0.14em',
                color: 'var(--muted-foreground)',
                display: 'block',
                marginBottom: '4px',
              }}>
                © {new Date().getFullYear()} Kishore V
              </Mono>
              <Mono style={{
                fontSize: '10px',
                letterSpacing: '0.1em',
                color: 'var(--muted-foreground)',
                opacity: 0.5,
              }}>
                Chennai, India
              </Mono>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
