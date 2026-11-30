import React, { useEffect, useRef } from 'react';

interface CollectionShowcaseProps {
  scrollProgress: number; // 0 to 1
}

interface BottleConfig {
  id: string;
  name: string;
  image: string;
  finalX: number; // percentage offset from center (-32% to +32%)
  startX: number;
  startY: number;
  trailColor: string;
  type: 'sand' | 'leaf' | 'petal' | 'water' | 'smoke';
}

const BOTTLES: BottleConfig[] = [
  {
    id: 'amber',
    name: 'Amber',
    image: '/assets/bottle_amber.png',
    finalX: -32,
    startX: -70,
    startY: -60,
    trailColor: '#f59e0b',
    type: 'sand',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    image: '/assets/bottle_emerald.png',
    finalX: -16,
    startX: -35,
    startY: 65,
    trailColor: '#10b981',
    type: 'leaf',
  },
  {
    id: 'ruby',
    name: 'Crimson',
    image: '/assets/bottle_ruby.png',
    finalX: 0,
    startX: 0,
    startY: -75,
    trailColor: '#e11d48',
    type: 'petal',
  },
  {
    id: 'sapphire',
    name: 'Sapphire',
    image: '/assets/bottle_sapphire.png',
    finalX: 16,
    startX: 35,
    startY: 65,
    trailColor: '#0ea5e9',
    type: 'water',
  },
  {
    id: 'volcano',
    name: 'Obsidian',
    image: '/assets/bottle_volcano.png',
    finalX: 32,
    startX: 70,
    startY: -60,
    trailColor: '#ea580c',
    type: 'smoke',
  },
];

export const CollectionShowcase: React.FC<CollectionShowcaseProps> = ({ scrollProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Active window: 0.77 to 0.90
  const isVisible = scrollProgress >= 0.77 && scrollProgress < 0.90;

  // Master timeline calculations
  // Overall opacity (fade in 0.77 - 0.79, fade out 0.88 - 0.90)
  const fadeIn = Math.min(1, Math.max(0, (scrollProgress - 0.77) / 0.02));
  const fadeOut = scrollProgress >= 0.88 ? Math.min(1, (scrollProgress - 0.88) / 0.02) : 0;
  const masterOpacity = fadeIn * (1 - fadeOut);

  // Stage 1 (0.78 - 0.81): Smoke clears, camera pulls back, illuminated circular platform appears
  const stage1 = Math.min(1, Math.max(0, (scrollProgress - 0.775) / 0.03));

  // Stage 2 (0.80 - 0.84): Coordinated entrance of all 5 bottles with environmental trails
  const stage2 = Math.min(1, Math.max(0, (scrollProgress - 0.80) / 0.035));

  // Stage 3 (0.83 - 0.86): Trails disperse, bottles settle with contact shadows & reflections
  const stage3 = Math.min(1, Math.max(0, (scrollProgress - 0.83) / 0.03));

  // Stage 4 (0.855 - 0.89): Studio spotlights sweep across glass surfaces; headline reveals
  const stage4 = Math.min(1, Math.max(0, (scrollProgress - 0.855) / 0.03));

  // Smooth easing functions
  const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
  const easeInOutQuad = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

  const entranceT = easeOutCubic(stage2);
  const settleT = easeInOutQuad(stage3);
  const revealT = easeOutCubic(stage4);

  // Canvas particle trail simulation for Stage 2 & Stage 3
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

    // Trail particles
    const trailParticles = Array.from({ length: 60 }, (_, i) => ({
      bottleIdx: i % 5,
      offsetProgress: Math.random(),
      lateralOffset: (Math.random() - 0.5) * 35,
      size: 2 + Math.random() * 4,
      life: Math.random(),
      vLife: 0.8 + Math.random() * 1.2,
    }));

    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      animId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Trails only active during entrance (stage2 > 0 and stage3 < 1)
      const trailStrength = stage2 * (1 - stage3 * 0.95);
      if (trailStrength <= 0.01) return;

      const centerX = width * 0.5;
      const centerY = height * 0.48;

      ctx.save();
      ctx.globalAlpha = trailStrength * masterOpacity;

      for (const p of trailParticles) {
        p.life -= dt * p.vLife;
        if (p.life <= 0) {
          p.life = 1;
          p.offsetProgress = Math.random();
        }

        const b = BOTTLES[p.bottleIdx];
        const targetX = centerX + (b.finalX / 100) * width * 0.8;
        const originX = centerX + (b.startX / 100) * width;
        const targetY = centerY;
        const originY = centerY + (b.startY / 100) * height;

        const trailProg = Math.max(0, entranceT - p.offsetProgress * 0.35);
        const px = originX + (targetX - originX) * trailProg + p.lateralOffset;
        const py = originY + (targetY - originY) * trailProg + (b.startY > 0 ? -1 : 1) * p.offsetProgress * 20;

        ctx.save();
        ctx.translate(px, py);

        if (b.type === 'sand') {
          ctx.fillStyle = `rgba(245, 158, 11, ${p.life * 0.8})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'leaf') {
          ctx.fillStyle = `rgba(16, 185, 129, ${p.life * 0.75})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.2, p.size * 0.6, p.lateralOffset, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'petal') {
          ctx.fillStyle = `rgba(225, 29, 72, ${p.life * 0.85})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.7, p.lateralOffset * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'water') {
          ctx.fillStyle = `rgba(56, 189, 248, ${p.life * 0.75})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'smoke') {
          if (p.lateralOffset > 0) {
            ctx.fillStyle = `rgba(249, 115, 22, ${p.life * 0.9})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(40, 40, 45, ${p.life * 0.5})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.restore();
      }

      ctx.restore();
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [stage2, stage3, entranceT, masterOpacity]);

  if (!isVisible || masterOpacity <= 0.001) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 20,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: masterOpacity,
        transform: `scale(${0.96 + stage1 * 0.04 + revealT * 0.02})`,
        transition: 'opacity 0.2s ease-out',
        willChange: 'opacity, transform',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic VFX Canvas for Environmental Trails */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 5,
        }}
      />

      {/* STAGE 4: Headline "The Collection" positioned elegantly at top */}
      <div
        style={{
          position: 'absolute',
          top: 'clamp(55px, 9vh, 90px)',
          left: '50%',
          transform: `translateX(-50%) translateY(${(1 - revealT) * -20}px)`,
          textAlign: 'center',
          color: '#F8F6EE',
          opacity: revealT,
          transition: 'transform 0.4s ease-out, opacity 0.4s ease-out',
          zIndex: 15,
          width: '90%',
          maxWidth: '800px',
        }}
      >
        <h2
          style={{
            margin: '0 0 8px 0',
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(28px, 3.4vw, 44px)',
            fontWeight: 300,
            letterSpacing: '0.08em',
            textShadow: '0 4px 24px rgba(0, 0, 0, 0.95)',
            lineHeight: 1.15,
          }}
        >
          The Collection
        </h2>
        <p
          style={{
            margin: 0,
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 'clamp(11px, 1.1vw, 13px)',
            fontWeight: 300,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(248, 246, 238, 0.85)',
            textShadow: '0 2px 14px rgba(0, 0, 0, 0.9)',
          }}
        >
          Five distinctive expressions. One extraordinary experience.
        </p>
      </div>

      {/* STAGE 1: Illuminated Circular Pedestal Platform */}
      <div
        style={{
          position: 'absolute',
          top: '59%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${0.85 + stage1 * 0.15})`,
          width: 'min(94vw, 1140px)',
          height: '220px',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(212, 175, 55, 0.22) 0%, rgba(25, 27, 35, 0.85) 45%, rgba(8, 8, 12, 0.98) 75%)',
          border: '1px solid rgba(212, 175, 55, 0.35)',
          boxShadow:
            '0 0 60px rgba(212, 175, 55, 0.18), inset 0 2px 14px rgba(255, 255, 255, 0.2), 0 35px 80px rgba(0, 0, 0, 0.9)',
          opacity: stage1,
          transition: 'opacity 0.4s ease-out',
          zIndex: 2,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '-1px',
            borderRadius: '50%',
            borderTop: '2px solid rgba(255, 235, 170, 0.45)',
            filter: 'blur(1px)',
          }}
        />
      </div>

      {/* STAGE 4: Studio Spotlight sweeping across the stage */}
      {stage4 > 0.05 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: `${15 + revealT * 70}%`,
            width: '320px',
            height: '100%',
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(255, 245, 220, 0.18) 0%, rgba(212, 175, 55, 0.08) 50%, transparent 75%)',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
            zIndex: 14,
            filter: 'blur(20px)',
          }}
        />
      )}

      {/* STAGE 2 & 3: 5 Bottles in Coordinated Entrance & Settling */}
      <div
        style={{
          position: 'absolute',
          top: '49%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(94vw, 1140px)',
          height: 'clamp(230px, 33vh, 370px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {BOTTLES.map((bottle) => {
          const curXPercent = bottle.startX + (bottle.finalX - bottle.startX) * entranceT;
          const curYPercent = bottle.startY + (0 - bottle.startY) * entranceT;
          const settleY = (1 - settleT) * 12;

          return (
            <div
              key={bottle.id}
              style={{
                position: 'absolute',
                left: `calc(50% + ${curXPercent}%)`,
                top: `calc(50% + ${curYPercent + settleY}%)`,
                transform: `translate(-50%, -50%) scale(${0.88 + settleT * 0.12})`,
                height: '100%',
                aspectRatio: '896 / 1200',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                willChange: 'transform, left, top',
                zIndex: bottle.id === 'ruby' ? 12 : 11,
              }}
            >
              {/* STAGE 3: Contact Floor Shadow beneath the bottle */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-6px',
                  width: '75%',
                  height: '14px',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(ellipse at 50% 50%, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.4) 60%, transparent 100%)',
                  opacity: settleT,
                  transform: `scale(${0.7 + settleT * 0.3})`,
                  filter: 'blur(3px)',
                  zIndex: -1,
                }}
              />

              {/* Realistic Mirror Reflection on Polished Floor */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-78%',
                  width: '100%',
                  height: '80%',
                  transform: 'scaleY(-1)',
                  opacity: settleT * 0.28,
                  maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 85%)',
                  WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 85%)',
                  filter: 'blur(2px)',
                  pointerEvents: 'none',
                  zIndex: -2,
                }}
              >
                <img
                  src={bottle.image}
                  alt=""
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                  }}
                />
              </div>

              {/* Bottle Flacon */}
              <img
                src={bottle.image}
                alt={bottle.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: `drop-shadow(0 20px 32px rgba(0, 0, 0, 0.75)) drop-shadow(0 0 28px ${bottle.trailColor}33)`,
                  userSelect: 'none',
                  display: 'block',
                }}
                draggable={false}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
