import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';

// A glass entrance. Entering "deconstructs" it: the surface breaks into tiles
// that fall away to reveal the portfolio.

const COLUMNS = 8;
const ROWS = 6;
const EXIT_MS = 1100;
const SEEN_KEY = 'prelander-seen';

const CHIPS = ['Question', 'Understand', 'Build'];

// Show once per browser session, and never in front of a link to a specific section.
export function shouldShowPrelander() {
  if (window.location.hash.length > 1) return false;
  try {
    return sessionStorage.getItem(SEEN_KEY) !== 'yes';
  } catch {
    return true;
  }
}

export default function Prelander({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef(0);

  const enter = useCallback(() => {
    if (timerRef.current) return;
    try {
      sessionStorage.setItem(SEEN_KEY, 'yes');
    } catch {
      // Storage can be blocked; the entrance will simply show again next time.
    }
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLeaving(true);
    timerRef.current = window.setTimeout(onDone, still ? 0 : EXIT_MS);
  }, [onDone]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('prelander-open');
    buttonRef.current?.focus({ preventScroll: true });

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') enter();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
      window.clearTimeout(timerRef.current);
      timerRef.current = 0;
      document.body.style.overflow = previousOverflow;
      document.documentElement.classList.remove('prelander-open');
    };
  }, [enter]);

  // The pane tilts toward the pointer and a highlight slides across the glass.
  const handlePointer = (event: PointerEvent) => {
    const root = rootRef.current;
    if (!root || event.pointerType !== 'mouse') return;
    root.style.setProperty('--px', String(event.clientX / window.innerWidth - 0.5));
    root.style.setProperty('--py', String(event.clientY / window.innerHeight - 0.5));
  };

  return (
    <div
      ref={rootRef}
      className={leaving ? 'prelander is-leaving' : 'prelander'}
      role="dialog"
      aria-modal="true"
      aria-labelledby="prelander-title"
      onPointerMove={handlePointer}
    >
      <div className="prelander-tiles" aria-hidden="true">
        {Array.from({ length: COLUMNS * ROWS }, (_, i) => {
          const column = i % COLUMNS;
          const row = Math.floor(i / COLUMNS);
          // Tiles leave from the centre outwards.
          const distance = Math.hypot(column - (COLUMNS - 1) / 2, row - (ROWS - 1) / 2);
          const style = {
            '--delay': `${(distance * 0.09).toFixed(2)}s`,
            '--turn': `${((i * 47) % 50) - 25}deg`,
          } as CSSProperties;
          return <span key={i} style={style} />;
        })}
      </div>

      <div className="prelander-scene">
        <div className="prelander-orb prelander-orb-a" aria-hidden="true" />
        <div className="prelander-orb prelander-orb-b" aria-hidden="true" />
        <div className="prelander-orb prelander-orb-c" aria-hidden="true" />

        <div className="prelander-pane">
          <p className="prelander-eyebrow font-mono">Kishore V</p>
          <h2 id="prelander-title" className="prelander-title font-serif">
            <i>Deconstruct the obvious.</i>
            <span>Reimagine the possible.</span>
          </h2>
          <p className="prelander-sub">ML and software · retrieval and AI memory</p>
          <button ref={buttonRef} type="button" className="prelander-enter font-mono" onClick={enter}>
            Enter portfolio <span aria-hidden="true">→</span>
          </button>
        </div>

        {CHIPS.map((chip, index) => (
          <span key={chip} className={`prelander-chip prelander-chip-${index + 1} font-mono`} aria-hidden="true">
            0{index + 1} {chip}
          </span>
        ))}

        <p className="prelander-hint font-mono">Press Enter or Esc</p>
      </div>
    </div>
  );
}
