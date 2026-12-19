import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

interface LiquidOilCanvasProps {
  /** Subtle visual intensity: hero sits softly behind text; reel is richer. */
  intensity?: 'subtle' | 'vivid';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

/**
 * GPU-lightweight HTML5 canvas ambient animation evoking flowing oil gold
 * droplets and high-speed crimson energy streaks. Automatically pauses under
 * prefers-reduced-motion or when scrolled offscreen.
 */
export function LiquidOilCanvas({
  intensity = 'subtle',
  className = '',
}: LiquidOilCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let t = 0;

    const palette =
      intensity === 'vivid'
        ? ['rgba(232,185,58,', 'rgba(217,30,42,', 'rgba(246,243,241,']
        : ['rgba(232,185,58,', 'rgba(217,30,42,'];

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 16 : intensity === 'vivid' ? 38 : 26;
    const streakCount = isMobile ? 4 : 8;

    const particles: Particle[] = [];
    const streaks: Array<{ x: number; y: number; len: number; speed: number; alpha: number; red: boolean }> = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: 0.18 + Math.random() * 0.45,
          vy: -0.15 - Math.random() * 0.35,
          radius: 1 + Math.random() * (intensity === 'vivid' ? 2.6 : 1.9),
          alpha: 0.12 + Math.random() * (intensity === 'vivid' ? 0.38 : 0.26),
          color: palette[i % palette.length],
        });
      }

      streaks.length = 0;
      for (let i = 0; i < streakCount; i++) {
        streaks.push({
          x: Math.random() * width,
          y: Math.random() * height,
          len: 90 + Math.random() * 190,
          speed: 2.2 + Math.random() * 3.4,
          alpha: 0.06 + Math.random() * 0.12,
          red: i % 2 === 0,
        });
      }
    };

    resize();
    seed();

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize, { passive: true });

    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible || width === 0 || height === 0) return;

      t += 0.008;
      ctx.clearRect(0, 0, width, height);

      // Flowing subtle liquid oil ribbon curves
      ctx.save();
      ctx.lineWidth = intensity === 'vivid' ? 2.2 : 1.4;
      for (let r = 0; r < 2; r++) {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, 'rgba(232,185,58,0)');
        grad.addColorStop(
          0.5,
          r === 0
            ? `rgba(232,185,58,${intensity === 'vivid' ? 0.22 : 0.1})`
            : `rgba(217,30,42,${intensity === 'vivid' ? 0.18 : 0.08})`,
        );
        grad.addColorStop(1, 'rgba(232,185,58,0)');
        ctx.strokeStyle = grad;
        ctx.beginPath();
        const baseY = height * (0.68 + r * 0.1);
        for (let x = 0; x <= width; x += 24) {
          const wave =
            Math.sin(x * 0.0045 + t * 2 + r * 2.2) * (18 + r * 8) +
            Math.cos(x * 0.002 + t) * 12;
          if (x === 0) ctx.moveTo(x, baseY + wave);
          else ctx.lineTo(x, baseY + wave);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Diagonal speed light streaks
      for (const s of streaks) {
        s.x += s.speed;
        s.y -= s.speed * 0.22;
        if (s.x - s.len > width || s.y + s.len < 0) {
          s.x = -s.len;
          s.y = height * (0.35 + Math.random() * 0.7);
        }
        const g = ctx.createLinearGradient(s.x, s.y, s.x - s.len, s.y + s.len * 0.22);
        g.addColorStop(
          0,
          s.red ? `rgba(217,30,42,${s.alpha})` : `rgba(232,185,58,${s.alpha})`,
        );
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - s.len, s.y + s.len * 0.22);
        ctx.stroke();
      }

      // Floating amber & crimson micro-droplets
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;

        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [intensity, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
