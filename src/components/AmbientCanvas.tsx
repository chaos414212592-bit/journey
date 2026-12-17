import { useEffect, useRef } from 'react';
import type { ParticleMode } from '../types/game';

interface AmbientCanvasProps {
  mode: ParticleMode;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  hueType: 'primary' | 'secondary' | 'rain';
}

export function AmbientCanvas({ mode }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = mode === 'rain_leaves' || mode === 'storm_fire' ? 52 : 38;
    const particles: Particle[] = [];

    const spawnParticle = (initial = false): Particle => {
      if (mode === 'rain_leaves') {
        const isLeaf = Math.random() < 0.28;
        return {
          x: Math.random() * width,
          y: initial ? Math.random() * height : -20,
          vx: isLeaf ? -0.6 - Math.random() * 0.7 : -1.4,
          vy: isLeaf ? 0.75 + Math.random() * 0.85 : 5.5 + Math.random() * 3.5,
          size: isLeaf ? 3.2 + Math.random() * 2.5 : 11 + Math.random() * 9,
          alpha: isLeaf ? 0.45 + Math.random() * 0.3 : 0.18 + Math.random() * 0.15,
          phase: Math.random() * Math.PI * 2,
          hueType: isLeaf ? 'secondary' : 'rain',
        };
      }

      if (mode === 'reed_frost') {
        return {
          x: initial ? Math.random() * width : -15,
          y: Math.random() * height,
          vx: 1.1 + Math.random() * 1.9,
          vy: -0.15 + Math.random() * 0.55,
          size: 2.1 + Math.random() * 2.8,
          alpha: 0.28 + Math.random() * 0.38,
          phase: Math.random() * Math.PI * 2,
          hueType: Math.random() < 0.75 ? 'primary' : 'secondary',
        };
      }

      if (mode === 'storm_fire') {
        const isRain = Math.random() < 0.36;
        return {
          x: Math.random() * width,
          y: initial
            ? Math.random() * height
            : isRain
              ? -20
              : height + 15,
          vx: isRain ? -1.8 : -0.35 + Math.random() * 0.9,
          vy: isRain ? 6.5 + Math.random() * 3 : -(0.7 + Math.random() * 1.5),
          size: isRain ? 13 + Math.random() * 8 : 1.8 + Math.random() * 2.7,
          alpha: isRain ? 0.15 : 0.45 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          hueType: isRain ? 'rain' : Math.random() < 0.6 ? 'primary' : 'secondary',
        };
      }

      // Rising / floating gentle motes (embers_dawn, bronze_sparks, jade_motes, star_lanterns)
      return {
        x: Math.random() * width,
        y: initial ? Math.random() * height : height + 12,
        vx: -0.25 + Math.random() * 0.5,
        vy: -(0.22 + Math.random() * 0.65),
        size: 1.8 + Math.random() * 2.8,
        alpha: 0.24 + Math.random() * 0.44,
        phase: Math.random() * Math.PI * 2,
        hueType: Math.random() < 0.62 ? 'primary' : 'secondary',
      };
    };

    for (let i = 0; i < count; i++) {
      particles.push(spawnParticle(true));
    }

    const getColor = (p: Particle, twinkle: number): string => {
      const a = Math.max(0.04, Math.min(0.92, p.alpha * twinkle));
      switch (mode) {
        case 'embers_dawn':
          return p.hueType === 'primary'
            ? `rgba(214, 108, 28, ${a})`
            : `rgba(184, 134, 52, ${a})`;
        case 'bronze_sparks':
          return p.hueType === 'primary'
            ? `rgba(28, 130, 104, ${a})`
            : `rgba(209, 142, 42, ${a})`;
        case 'jade_motes':
          return p.hueType === 'primary'
            ? `rgba(52, 110, 135, ${a})`
            : `rgba(176, 122, 52, ${a})`;
        case 'rain_leaves':
          if (p.hueType === 'rain') return `rgba(82, 112, 96, ${a})`;
          return `rgba(186, 136, 38, ${a})`;
        case 'reed_frost':
          return p.hueType === 'primary'
            ? `rgba(255, 250, 245, ${a * 1.15})`
            : `rgba(184, 52, 42, ${a * 0.85})`;
        case 'storm_fire':
          if (p.hueType === 'rain') return `rgba(210, 195, 175, ${a})`;
          return p.hueType === 'primary'
            ? `rgba(242, 126, 38, ${a})`
            : `rgba(227, 68, 43, ${a})`;
        case 'star_lanterns':
          return p.hueType === 'primary'
            ? `rgba(240, 178, 74, ${a})`
            : `rgba(215, 228, 248, ${a * 0.9})`;
      }
    };

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.phase += 0.025;
        p.x += p.vx + Math.sin(p.phase) * 0.22;
        p.y += p.vy;

        const twinkle = 0.72 + 0.28 * Math.sin(p.phase * 1.4);
        ctx.fillStyle = getColor(p, twinkle);
        ctx.strokeStyle = ctx.fillStyle;

        if (p.hueType === 'rain') {
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + p.vx * 1.3, p.y + p.size);
          ctx.stroke();
        } else if (mode === 'rain_leaves' && p.hueType === 'secondary') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase * 0.7);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        const outOfBounds =
          p.y < -30 || p.y > height + 30 || p.x < -30 || p.x > width + 30;
        if (outOfBounds) {
          particles[i] = spawnParticle(false);
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="ambient-canvas" aria-hidden="true" />;
}
