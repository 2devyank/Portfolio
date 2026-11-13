import React, { useRef, useEffect } from 'react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export const KineticBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const techNodes = [
      { id: 'nodejs', label: 'Node.js', color: '#22c55e', radius: 18 },
      { id: 'next', label: 'Next.js', color: '#3b82f6', radius: 18 },
      { id: 'fabric', label: 'Fabric.js', color: '#8b5cf6', radius: 20 },
      { id: 'react', label: 'React 18', color: '#06b6d4', radius: 18 },
      { id: 'redis', label: 'Redis', color: '#ef4444', radius: 16 },
      { id: 'postgres', label: 'PostgreSQL', color: '#10b981', radius: 19 },
      { id: 'ts', label: 'TypeScript', color: '#3178c6', radius: 16 },
      { id: 'tailwind', label: 'Tailwind', color: '#38bdf8', radius: 16 },
    ];

    let nodes: Node[] = [];

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);

      // Organic spread across the screen
      const relativePositions = [
        { x: 0.12, y: 0.18 },
        { x: 0.88, y: 0.22 },
        { x: 0.08, y: 0.65 },
        { x: 0.92, y: 0.68 },
        { x: 0.48, y: 0.12 },
        { x: 0.52, y: 0.82 },
        { x: 0.25, y: 0.88 },
        { x: 0.78, y: 0.86 },
      ];

      nodes = techNodes.map((tech, i) => {
        const pos = relativePositions[i] || { x: Math.random(), y: Math.random() };
        const bx = width * pos.x;
        const by = height * pos.y;
        return {
          ...tech,
          x: bx,
          y: by,
          baseX: bx,
          baseY: by,
          vx: 0,
          vy: 0,
        };
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains('dark');

      // Update node physics
      nodes.forEach((node, i) => {
        const driftX = Math.sin(time + i * 1.4) * 8;
        const driftY = Math.cos(time + i * 1.2) * 8;

        const targetX = node.baseX + driftX;
        const targetY = node.baseY + driftY;
        const fx = (targetX - node.x) * 0.035;
        const fy = (targetY - node.y) * 0.035;

        node.vx = (node.vx + fx) * 0.92;
        node.vy = (node.vy + fy) * 0.92;

        // Global Cursor Repulsion
        if (mouseRef.current.x !== null && mouseRef.current.y !== null) {
          const dx = node.x - mouseRef.current.x;
          const dy = node.y - mouseRef.current.y;
          const dist = Math.hypot(dx, dy);
          const repelRadius = 180;

          if (dist < repelRadius && dist > 0) {
            const force = (1 - dist / repelRadius) * 4.5;
            node.vx += (dx / dist) * force;
            node.vy += (dy / dist) * force;
          }
        }

        node.x += node.vx;
        node.y += node.vy;
      });

      // Draw Constellation Lines
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = Math.max(width, height) * 0.38;

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.16);
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = isDark
              ? `rgba(147, 197, 253, ${alpha})`
              : `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Animated light packet along connectors
            const pulsePos = (Math.sin(time * 1.5 + i + j) + 1) / 2;
            const px = n1.x + dx * pulsePos;
            const py = n1.y + dy * pulsePos;
            ctx.beginPath();
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = isDark ? '#60a5fa' : '#6366f1';
            ctx.fill();
          }
        }
      }

      // Draw Nodes
      nodes.forEach((node) => {
        ctx.save();

        if (isDark) {
          ctx.shadowColor = node.color;
          ctx.shadowBlur = 10;
        } else {
          ctx.shadowColor = 'rgba(0, 0, 0, 0.08)';
          ctx.shadowBlur = 6;
        }

        // Outer Ring
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? '#090a0f' : '#ffffff';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = node.color;
        ctx.stroke();

        // Glowing center dot
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        ctx.restore();

        // Node Label
        ctx.save();
        ctx.font = '600 10px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isDark ? '#a1a1aa' : '#52525b';
        ctx.fillText(node.label, node.x, node.y + node.radius + 12);
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70 dark:opacity-60 transition-opacity duration-500"
    />
  );
};

