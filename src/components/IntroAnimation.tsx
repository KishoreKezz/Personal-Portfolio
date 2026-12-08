import { useEffect, useRef, type CSSProperties } from 'react';

const REVEAL_START = 4100;
const INTRO_DURATION = 5850;
const HANDOFF_MEASURE_AT = 3000;
const HANDOFF_DELAY = 250;
const HANDOFF_DURATION = 950;

interface IntroAnimationProps {
  active: boolean;
  onReveal: () => void;
  onComplete: (skipped: boolean) => void;
}

export default function IntroAnimation({ active, onReveal, onComplete }: IntroAnimationProps) {
  const completedRef = useRef(false);
  const lockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const animations: Animation[] = [];

    document.body.style.overflow = 'hidden';

    const complete = (skipped = false) => {
      if (completedRef.current) return;
      completedRef.current = true;
      onComplete(skipped);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') complete(true);
    };
    const handleMotionPreference = (event: MediaQueryListEvent) => {
      if (event.matches) complete(true);
    };

    const measureTimer = window.setTimeout(() => {
      const lockup = lockupRef.current;
      const navbarBrand = document.querySelector<HTMLElement>('[data-navbar-brand]');
      if (!lockup || !navbarBrand) return;

      const lockupRect = lockup.getBoundingClientRect();
      const targetRect = navbarBrand.getBoundingClientRect();
      const scale = Math.min(1, targetRect.width / lockupRect.width);
      const translateX = targetRect.left + targetRect.width / 2 - (lockupRect.left + lockupRect.width / 2);
      const translateY = targetRect.top + targetRect.height / 2 - (lockupRect.top + lockupRect.height / 2);

      animations.push(
        lockup.animate(
          [
            { transform: 'translate3d(0, 0, 0) scale(1)' },
            {
              transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
              offset: 1,
            },
          ],
          {
            delay: HANDOFF_DELAY,
            duration: HANDOFF_DURATION,
            easing: 'cubic-bezier(0.76, 0, 0.24, 1)',
            fill: 'forwards',
          }
        )
      );
    }, HANDOFF_MEASURE_AT);

    const revealTimer = window.setTimeout(onReveal, REVEAL_START);
    const timer = window.setTimeout(() => complete(false), INTRO_DURATION);
    window.addEventListener('keydown', handleKeyDown);
    reducedMotion.addEventListener('change', handleMotionPreference);

    return () => {
      window.clearTimeout(measureTimer);
      window.clearTimeout(revealTimer);
      window.clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
      window.removeEventListener('keydown', handleKeyDown);
      reducedMotion.removeEventListener('change', handleMotionPreference);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, onComplete, onReveal]);

  if (!active) return null;

  const faviconUrl = `${import.meta.env.BASE_URL}favicon.svg`;
  const handleSkip = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete(true);
  };

  return (
    <div className="intro-overlay" role="dialog" aria-modal="true" aria-label="Portfolio introduction">
      <div className="intro-environment-layer intro-environment-lead" aria-hidden="true" />
      <div className="intro-environment-layer intro-environment-main" aria-hidden="true" />

      <div ref={lockupRef} className="intro-lockup" aria-label="Kishore V">
        <div className="intro-mark-mask">
          <img className="intro-mark" src={faviconUrl} alt="" />
        </div>
        <div className="intro-wordmark-clip" aria-hidden="true">
          <span className="intro-wordmark font-mono">
            {'ISHORE V'.split('').map((letter, index) => (
              <span
                className="intro-letter"
                style={{ '--letter-index': index } as CSSProperties}
                key={`${letter}-${index}`}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </span>
            ))}
          </span>
        </div>
      </div>

      <button className="intro-skip font-mono" type="button" onClick={handleSkip}>
        Skip
      </button>
    </div>
  );
}
