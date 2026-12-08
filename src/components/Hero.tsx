import { useEffect, useRef } from 'react';
import kishorPhoto from '../imports/Kish_Portfolio.png';
import { resumeUrl } from '../constants';

export default function Hero() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      leftRef.current?.classList.add('visible');
      setTimeout(() => rightRef.current?.classList.add('visible'), 180);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Status bar */}
      <div className="pt-24 pb-6 px-6 md:px-12 max-w-[1400px] mx-auto w-full">
        <div className="hero-intro-status flex items-center gap-2.5 reveal visible">
          <span className="pulse-dot w-2 h-2 rounded-full bg-[var(--foreground)] opacity-70" />
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-[var(--muted-foreground)]">
            Open to internships & opportunities
          </span>
        </div>
      </div>

      {/* Cinematic split layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 max-w-[1400px] mx-auto w-full px-6 md:px-12 gap-8 lg:gap-0 pb-16 lg:pb-0">
        {/* Left: Text content */}
        <div
          ref={leftRef}
          className="reveal flex flex-col justify-center lg:pr-16 xl:pr-24 py-8 lg:py-16"
        >
          {/* Section marker */}
          <div className="hero-intro-section flex items-center gap-3 mb-12">
            <span className="hero-section-number font-mono text-xs text-[var(--muted-foreground)] tracking-[0.2em]">01</span>
            <span className="h-px flex-1 max-w-[40px] bg-[var(--border)]" />
          </div>

          {/* Name */}
          <h1 className="hero-intro-item hero-intro-heading font-serif text-6xl sm:text-7xl xl:text-8xl leading-[0.9] tracking-tight text-[var(--foreground)] mb-8">
            <span className="hero-text-mask">
              <span className="hero-name-line"><span className="italic">Kishore</span> V</span>
            </span>
          </h1>

          {/* Role tag */}
          <div className="hero-intro-item hero-intro-subtitle mb-10">
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)]">
              B.Tech IT Student
            </span>
          </div>

          {/* Tagline */}
          <p className="hero-intro-item hero-intro-tagline text-lg md:text-xl text-[var(--muted-foreground)] font-light leading-relaxed max-w-sm mb-12">
            <span className="hero-text-mask">
              <span className="hero-tagline-line">"Exploring the difficult.</span>
            </span>
            <span className="hero-text-mask">
              <span className="hero-tagline-line">Building what comes next."</span>
            </span>
          </p>

          {/* CTAs */}
          <div className="hero-intro-item hero-intro-actions flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="btn-lift inline-flex items-center justify-center h-12 px-8 bg-[var(--foreground)] text-[var(--background)] font-mono text-xs tracking-[0.2em] uppercase hover:bg-[var(--muted-foreground)]"
            >
              View Projects
            </a>
            <a
              href={resumeUrl}
              download="Kishore_V_Resume.pdf"
              className="btn-lift inline-flex items-center justify-center h-12 px-8 border border-[var(--border)] text-[var(--foreground)] font-mono text-xs tracking-[0.2em] uppercase hover:border-[var(--foreground)]"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right: Editorial photo treatment */}
        <div
          ref={rightRef}
          className="reveal reveal-delay-2 relative flex items-center justify-center lg:justify-end"
        >
          <div className="hero-intro-photo relative w-full max-w-[460px] aspect-[3/4]">
            {/* Technical grid overlay — editorial decoration */}
            <div className="absolute inset-0 pointer-events-none z-10">
              {/* Corner marks */}
              <span className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[var(--border)]" />
              <span className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[var(--border)]" />
              <span className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[var(--border)]" />
              <span className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[var(--border)]" />

              {/* Vertical label */}
              <div className="absolute -right-10 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 hidden lg:flex">
                <span className="h-12 w-px bg-[var(--border)]" />
                <span
                  className="font-mono text-[10px] text-[var(--muted-foreground)] tracking-[0.2em] uppercase"
                  style={{ writingMode: 'vertical-rl' }}
                >
                  KV / 2025
                </span>
                <span className="h-12 w-px bg-[var(--border)]" />
              </div>
            </div>

            {/* Portrait — editorial monochrome treatment */}
            <div className="hero-photo-wrap w-full h-full bg-[#0a0a0a] relative">
              <img
                src={kishorPhoto}
                alt="Kishore V — B.Tech IT Student"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Caption */}
            <div className="absolute -bottom-8 left-0 right-0 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--muted-foreground)] uppercase">
                Chennai, India
              </span>
              <span className="font-mono text-[10px] tracking-[0.15em] text-[var(--muted-foreground)] uppercase">
                2025–2029
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom divider with scroll cue */}
      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 py-8 lg:py-12 flex items-center justify-between border-t border-[var(--border)] mt-16">
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--muted-foreground)]">
          Easwari Engineering College
        </span>
        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
          <span className="font-mono text-xs tracking-wider">Scroll</span>
          <svg className="animate-bounce" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </div>
    </section>
  );
}
