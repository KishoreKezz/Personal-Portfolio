import { useEffect, useRef } from 'react';

// Decorative point clusters behind the cover. These are not real embeddings.
// Each searchable section owns one group of dots at a fixed place; choosing it
// lights up those same dots. All dots stay in one "field": the open area to the
// right of the search box (above the name on narrow screens).

type Spot = { x: number; y: number; radius: number };
type Box = { left: number; right: number; top: number; bottom: number };

const randomPoint = () => ({
  distance: Math.sqrt(Math.random()),
  angle: Math.random() * Math.PI * 2,
  speed: 0.4 + Math.random(),
});

const DOTS_PER_CLUSTER = 24;

// Faint filler dots, positioned as fractions of the field.
const ambient = Array.from({ length: 110 }, () => ({ u: Math.random(), v: Math.random() }));

export default function PointField({ labels, active }: { labels: string[]; active: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const redrawRef = useRef(() => {});
  const labelsRef = useRef(labels);

  useEffect(() => {
    activeRef.current = active;
    redrawRef.current();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const clusters = labelsRef.current.map(() => Array.from({ length: DOTS_PER_CLUSTER }, randomPoint));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let pointerX = -999;
    let pointerY = -999;
    let time = 0;
    let frame = 0;
    let signal = '';
    let muted = '';
    let foreground = '';
    let background = '';
    let dark = true;
    let photo: Box = { left: 0, right: 0, top: 0, bottom: 0 };
    let field: Box = { left: 0, right: 0, top: 0, bottom: 0 };
    let spots: Spot[] = [];
    let spotsWidth = 0;
    let spotsHeight = 0;

    const readColours = () => {
      const style = getComputedStyle(document.documentElement);
      signal = style.getPropertyValue('--signal').trim();
      muted = style.getPropertyValue('--muted-foreground').trim();
      foreground = style.getPropertyValue('--foreground').trim();
      background = style.getPropertyValue('--background').trim();
      dark = document.documentElement.classList.contains('dark');
    };

    const measure = () => {
      const cover = canvas.parentElement;
      const portrait = cover?.querySelector('.cover-portrait');
      const search = cover?.querySelector('.cover-search');
      if (!cover || !portrait || !search) return;

      const origin = canvas.getBoundingClientRect();
      const relative = (box: DOMRect): Box => ({
        left: box.left - origin.left,
        right: box.right - origin.left,
        top: box.top - origin.top,
        bottom: box.bottom - origin.top,
      });
      photo = relative(portrait.getBoundingClientRect());

      // The answer box changes height between keywords; keep every group where it is.
      if (spots.length && width === spotsWidth && Math.abs(height - spotsHeight) < 80) return;
      spotsWidth = width;
      spotsHeight = height;

      // Text is measured by its glyphs, not by its full-width box.
      const textBox = (element: Element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return relative(range.getBoundingClientRect());
      };

      const searchBox = relative(search.getBoundingClientRect());
      const footer = cover.querySelector('.cover-footer');
      const headerHeight = 64;
      const lowest = Math.min(footer ? relative(footer.getBoundingClientRect()).top : height, window.innerHeight);

      if (width <= 820) {
        field = { left: 0, right: width, top: headerHeight, bottom: Math.min(searchBox.top, lowest) };
      } else {
        // Right of the search box; if the photo leaves too little room there, use the right half.
        const left = photo.left - searchBox.right >= 150 ? searchBox.right + 8 : width / 2;
        field = { left, right: width, top: headerHeight, bottom: lowest };
      }

      const blocked = [
        photo,
        searchBox,
        ...Array.from(cover.querySelectorAll('.cover-status > span, .cover-name i, .cover-role'), textBox),
      ];

      const candidates: Spot[] = [];
      for (let y = field.top; y < field.bottom; y += 10) {
        for (let x = field.left; x < field.right; x += 10) {
          let radius = Math.min(x - field.left, field.right - x, y - field.top, field.bottom - y);
          for (const box of blocked) {
            const dx = Math.max(box.left - x, 0, x - box.right);
            const dy = Math.max(box.top - y, 0, y - box.bottom);
            radius = Math.min(radius, Math.hypot(dx, dy));
          }
          if (radius >= 24) candidates.push({ x, y, radius });
        }
      }

      // Spread the groups as far apart as the field allows, preferring roomy places.
      const pick = (minRadius: number) => {
        const pool = candidates.filter((c) => c.radius >= minRadius);
        const chosen: Spot[] = [];
        let separation = Infinity;
        while (pool.length && chosen.length < clusters.length) {
          let best = pool[0];
          let bestGap = -1;
          for (const c of pool) {
            const gap = chosen.length ? Math.min(...chosen.map((o) => Math.hypot(o.x - c.x, o.y - c.y))) : c.radius;
            if (gap > bestGap) {
              best = c;
              bestGap = gap;
            }
          }
          if (chosen.length) separation = Math.min(separation, bestGap);
          chosen.push(best);
        }
        return { chosen, separation };
      };

      let result = pick(24);
      for (const minRadius of [64, 48, 36]) {
        const attempt = pick(minRadius);
        if (attempt.chosen.length === clusters.length && attempt.separation >= 100) {
          result = attempt;
          break;
        }
      }
      spots = result.chosen.map((s) => ({ ...s, radius: Math.max(52, Math.min(s.radius, 100)) }));
    };

    const covered = (x: number, y: number) =>
      x > photo.left - 8 && x < photo.right + 8 && y > photo.top - 8 && y < photo.bottom + 8;

    const dot = (x: number, y: number, lit: boolean) => {
      if (covered(x, y) || x < field.left) return false;
      const near = Math.hypot(x - pointerX, y - pointerY) < 120;
      // Dots on a light background need to be larger and stronger to read.
      const size = (lit || near ? 2.4 : 1.4) + (dark ? 0 : 0.5);
      ctx.globalAlpha = lit || near ? 1 : dark ? 0.45 : 0.65;
      ctx.fillStyle = lit ? signal : near ? foreground : muted;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
      return true;
    };

    const draw = () => {
      const hit = activeRef.current;
      ctx.clearRect(0, 0, width, height);

      for (const { u, v } of ambient) {
        dot(field.left + u * (field.right - field.left), field.top + v * (field.bottom - field.top), false);
      }

      spots.forEach((spot, index) => {
        const lit = index === hit;
        for (const point of clusters[index]) {
          const angle = point.angle + time * 0.00004 * point.speed;
          const x = spot.x + Math.cos(angle) * point.distance * spot.radius;
          const y = spot.y + Math.sin(angle) * point.distance * spot.radius * 0.8;
          if (dot(x, y, lit) && lit) {
            ctx.globalAlpha = dark ? 0.18 : 0.35;
            ctx.strokeStyle = signal;
            ctx.beginPath();
            ctx.moveTo(spot.x, spot.y);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
        }
      });

      ctx.globalAlpha = 1;
      const spot = spots[hit];
      if (spot) {
        const label = labelsRef.current[hit].toUpperCase();
        ctx.font = "500 12px 'JetBrains Mono', monospace";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        // A backing plate keeps the label readable over the connecting lines.
        const labelWidth = ctx.measureText(label).width + 16;
        const labelX = Math.min(width - labelWidth / 2 - 4, Math.max(labelWidth / 2 + 4, spot.x));
        ctx.fillStyle = signal;
        ctx.fillRect(labelX - labelWidth / 2, spot.y - 11, labelWidth, 22);
        ctx.fillStyle = background;
        ctx.fillText(label, labelX, spot.y + 1);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      measure();
      draw();
    };

    const loop = (now: number) => {
      time = now;
      draw();
      frame = requestAnimationFrame(loop);
    };

    const handlePointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      pointerY = event.clientY - rect.top;
    };

    readColours();
    redrawRef.current = draw;
    // Web fonts change the width of the name once they load, so place the groups again.
    document.fonts.ready.then(() => {
      spots = [];
      measure();
      draw();
    });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => { readColours(); draw(); });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Only animate while the cover is on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);

    window.addEventListener('pointermove', handlePointer, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener('pointermove', handlePointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="cover-field" aria-hidden="true" />;
}
