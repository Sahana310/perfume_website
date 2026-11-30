import React, { useEffect, useRef } from 'react';
import { WORLDS } from '../types';

interface AtmosphereParticlesProps {
  scrollProgress: number;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rotation: number;
  vRot: number;
  type: 'sand' | 'forest' | 'petals' | 'ocean' | 'volcano';
}

export const AtmosphereParticles: React.FC<AtmosphereParticlesProps> = ({ scrollProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Subtle, elegant particle count
    const particles: Particle[] = [];
    const count = 42;

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: 0.3 + Math.random() * 0.7,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: 1.0 + Math.random() * 2.2,
        alpha: 0.2 + Math.random() * 0.5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02,
        type: 'sand',
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let animationId: number;
    let lastTime = performance.now();

    const render = (time: number) => {
      animationId = requestAnimationFrame(render);
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;

      ctx.clearRect(0, 0, width, height);

      const prog = scrollRef.current;

      // In Christmas Offer Scene (prog >= 0.88), render subtle holiday snow
      if (prog >= 0.88) {
        particles.forEach((p, idx) => {
          p.vx = Math.sin(time * 0.001 + idx) * 8 * p.z;
          p.vy = (18 + (idx % 12)) * p.z; // gentle snowfall
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.y > height + 20) p.y = -20;
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.fillStyle = idx % 4 === 0 ? 'rgba(189, 161, 106, 0.5)' : 'rgba(248, 246, 238, 0.65)';
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.6 * p.z, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
        return;
      }

      // Determine active world index strictly:
      let activeWorldIdx = 0;
      if (prog < 0.16) activeWorldIdx = 0; // Desert
      else if (prog < 0.32) activeWorldIdx = 1; // Forest
      else if (prog < 0.48) activeWorldIdx = 2; // Rose
      else if (prog < 0.64) activeWorldIdx = 3; // Ocean
      else if (prog < 0.78) activeWorldIdx = 4; // Volcano
      else activeWorldIdx = -1; // Collection

      const activeWorld = activeWorldIdx >= 0 ? WORLDS[activeWorldIdx] : null;

      particles.forEach((p, idx) => {
        if (!activeWorld) {
          // Collection ambient
          p.vx = Math.sin(time * 0.001 + idx) * 5 * p.z;
          p.vy = -8 * p.z;
        } else {
          switch (activeWorld.particles.type) {
            case 'sand':
              p.type = 'sand';
              p.vx = (80 + Math.sin(time * 0.002 + idx) * 20) * p.z;
              p.vy = (6 + Math.cos(time * 0.001 + idx) * 8) * p.z;
              break;
            case 'forest':
              p.type = idx % 6 === 0 ? 'forest' : 'sand';
              p.vx = Math.sin(time * 0.001 + idx) * 12 * p.z;
              p.vy = (14 + Math.sin(time * 0.002 + idx) * 8) * p.z;
              break;
            case 'petals':
              p.type = idx % 3 === 0 ? 'petals' : 'sand';
              p.vx = (Math.sin(time * 0.002 + idx) * 28 - 14) * p.z;
              p.vy = (25 + Math.cos(time * 0.001 + idx) * 12) * p.z;
              break;
            case 'ocean':
              // Strictly oceanic droplets and sea mist! Zero petals!
              p.type = 'ocean';
              p.vx = (Math.cos(time * 0.002 + idx) * 18 + 8) * p.z;
              p.vy = (Math.sin(time * 0.002 + idx) * 20 - 10) * p.z;
              break;
            case 'volcano':
              p.type = 'volcano';
              p.vx = Math.sin(time * 0.0025 + idx) * 18 * p.z;
              p.vy = -(40 + (idx % 15)) * p.z;
              break;
          }
        }

        // Integrate
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rotation += p.vRot;

        // Wrap around viewport
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
        if (p.y < -30) p.y = height + 30;
        if (p.y > height + 30) p.y = -30;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        const rAlpha = p.alpha * (0.35 + 0.65 * p.z);

        if (p.type === 'petals' && activeWorldIdx === 2) {
          // Velvet rose petal (only in world 2 - Rose)
          const pw = (12 + p.size * 3.5) * p.z;
          const ph = (18 + p.size * 4.5) * p.z;
          ctx.globalAlpha = Math.min(0.75, rAlpha);
          const petalGrad = ctx.createRadialGradient(0, 0, pw * 0.1, 0, 0, ph * 0.8);
          petalGrad.addColorStop(0, '#f43f5e');
          petalGrad.addColorStop(0.5, '#be123c');
          petalGrad.addColorStop(1, '#881337');
          ctx.fillStyle = petalGrad;
          ctx.beginPath();
          ctx.moveTo(0, -ph / 2);
          ctx.bezierCurveTo(pw / 2, -ph / 4, pw / 2, ph / 4, 0, ph / 2);
          ctx.bezierCurveTo(-pw / 2, ph / 4, -pw / 2, -ph / 4, 0, -ph / 2);
          ctx.fill();
        } else if (p.type === 'forest' && idx % 6 === 0 && activeWorldIdx === 1) {
          // Pure vector botanical leaf (only in world 1 - Forest)
          const lw = (9 + p.size * 3) * p.z;
          const lh = (15 + p.size * 4) * p.z;
          ctx.globalAlpha = Math.min(0.65, rAlpha);
          const leafGrad = ctx.createLinearGradient(0, -lh / 2, 0, lh / 2);
          leafGrad.addColorStop(0, '#4ade80');
          leafGrad.addColorStop(1, '#166534');
          ctx.fillStyle = leafGrad;
          ctx.beginPath();
          ctx.moveTo(0, -lh / 2);
          ctx.bezierCurveTo(lw / 2, -lh / 4, lw / 2, lh / 4, 0, lh / 2);
          ctx.bezierCurveTo(-lw / 2, lh / 4, -lw / 2, -lh / 4, 0, -lh / 2);
          ctx.fill();
        } else if (p.type === 'volcano') {
          // Subtle warm glowing ember
          const r = (p.size * 1.1) * p.z;
          ctx.globalAlpha = rAlpha * 0.85;
          const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 2.5);
          glow.addColorStop(0, '#ffedd5');
          glow.addColorStop(0.4, '#ea580c');
          glow.addColorStop(1, 'transparent');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'ocean') {
          // Delicate translucent water droplet
          const r = (p.size * 0.75) * p.z;
          ctx.globalAlpha = rAlpha * 0.6;
          ctx.fillStyle = '#bae6fd';
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Microscopic airborne sand grain
          const r = (p.size * 0.65) * p.z;
          ctx.globalAlpha = rAlpha * 0.65;
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 12,
      }}
    />
  );
};
