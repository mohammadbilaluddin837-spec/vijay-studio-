import { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';

export interface PetalCanvasHandle {
  burst: (count?: number, originYRatio?: number) => void;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  swayPhase: number;
  swayAmp: number;
  alpha: number;
  color: string;
  kind: 'petal' | 'jasmine' | 'gold';
  life: number;
  maxLife: number;
}

const PETAL_COLORS = ['#e08b1b', '#f2a429', '#a62639', '#d4af6a', '#f7e2a4', '#fff7e8'];
const MAX_AMBIENT = 18;
const MAX_TOTAL = 42;

export const PetalCanvas = forwardRef<PetalCanvasHandle>(function PetalCanvas(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalsRef = useRef<Petal[]>([]);
  const rafRef = useRef<number | null>(null);
  const runningRef = useRef(true);
  const lastTimeRef = useRef(0);

  const createPetal = (width: number, height: number, burst = false, originYRatio = 0.45): Petal => {
    const r = Math.random();
    const kind: Petal['kind'] = r > 0.72 ? 'gold' : r > 0.56 ? 'jasmine' : 'petal';
    const color =
      kind === 'gold'
        ? Math.random() > 0.5
          ? '#d4af6a'
          : '#f8e5b0'
        : kind === 'jasmine'
          ? '#fff9ed'
          : PETAL_COLORS[Math.floor(Math.random() * 3)];

    if (burst) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const speed = 130 + Math.random() * 220;
      return {
        x: width * (0.25 + Math.random() * 0.5),
        y: height * originYRatio,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: kind === 'gold' ? 3.5 + Math.random() * 3.5 : 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 4.5,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 20 + Math.random() * 24,
        alpha: 0.92,
        color,
        kind,
        life: 0,
        maxLife: 2.6 + Math.random() * 1.6,
      };
    }

    return {
      x: Math.random() * width,
      y: -20 - Math.random() * height * 0.4,
      vx: (Math.random() - 0.5) * 16,
      vy: 18 + Math.random() * 24,
      size: kind === 'gold' ? 2.5 + Math.random() * 2.5 : 5 + Math.random() * 5.5,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 1.4,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 12 + Math.random() * 20,
      alpha: kind === 'gold' ? 0.55 + Math.random() * 0.25 : 0.48 + Math.random() * 0.3,
      color,
      kind,
      life: 0,
      maxLife: 999,
    };
  };

  useImperativeHandle(ref, () => ({
    burst(count = 24, originYRatio = 0.45) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      const available = Math.max(0, MAX_TOTAL - petalsRef.current.length);
      const toAdd = Math.min(count, available + 10);
      for (let i = 0; i < toAdd; i += 1) {
        petalsRef.current.push(createPetal(width, height, true, originYRatio));
      }
      if (petalsRef.current.length > MAX_TOTAL) {
        petalsRef.current = petalsRef.current.slice(-MAX_TOTAL);
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (petalsRef.current.length === 0) {
        for (let i = 0; i < MAX_AMBIENT; i += 1) {
          const p = createPetal(w, h, false);
          p.y = Math.random() * h;
          petalsRef.current.push(p);
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const onVisibility = () => {
      runningRef.current = !document.hidden;
      if (runningRef.current && rafRef.current === null) {
        lastTimeRef.current = performance.now();
        rafRef.current = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const loop = (now: number) => {
      if (!runningRef.current) {
        rafRef.current = null;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - (lastTimeRef.current || now)) / 1000));
      lastTimeRef.current = now;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.clearRect(0, 0, w, h);

      const kept: Petal[] = [];
      for (const p of petalsRef.current) {
        p.life += dt;
        if (p.maxLife < 100) {
          // Burst physics with gentle gravity
          p.vy += 170 * dt;
          p.vx *= 0.985;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.rotation += p.rotSpeed * dt;
          const fade = Math.max(0, 1 - p.life / p.maxLife);
          if (fade <= 0.02 || p.y > h + 40) continue;
          ctx.save();
          ctx.globalAlpha = p.alpha * fade;
        } else {
          p.swayPhase += dt * 1.1;
          p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * dt;
          p.y += p.vy * dt;
          p.rotation += p.rotSpeed * dt;
          if (p.y > h + 28) {
            p.y = -20;
            p.x = Math.random() * w;
          }
          if (p.x < -30) p.x = w + 20;
          if (p.x > w + 30) p.x = -20;
          ctx.save();
          ctx.globalAlpha = p.alpha;
        }

        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.kind === 'gold') {
          ctx.beginPath();
          ctx.rect(-p.size * 0.6, -p.size * 0.35, p.size * 1.2, p.size * 0.7);
          ctx.fill();
        } else if (p.kind === 'jasmine') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.38, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.75, -p.size * 0.4, p.size * 0.7, p.size * 0.6, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.6, -p.size * 0.75, -p.size * 0.4, 0, -p.size);
          ctx.fill();
        }

        ctx.restore();
        kept.push(p);
      }

      petalsRef.current = kept;
      rafRef.current = requestAnimationFrame(loop);
    };

    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
});
