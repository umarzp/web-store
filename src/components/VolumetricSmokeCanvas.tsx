import { useEffect, useRef } from 'react';
import { type MotionValue, useReducedMotion } from 'motion/react';

interface SmokePlume {
  xFrac: number;
  yFrac: number;
  rxFrac: number;
  ryFrac: number;
  driftX: number;
  driftY: number;
  phase: number;
  alpha: number;
  warmth: number; // 0 = cool silver mist, 1 = subtle amber rim
}

interface DustMote {
  xFrac: number;
  yFrac: number;
  size: number;
  speed: number;
  phase: number;
  alpha: number;
}

const PLUMES: SmokePlume[] = [
  // Wide lower floor clouds extending left & right edges across 100vw
  { xFrac: 0.08, yFrac: 0.86, rxFrac: 0.28, ryFrac: 0.16, driftX: -0.055, driftY: -0.04, phase: 0.4, alpha: 0.24, warmth: 0 },
  { xFrac: 0.22, yFrac: 0.80, rxFrac: 0.26, ryFrac: 0.18, driftX: -0.04, driftY: -0.05, phase: 1.7, alpha: 0.26, warmth: 0.12 },
  { xFrac: 0.36, yFrac: 0.88, rxFrac: 0.25, ryFrac: 0.15, driftX: -0.025, driftY: -0.03, phase: 2.9, alpha: 0.22, warmth: 0.25 },
  { xFrac: 0.64, yFrac: 0.88, rxFrac: 0.25, ryFrac: 0.15, driftX: 0.025, driftY: -0.03, phase: 3.6, alpha: 0.22, warmth: 0.25 },
  { xFrac: 0.78, yFrac: 0.80, rxFrac: 0.26, ryFrac: 0.18, driftX: 0.04, driftY: -0.05, phase: 4.8, alpha: 0.26, warmth: 0.12 },
  { xFrac: 0.92, yFrac: 0.86, rxFrac: 0.28, ryFrac: 0.16, driftX: 0.055, driftY: -0.04, phase: 5.5, alpha: 0.24, warmth: 0 },
  // Mid-height atmospheric wisps spreading out from center
  { xFrac: 0.16, yFrac: 0.64, rxFrac: 0.22, ryFrac: 0.17, driftX: -0.045, driftY: -0.06, phase: 1.1, alpha: 0.14, warmth: 0.15 },
  { xFrac: 0.84, yFrac: 0.64, rxFrac: 0.22, ryFrac: 0.17, driftX: 0.045, driftY: -0.06, phase: 4.1, alpha: 0.14, warmth: 0.15 },
  // Subtle foreground floor glow
  { xFrac: 0.50, yFrac: 0.92, rxFrac: 0.44, ryFrac: 0.14, driftX: 0.0, driftY: -0.03, phase: 2.1, alpha: 0.2, warmth: 0.35 },
];

const MOTES: DustMote[] = Array.from({ length: 24 }, (_, idx) => {
  const seed = (idx * 9301 + 49297) % 233280;
  const r1 = seed / 233280;
  const r2 = ((seed * 7 + 13) % 233280) / 233280;
  const r3 = ((seed * 19 + 37) % 233280) / 233280;
  return {
    xFrac: 0.08 + r1 * 0.84,
    yFrac: 0.22 + r2 * 0.68,
    size: 1.1 + r3 * 1.9,
    speed: 0.05 + r1 * 0.08,
    phase: r2 * Math.PI * 2,
    alpha: 0.14 + r3 * 0.28,
  };
});

function createMistSprite(rgb: string): HTMLCanvasElement {
  const size = 256;
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sctx = sprite.getContext('2d');
  if (!sctx) return sprite;

  const grad = sctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${rgb}, 0.55)`);
  grad.addColorStop(0.28, `rgba(${rgb}, 0.32)`);
  grad.addColorStop(0.58, `rgba(${rgb}, 0.10)`);
  grad.addColorStop(1, `rgba(${rgb}, 0)`);
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, size, size);
  return sprite;
}

interface VolumetricSmokeCanvasProps {
  progress: MotionValue<number>;
  layer?: 'background' | 'foreground';
}

export function VolumetricSmokeCanvas({
  progress,
  layer = 'background',
}: VolumetricSmokeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const coolSprite = createMistSprite('215, 222, 230');
    const warmSprite = createMistSprite('238, 168, 108');

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (!isVisible || width === 0 || height === 0) return;

      const p = shouldReduceMotion ? 0.85 : progress.get();
      ctx.clearRect(0, 0, width, height);

      // Completely hidden at initial scroll=0 so only the phone on #000 is displayed
      const revealAlpha = Math.max(0, Math.min(1, (p - 0.04) / 0.34));
      if (revealAlpha <= 0.002) return;

      const t = shouldReduceMotion ? 0 : now * 0.00035;

      if (layer === 'background') {
        // Full-canvas elliptical glow across entire viewport width & height (zero clipped edges)
        const floorGrad = ctx.createRadialGradient(
          width * 0.5,
          height * 0.84,
          0,
          width * 0.5,
          height * 0.84,
          Math.max(width * 0.64, height * 0.58)
        );
        floorGrad.addColorStop(0, `rgba(225, 130, 58, ${0.14 * revealAlpha})`);
        floorGrad.addColorStop(0.42, `rgba(175, 184, 194, ${0.07 * revealAlpha})`);
        floorGrad.addColorStop(0.76, `rgba(120, 128, 138, ${0.02 * revealAlpha})`);
        floorGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, 0, width, height);

        // Volumetric mist plumes spanning edge-to-edge
        for (let i = 0; i < PLUMES.length; i++) {
          const pl = PLUMES[i];
          const swayX = Math.sin(t + pl.phase) * 0.018;
          const swayY = Math.cos(t * 0.8 + pl.phase) * 0.012;
          const cx = (pl.xFrac + pl.driftX * p + swayX) * width;
          const cy = (pl.yFrac + pl.driftY * p + swayY) * height;
          const rx = pl.rxFrac * width * (0.9 + 0.18 * p);
          const ry = pl.ryFrac * height * (0.9 + 0.16 * p);

          ctx.globalAlpha = pl.alpha * revealAlpha;
          const sprite = pl.warmth > 0.2 ? warmSprite : coolSprite;
          ctx.drawImage(sprite, cx - rx, cy - ry, rx * 2, ry * 2);
        }

        // Subtle drifting warm dust motes
        for (let i = 0; i < MOTES.length; i++) {
          const m = MOTES[i];
          const mx = (m.xFrac + Math.sin(t * 0.9 + m.phase) * 0.014) * width;
          const my = ((m.yFrac - p * m.speed + Math.cos(t + m.phase) * 0.01 + 1) % 1) * height;
          ctx.globalAlpha = m.alpha * revealAlpha * (0.5 + 0.5 * Math.sin(t * 2 + m.phase));
          ctx.fillStyle = i % 3 === 0 ? '#f4c991' : '#ffffff';
          ctx.beginPath();
          ctx.arc(mx, my, m.size, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Subtle foreground floor mist strictly below podium rim (y >= 84%), bridging podium to 100vw
        for (let i = 0; i < 6; i++) {
          const pl = PLUMES[i];
          const swayX = Math.sin(t * 1.1 + pl.phase + 1.4) * 0.024;
          const cx = (pl.xFrac + pl.driftX * 1.2 * p + swayX) * width;
          const cy = (0.90 + Math.cos(t + pl.phase) * 0.015) * height;
          const rx = pl.rxFrac * width * (0.85 + 0.2 * p);
          const ry = 0.12 * height;

          ctx.globalAlpha = 0.16 * revealAlpha;
          ctx.drawImage(coolSprite, cx - rx, cy - ry, rx * 2, ry * 2);
        }
      }

      ctx.globalAlpha = 1;
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
    };
  }, [layer, progress, shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={
        layer === 'foreground'
          ? 'pointer-events-none absolute inset-0 z-[15] h-full w-full'
          : 'pointer-events-none absolute inset-0 z-0 h-full w-full'
      }
    />
  );
}
