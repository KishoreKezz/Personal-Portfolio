import { useEffect, useRef, type CSSProperties } from 'react';

// The quote arrives as loose parts and is assembled by scrolling:
// first the obvious is deconstructed, then the possible is reimagined.

const LINES = [
  { text: 'Deconstruct the obvious.', className: 'philosophy-understand' },
  { text: 'Reimagine the possible.', className: 'philosophy-build' },
];

const STAGES = ['Scatter', 'Deconstruct', 'Reimagine'];

// Deterministic scatter, so the parts land in the same place on every visit.
function scatter(seed: number) {
  const noise = (n: number) => {
    const value = Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453;
    return value - Math.floor(value) - 0.5;
  };
  return {
    '--dx': `${(noise(1) * 2.4).toFixed(2)}em`,
    '--dy': `${(noise(2) * 2).toFixed(2)}em`,
    '--turn': `${(noise(3) * 150).toFixed(0)}deg`,
  } as CSSProperties;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const progress = still.matches || distance <= 0 ? 1 : clamp(-rect.top / distance);

      section.style.setProperty('--first', String(clamp(progress / 0.4)));
      section.style.setProperty('--second', String(clamp((progress - 0.4) / 0.4)));
      section.style.setProperty('--progress', String(progress));
      section.dataset.stage = progress < 0.15 ? '0' : progress < 0.75 ? '1' : '2';
      if (percentRef.current) percentRef.current.textContent = `${Math.round(clamp(progress / 0.8) * 100)}%`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    still.addEventListener('change', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      still.removeEventListener('change', schedule);
    };
  }, []);

  let seed = 0;

  return (
    <section id="philosophy" ref={sectionRef} className="philosophy" data-stage="0">
      <div className="philosophy-stage">
        <div className="philosophy-inner">
          <div className="flex items-center gap-4 font-mono text-xs tracking-[0.2em]">
            <span className="text-[var(--signal)]">06</span>
            <span className="h-px w-8 bg-[var(--border)]" />
            <span className="uppercase text-[var(--muted-foreground)]">Philosophy</span>
          </div>

          <div>
          <blockquote className="philosophy-quote font-serif">
            <p className="sr-only">{LINES.map((line) => line.text).join(' ')}</p>
            {LINES.map((line) => (
              <p key={line.text} className={line.className} aria-hidden="true">
                {line.text.split(' ').map((word, wordIndex) => (
                  <span key={wordIndex}>
                    <span className="philosophy-word">
                      {word.split('').map((letter, letterIndex) => (
                        <span key={letterIndex} className="philosophy-letter" style={scatter(++seed)}>
                          {letter}
                        </span>
                      ))}
                    </span>{' '}
                  </span>
                ))}
              </p>
            ))}
          </blockquote>

            <p className="philosophy-explain">
              I question assumptions, seek the fundamentals, and explore possibilities beyond conventional
              thinking. I believe great engineering begins with understanding, grows through
              experimentation, and leads to ideas that challenge what's possible.
            </p>
          </div>

          <div className="font-mono text-xs tracking-[0.2em] uppercase">
            <div className="philosophy-track" aria-hidden="true">
              <span />
            </div>
            <div className="flex justify-between gap-4 mt-3">
              <ol className="flex flex-wrap gap-x-6 gap-y-1">
                {STAGES.map((stage) => (
                  <li key={stage} className="philosophy-step">{stage}</li>
                ))}
              </ol>
              <span ref={percentRef} className="text-[var(--signal)] tabular-nums" aria-hidden="true">0%</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
