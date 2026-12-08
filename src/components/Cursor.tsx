import { useEffect, useRef } from 'react';

// A "retrieval" cursor: a dot follows the mouse, and four corner brackets trail it
// until they lock onto something clickable, like a search finding its match.

const TARGETS = 'a[href], button:not(:disabled), summary';
const TEXT_FIELDS = 'input, textarea';
const IDLE_SIZE = 30;
const PADDING = 6;

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const brackets = frameRef.current;
    if (!dot || !brackets) return;

    // Mouse users only; touch screens and reduced motion keep the normal cursor.
    const allowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const root = document.documentElement;
    let x = 0;
    let y = 0;
    let box = { left: 0, top: 0, width: IDLE_SIZE, height: IDLE_SIZE };
    let animation = 0;
    let active = false;

    const show = (visible: boolean) => {
      dot.classList.toggle('is-visible', visible);
      brackets.classList.toggle('is-visible', visible);
    };

    const tick = () => {
      const under = document.elementFromPoint(x, y);
      const typing = under?.closest(TEXT_FIELDS);
      const target = typing ? null : under?.closest(TARGETS);

      let goal = { left: x - IDLE_SIZE / 2, top: y - IDLE_SIZE / 2, width: IDLE_SIZE, height: IDLE_SIZE };
      if (target) {
        const rect = target.getBoundingClientRect();
        goal = {
          left: rect.left - PADDING,
          top: rect.top - PADDING,
          width: rect.width + PADDING * 2,
          height: rect.height + PADDING * 2,
        };
      }

      const ease = 0.22;
      box = {
        left: box.left + (goal.left - box.left) * ease,
        top: box.top + (goal.top - box.top) * ease,
        width: box.width + (goal.width - box.width) * ease,
        height: box.height + (goal.height - box.height) * ease,
      };

      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      brackets.style.transform = `translate3d(${box.left}px, ${box.top}px, 0)`;
      brackets.style.width = `${box.width}px`;
      brackets.style.height = `${box.height}px`;
      brackets.classList.toggle('is-locked', Boolean(target));
      // Over a text field the normal text cursor takes over.
      show(!typing);
      animation = requestAnimationFrame(tick);
    };

    const stop = () => {
      cancelAnimationFrame(animation);
      active = false;
      show(false);
      root.classList.remove('has-cursor');
    };

    const move = (event: PointerEvent) => {
      if (!allowed.matches || event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      if (!active) {
        active = true;
        box = { left: x - IDLE_SIZE / 2, top: y - IDLE_SIZE / 2, width: IDLE_SIZE, height: IDLE_SIZE };
        root.classList.add('has-cursor');
        animation = requestAnimationFrame(tick);
      }
    };

    const press = () => brackets.classList.add('is-pressed');
    const release = () => brackets.classList.remove('is-pressed');
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) stop();
    };
    const preferenceChange = () => {
      if (!allowed.matches) stop();
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    document.addEventListener('pointerout', leave);
    allowed.addEventListener('change', preferenceChange);

    return () => {
      stop();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
      document.removeEventListener('pointerout', leave);
      allowed.removeEventListener('change', preferenceChange);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={frameRef} className="cursor-frame">
        <span />
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
