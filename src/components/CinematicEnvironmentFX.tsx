import React, { useEffect, useRef } from 'react';

interface CinematicEnvironmentFXProps {
  worldIndex: number; // 0: Desert, 1: Forest, 2: Rose, 3: Ocean, 4: Volcano
  intensity: number; // 0 to 1 based on transition/active state
}

export const CinematicEnvironmentFX: React.FC<CinematicEnvironmentFXProps> = ({
  worldIndex,
  intensity,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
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

    // Desert Sand Streamlines & Dune Drift
    const sandStreams = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: height * 0.45 + Math.random() * height * 0.55,
      len: 40 + Math.random() * 120,
      speed: 120 + Math.random() * 240,
      thickness: 0.8 + Math.random() * 1.8,
      alpha: 0.15 + Math.random() * 0.35,
    }));

    // Volumetric Smoke for Volcano
    const smokePuffs = Array.from({ length: 22 }, () => ({
      x: width * 0.2 + Math.random() * width * 0.6,
      y: height * 0.9 + Math.random() * height * 0.2,
      radius: 40 + Math.random() * 90,
      vx: (Math.random() - 0.5) * 15,
      vy: -25 - Math.random() * 45,
      vRadius: 8 + Math.random() * 14,
      alpha: 0.15 + Math.random() * 0.25,
      gray: 15 + Math.random() * 30,
    }));

    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      animId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);
      if (intensity <= 0.01) return;

      ctx.save();
      ctx.globalAlpha = intensity;

      if (worldIndex === 0) {
        // --- 01: GOLDEN DESERT ---
        // 1. Natural sunlight bloom & pulsating sun rays over the horizon
        const sunX = width * 0.58;
        const sunY = height * 0.28;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, width * 0.55);
        const sunPulse = 0.85 + Math.sin(t * 1.2) * 0.15;
        sunGlow.addColorStop(0, `rgba(255, 245, 210, ${0.45 * sunPulse})`);
        sunGlow.addColorStop(0.25, `rgba(245, 175, 60, ${0.25 * sunPulse})`);
        sunGlow.addColorStop(0.7, 'rgba(212, 140, 30, 0.05)');
        sunGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(0, 0, width, height);

        // 2. Subtle Heat Distortion Bands across the horizon
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 4; i++) {
          const bandY = height * 0.32 + i * 18 + Math.sin(t * 2 + i) * 6;
          const bandGrad = ctx.createLinearGradient(0, bandY - 12, 0, bandY + 12);
          bandGrad.addColorStop(0, 'transparent');
          bandGrad.addColorStop(0.5, 'rgba(255, 220, 150, 0.12)');
          bandGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = bandGrad;
          ctx.fillRect(0, bandY - 12, width, 24);
        }
        ctx.restore();

        // 3. Fine sand naturally blowing across dune surfaces & drifting over crests
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 215, 130, 0.4)';
        for (const s of sandStreams) {
          s.x += s.speed * dt;
          s.y += Math.sin(s.x * 0.005 + t) * 8 * dt;
          if (s.x - s.len > width) {
            s.x = -s.len;
            s.y = height * 0.42 + Math.random() * height * 0.58;
          }
          ctx.lineWidth = s.thickness;
          ctx.strokeStyle = `rgba(250, 205, 120, ${s.alpha * (0.8 + Math.sin(t * 3 + s.x) * 0.2)})`;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + s.len, s.y + (s.y > height * 0.7 ? 4 : -2));
          ctx.stroke();
        }
        ctx.restore();
      } else if (worldIndex === 1) {
        // --- 02: DEEP EMERALD RAINFOREST ---
        // 1. Volumetric God Rays (Sunlight shifting through swaying canopy)
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 5; i++) {
          const rayAngle = -0.35 + Math.sin(t * 0.4 + i * 1.1) * 0.08;
          const rayOriginX = width * (0.2 + i * 0.16) + Math.cos(t * 0.3 + i) * 35;
          const rayWidth = 70 + Math.sin(t * 0.7 + i) * 30;

          const rayGrad = ctx.createLinearGradient(rayOriginX, 0, rayOriginX + Math.tan(rayAngle) * height, height);
          const rayPulse = 0.25 + Math.sin(t * 0.9 + i * 1.4) * 0.15;
          rayGrad.addColorStop(0, `rgba(220, 255, 190, ${rayPulse * 0.8})`);
          rayGrad.addColorStop(0.4, `rgba(140, 235, 140, ${rayPulse * 0.45})`);
          rayGrad.addColorStop(1, 'transparent');

          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          ctx.moveTo(rayOriginX - rayWidth * 0.5, 0);
          ctx.lineTo(rayOriginX + rayWidth * 0.5, 0);
          ctx.lineTo(rayOriginX + Math.tan(rayAngle) * height + rayWidth * 1.5, height);
          ctx.lineTo(rayOriginX + Math.tan(rayAngle) * height - rayWidth * 1.5, height);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // 2. Dappled forest shadow sway
        ctx.save();
        const foliageSway = Math.sin(t * 0.8) * 12;
        const foliageGlow = ctx.createRadialGradient(
          width * 0.5 + foliageSway,
          height * 0.4,
          20,
          width * 0.5,
          height * 0.4,
          width * 0.6
        );
        foliageGlow.addColorStop(0, 'rgba(40, 180, 100, 0.15)');
        foliageGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = foliageGlow;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      } else if (worldIndex === 2) {
        // --- 03: CRIMSON BOTANICAL ROSE ---
        // 1. Shimmering silky light caustics across velvet petals
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        for (let i = 0; i < 4; i++) {
          const cx = width * (0.3 + i * 0.18) + Math.sin(t * 0.6 + i) * 40;
          const cy = height * (0.3 + i * 0.15) + Math.cos(t * 0.5 + i) * 30;
          const r = 180 + Math.sin(t * 0.8 + i) * 40;

          const petalLight = ctx.createRadialGradient(cx, cy, 20, cx, cy, r);
          petalLight.addColorStop(0, 'rgba(255, 80, 120, 0.22)');
          petalLight.addColorStop(0.5, 'rgba(200, 30, 80, 0.1)');
          petalLight.addColorStop(1, 'transparent');

          ctx.fillStyle = petalLight;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // 2. Atmospheric velvet mist pulse
        const roseMist = ctx.createLinearGradient(0, height * 0.5, 0, height);
        roseMist.addColorStop(0, 'transparent');
        roseMist.addColorStop(1, `rgba(120, 10, 40, ${0.35 + Math.sin(t * 1.2) * 0.1})`);
        ctx.fillStyle = roseMist;
        ctx.fillRect(0, 0, width, height);
      } else if (worldIndex === 3) {
        // --- 04: MEDITERRANEAN OCEAN ---
        // 1. Flowing ocean surface caustics (sunlight refractions dancing in azure water)
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const numWaves = 7;
        for (let i = 0; i < numWaves; i++) {
          const waveY = height * (0.48 + (i / numWaves) * 0.48);
          const waveAmp = 6 + i * 2.5;
          const waveFreq = 0.008 - i * 0.0006;
          const waveSpeed = t * (1.2 + i * 0.3);

          ctx.strokeStyle = `rgba(180, 240, 255, ${0.18 + (i / numWaves) * 0.14})`;
          ctx.lineWidth = 2 + (i / numWaves) * 3;
          ctx.beginPath();
          for (let x = 0; x <= width; x += 16) {
            const y = waveY + Math.sin(x * waveFreq + waveSpeed) * waveAmp + Math.cos(x * 0.02 - waveSpeed * 0.8) * 3;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();

        // 2. Rolling sea spray & mist plumes along the crests
        ctx.save();
        const mistGrad = ctx.createLinearGradient(0, height * 0.4, 0, height * 0.85);
        mistGrad.addColorStop(0, 'transparent');
        mistGrad.addColorStop(0.5, `rgba(210, 245, 255, ${0.12 + Math.sin(t * 1.5) * 0.06})`);
        mistGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = mistGrad;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      } else if (worldIndex === 4) {
        // --- 05: VOLCANIC OBSIDIAN ---
        // 1. Volumetric rising dark smoke clouds
        ctx.save();
        for (const s of smokePuffs) {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.radius += s.vRadius * dt;
          s.alpha -= 0.03 * dt;

          if (s.y < -s.radius || s.alpha <= 0) {
            s.x = width * 0.2 + Math.random() * width * 0.6;
            s.y = height + 40;
            s.radius = 35 + Math.random() * 60;
            s.alpha = 0.2 + Math.random() * 0.25;
          }

          const smokeGrad = ctx.createRadialGradient(s.x, s.y, s.radius * 0.1, s.x, s.y, s.radius);
          smokeGrad.addColorStop(0, `rgba(${s.gray + 25}, ${s.gray + 10}, ${s.gray}, ${s.alpha * 1.2})`);
          smokeGrad.addColorStop(0.7, `rgba(${s.gray}, ${s.gray}, ${s.gray}, ${s.alpha * 0.4})`);
          smokeGrad.addColorStop(1, 'transparent');
          ctx.fillStyle = smokeGrad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // 2. Molten lava fissure pulse (incandescent breathing glow)
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const fissurePulse = 0.7 + Math.sin(t * 2.2) * 0.3;
        const lavaGlow = ctx.createRadialGradient(
          width * 0.5,
          height * 0.88,
          30,
          width * 0.5,
          height * 0.88,
          width * 0.6
        );
        lavaGlow.addColorStop(0, `rgba(255, 110, 20, ${0.45 * fissurePulse})`);
        lavaGlow.addColorStop(0.4, `rgba(220, 50, 10, ${0.25 * fissurePulse})`);
        lavaGlow.addColorStop(0.8, `rgba(160, 20, 0, ${0.08 * fissurePulse})`);
        lavaGlow.addColorStop(1, 'transparent');
        ctx.fillStyle = lavaGlow;
        ctx.fillRect(0, 0, width, height);
        ctx.restore();
      }

      ctx.restore();
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [worldIndex, intensity]);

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
        zIndex: 2,
      }}
    />
  );
};
