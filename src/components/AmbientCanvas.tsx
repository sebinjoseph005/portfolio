import { useEffect, useRef } from 'react';
import { useTheme } from '../context/themeConfig';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
}

export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: width * 0.5, y: height * 0.35, active: false };
    let scrollY = window.scrollY;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isMobile = width < 768;
    const nodeCount = isMobile ? 22 : Math.min(54, Math.max(28, Math.floor((width * height) / 26000)));
    const nodes: Node[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      radius: Math.random() * 1.4 + 0.8,
      phase: Math.random() * Math.PI * 2,
    }));

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let time = 0;
    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      const { accentRgb } = themeRef.current;

      // Dynamic pointer aura
      const glowGradient = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        Math.max(width, height) * 0.44
      );
      glowGradient.addColorStop(0, `rgba(${accentRgb}, 0.075)`);
      glowGradient.addColorStop(0.45, 'rgba(91, 141, 239, 0.035)');
      glowGradient.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = glowGradient;
      ctx.fillRect(0, 0, width, height);

      // 3D Topological Horizon Ribbon (subtle kinetic wave lines across bottom viewport)
      const cols = isMobile ? 18 : 30;
      const rows = isMobile ? 7 : 10;
      const horizonY = height * 0.62;
      const fov = 360;

      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        const z = 120 + r * 58;
        const depthAlpha = Math.max(0.02, 0.14 - r * 0.012);
        for (let c = 0; c <= cols; c++) {
          const xNorm = c / cols - 0.5;
          const worldX = xNorm * width * 1.65;
          const wave =
            Math.sin(xNorm * 6 + time * 1.3 + r * 0.55) * 18 +
            Math.cos(xNorm * 4 - time * 0.9 + scrollY * 0.004) * 14;
          const worldY = 95 + wave;
          const scale = fov / (fov + z);
          const px = width * 0.5 + worldX * scale;
          const py = horizonY + worldY * scale;

          if (c === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(${accentRgb}, ${depthAlpha})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Reactive constellation nodes
      const scrollOffset = (scrollY * 0.06) % height;
      const linkDist = isMobile ? 105 : 135;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0) n.x = width;
        if (n.x > width) n.x = 0;
        if (n.y < 0) n.y = height;
        if (n.y > height) n.y = 0;

        if (pointer.active && !isMobile) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 180 && dist > 1) {
            const force = (180 - dist) / 180;
            n.x += (dx / dist) * force * 0.4;
            n.y += (dy / dist) * force * 0.4;
          }
        }

        const drawY = (n.y - scrollOffset + height) % height;
        const pulse = 0.45 + 0.35 * Math.sin(time * 2 + n.phase);

        ctx.beginPath();
        ctx.arc(n.x, drawY, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 243, 238, ${pulse * 0.42})`;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const mDrawY = (m.y - scrollOffset + height) % height;
          const dx = n.x - m.x;
          const dy = drawY - mDrawY;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.13;
            ctx.beginPath();
            ctx.moveTo(n.x, drawY);
            ctx.lineTo(m.x, mDrawY);
            ctx.strokeStyle =
              pointer.active && Math.hypot(pointer.x - n.x, pointer.y - drawY) < 160
                ? `rgba(${accentRgb}, ${alpha * 2.1})`
                : `rgba(148, 163, 184, ${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
    />
  );
}
