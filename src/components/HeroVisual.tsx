import {useEffect, useRef} from 'react';
import {ASSETS} from '../data/company';

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function HeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{x: number; y: number; active: boolean}>({x: 0, y: 0, active: false});

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let nodes: NodePoint[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 14 : 26;
      nodes = Array.from({length: count}, (_, i) => ({
        x: ((i * 97) % Math.max(1, width)),
        y: ((i * 53) % Math.max(1, height)),
        vx: (Math.sin(i * 1.7) * 0.18),
        vy: (Math.cos(i * 2.3) * 0.18),
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.28;
            ctx.strokeStyle = `rgba(255, 142, 1, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointerRef.current.active) {
          const pdx = a.x - pointerRef.current.x;
          const pdy = a.y - pointerRef.current.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 180) {
            const alpha = (1 - pdist / 180) * 0.48;
            ctx.strokeStyle = `rgba(255, 195, 112, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointerRef.current.x, pointerRef.current.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(255, 224, 178, 0.72)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="relative w-full h-full min-h-[360px] lg:min-h-[500px] overflow-hidden bg-[#080131]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {x: e.clientX - rect.left, y: e.clientY - rect.top, active: true};
      }}
      onMouseLeave={() => {
        pointerRef.current.active = false;
      }}
    >
      <img
        src={ASSETS.heroArchitecture}
        alt="Abstract architectural visualization of connected software intelligence and modular systems"
        width={1280}
        height={720}
        loading="eager"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#080131]/75 via-[#080131]/15 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8 text-white">
        <div className="border-t border-white/15 pt-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono tabular-nums text-white/75">
          <span>Custom Software · AI &amp; Agentic Systems</span>
          <span>India · Singapore · Canada</span>
        </div>
      </div>
    </div>
  );
}
