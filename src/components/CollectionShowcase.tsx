import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface CollectionShowcaseProps {
  scrollProgress: number; // 0 to 1
  onExploreAgain: () => void;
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
    startX: -72,
    startY: -55,
    trailColor: '#f59e0b',
    type: 'sand',
  },
  {
    id: 'emerald',
    name: 'Emerald',
    image: '/assets/bottle_emerald.png',
    finalX: -16,
    startX: -36,
    startY: 62,
    trailColor: '#10b981',
    type: 'leaf',
  },
  {
    id: 'ruby',
    name: 'Crimson',
    image: '/assets/bottle_ruby.png',
    finalX: 0,
    startX: 0,
    startY: -72,
    trailColor: '#e11d48',
    type: 'petal',
  },
  {
    id: 'sapphire',
    name: 'Sapphire',
    image: '/assets/bottle_sapphire.png',
    finalX: 16,
    startX: 36,
    startY: 62,
    trailColor: '#0ea5e9',
    type: 'water',
  },
  {
    id: 'volcano',
    name: 'Obsidian',
    image: '/assets/bottle_volcano.png',
    finalX: 32,
    startX: 72,
    startY: -55,
    trailColor: '#ea580c',
    type: 'smoke',
  },
];

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOutQuad = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const CollectionShowcase: React.FC<CollectionShowcaseProps> = ({
  scrollProgress,
  onExploreAgain,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Final scene active window: 0.76 through 1.00 (never fades out at end)
  const isVisible = scrollProgress >= 0.76;
  const masterOpacity = clamp01((scrollProgress - 0.76) / 0.03);

  // Stage 1 (0.76 - 0.81): Studio atmosphere & illuminated reflective pedestal appear
  const stage1 = clamp01((scrollProgress - 0.76) / 0.045);

  // Stage 2 (0.79 - 0.86): Coordinated entrance of all 5 bottles with environmental trails
  const stage2 = clamp01((scrollProgress - 0.79) / 0.07);

  // Stage 3 (0.84 - 0.90): Trails disperse, bottles settle onto pedestal with shadows & reflections
  const stage3 = clamp01((scrollProgress - 0.84) / 0.06);

  // Stage 4 (0.88 - 0.94): Studio spotlights sweep; masked headline, description & Explore Again CTA reveal
  const stage4 = clamp01((scrollProgress - 0.88) / 0.06);

  const entranceT = easeOutCubic(stage2);
  const settleT = easeInOutQuad(stage3);
  const revealT = easeOutCubic(stage4);

  // Staggered typography reveal linked continuously to Stage 4 progress
  const headlineProg = easeOutCubic(clamp01(stage4 / 0.75));
  const descProg = easeOutCubic(clamp01((stage4 - 0.25) / 0.75));
  const buttonProg = easeOutCubic(clamp01((stage4 - 0.45) / 0.55));

  // Canvas simulation for the 5 coordinated environmental trails (sand, foliage, petals, water ribbons, smoke/embers)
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

    const trailParticles = Array.from({ length: 85 }, (_, i) => ({
      bottleIdx: i % 5,
      offsetProgress: Math.random(),
      lateralOffset: (Math.random() - 0.5) * 42,
      size: 2.2 + Math.random() * 4.2,
      life: Math.random(),
      vLife: 0.75 + Math.random() * 1.1,
    }));

    let animId: number;
    let lastTime = performance.now();

    const loop = (now: number) => {
      animId = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Trails visible during coordinated bottle arrival and gradually disperse as bottles settle
      const trailStrength = stage2 * (1 - stage3 * 0.96);
      if (trailStrength <= 0.01) return;

      const centerX = width * 0.5;
      const centerY = height * (width < 768 ? 0.52 : 0.52);

      ctx.save();
      ctx.globalAlpha = trailStrength * masterOpacity;

      // Flowing blue water ribbons for Sapphire bottle (index 3)
      const sap = BOTTLES[3];
      const sapStartX = centerX + (sap.startX / 100) * width;
      const sapStartY = centerY + (sap.startY / 100) * height;
      const sapTargetX = centerX + (sap.finalX / 100) * Math.min(width * 0.92, 1140);
      const sapCurX = sapStartX + (sapTargetX - sapStartX) * entranceT;
      const sapCurY = sapStartY + (centerY - sapStartY) * entranceT;

      for (let r = 0; r < 3; r++) {
        ctx.save();
        ctx.beginPath();
        const ribbonStartProg = Math.max(0, entranceT - 0.36 - r * 0.04);
        const rx0 = sapStartX + (sapTargetX - sapStartX) * ribbonStartProg + (r - 1) * 14;
        const ry0 = sapStartY + (centerY - sapStartY) * ribbonStartProg + Math.sin(now * 0.004 + r) * 12;
        const cpX = (rx0 + sapCurX) * 0.5 + (r - 1) * 24;
        const cpY = (ry0 + sapCurY) * 0.5 + Math.cos(now * 0.005 + r) * 28;

        const grad = ctx.createLinearGradient(rx0, ry0, sapCurX, sapCurY);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.58)');
        grad.addColorStop(1, 'rgba(186, 230, 253, 0.85)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.6 - r * 0.5;
        ctx.lineCap = 'round';
        ctx.moveTo(rx0, ry0);
        ctx.quadraticCurveTo(cpX, cpY, sapCurX + (r - 1) * 6, sapCurY);
        ctx.stroke();
        ctx.restore();
      }

      for (const p of trailParticles) {
        p.life -= dt * p.vLife;
        if (p.life <= 0) {
          p.life = 1;
          p.offsetProgress = Math.random();
        }

        const b = BOTTLES[p.bottleIdx];
        const stageSpan = Math.min(width * 0.92, 1140);
        const targetX = centerX + (b.finalX / 100) * stageSpan;
        const originX = centerX + (b.startX / 100) * width;
        const targetY = centerY;
        const originY = centerY + (b.startY / 100) * height;

        const trailProg = Math.max(0, entranceT - p.offsetProgress * 0.35);
        const px = originX + (targetX - originX) * trailProg + p.lateralOffset;
        const py =
          originY + (targetY - originY) * trailProg + (b.startY > 0 ? -1 : 1) * p.offsetProgress * 22;

        ctx.save();
        ctx.translate(px, py);

        if (b.type === 'sand') {
          ctx.fillStyle = `rgba(245, 178, 42, ${p.life * 0.85})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'leaf') {
          ctx.fillStyle = `rgba(16, 185, 129, ${p.life * 0.8})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.65, p.lateralOffset, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'petal') {
          ctx.fillStyle = `rgba(225, 29, 72, ${p.life * 0.85})`;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.25, p.size * 0.78, p.lateralOffset * 0.5, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'water') {
          ctx.fillStyle = `rgba(125, 211, 252, ${p.life * 0.8})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.7, 0, Math.PI * 2);
          ctx.fill();
        } else if (b.type === 'smoke') {
          if (p.lateralOffset > 0) {
            ctx.fillStyle = `rgba(249, 115, 22, ${p.life * 0.92})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(55, 55, 65, ${p.life * 0.52})`;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 2.2, 0, Math.PI * 2);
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
        transform: `scale(${0.97 + stage1 * 0.03})`,
        transition: 'opacity 0.15s ease-out',
        willChange: 'opacity, transform',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic VFX Canvas for 5 Coordinated Environmental Trails */}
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

      {/* STAGE 4: Masked Cinematic Editorial Headline & Supporting Description */}
      <div
        style={{
          position: 'absolute',
          top: isMobile ? '74px' : 'clamp(40px, 6.5vh, 72px)',
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          color: '#F8F6EE',
          zIndex: 15,
          width: '90%',
          maxWidth: '760px',
        }}
      >
        <div style={{ overflow: 'hidden', marginBottom: '10px', paddingBottom: '2px' }}>
          <h2
            style={{
              margin: 0,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: isMobile ? 'clamp(24px, 6.2vw, 32px)' : 'clamp(30px, 3.2vw, 44px)',
              fontWeight: 300,
              letterSpacing: '0.06em',
              textShadow: '0 4px 24px rgba(0, 0, 0, 0.95)',
              lineHeight: 1.15,
              opacity: clamp01(headlineProg * 1.25),
              transform: `translateY(${(1 - headlineProg) * 105}%)`,
              willChange: 'transform, opacity',
            }}
          >
            Five Worlds. One Extraordinary Collection.
          </h2>
        </div>

        <p
          style={{
            margin: '0 auto',
            maxWidth: '620px',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: isMobile ? '11.5px' : 'clamp(12px, 1.05vw, 14px)',
            fontWeight: 300,
            letterSpacing: '0.05em',
            lineHeight: 1.6,
            color: 'rgba(248, 246, 238, 0.84)',
            textShadow: '0 2px 16px rgba(0, 0, 0, 0.95)',
            opacity: descProg,
            transform: `translateY(${(1 - descProg) * 18}px)`,
            willChange: 'transform, opacity',
          }}
        >
          Discover five distinctive fragrance experiences inspired by the extraordinary beauty of
          nature. Each expression captures a different mood, atmosphere and sensory journey.
        </p>
      </div>

      {/* STAGE 1: Illuminated Circular Pedestal Platform */}
      <div
        style={{
          position: 'absolute',
          top: isMobile ? '58%' : '61.5%',
          left: '50%',
          transform: `translate(-50%, -50%) scale(${0.86 + stage1 * 0.14})`,
          width: isMobile ? '92vw' : 'min(92vw, 1140px)',
          height: isMobile ? '115px' : '210px',
          borderRadius: '50%',
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(212, 175, 55, 0.22) 0%, rgba(25, 27, 35, 0.85) 45%, rgba(8, 8, 12, 0.98) 75%)',
          border: '1px solid rgba(212, 175, 55, 0.35)',
          boxShadow:
            '0 0 60px rgba(212, 175, 55, 0.18), inset 0 2px 14px rgba(255, 255, 255, 0.2), 0 35px 80px rgba(0, 0, 0, 0.9)',
          opacity: stage1,
          transition: 'opacity 0.3s ease-out',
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
              'radial-gradient(ellipse at 50% 45%, rgba(255, 245, 220, 0.16) 0%, rgba(212, 175, 55, 0.08) 50%, transparent 75%)',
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
          top: '52%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: isMobile ? '94vw' : 'min(92vw, 1140px)',
          height: isMobile ? 'clamp(120px, 20vh, 175px)' : 'clamp(210px, 31vh, 340px)',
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
                zIndex: bottle.id === 'ruby' ? 12 : bottle.id === 'emerald' || bottle.id === 'sapphire' ? 11 : 10,
              }}
            >
              {/* STAGE 3: Contact Floor Shadow beneath each bottle */}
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

              {/* Realistic Mirror Reflection on Polished Pedestal */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-76%',
                  width: '100%',
                  height: '78%',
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

              {/* Unbranded Luxury Perfume Flacon */}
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

      {/* STAGE 4: Minimal Functional "Explore Again" Button */}
      <div
        style={{
          position: 'absolute',
          bottom: isMobile ? '34px' : 'clamp(24px, 4.8vh, 48px)',
          left: '50%',
          transform: `translateX(-50%) translateY(${(1 - buttonProg) * 16}px)`,
          opacity: buttonProg,
          zIndex: 25,
          pointerEvents: buttonProg > 0.35 ? 'auto' : 'none',
          willChange: 'transform, opacity',
        }}
      >
        <button
          type="button"
          onClick={onExploreAgain}
          aria-label="Explore again from the beginning"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(12, 12, 16, 0.45)',
            border: '1px solid rgba(212, 175, 55, 0.48)',
            borderRadius: '999px',
            padding: '11px 28px',
            color: '#F8F6EE',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#d4af37';
            e.currentTarget.style.backgroundColor = 'rgba(212, 175, 55, 0.14)';
            e.currentTarget.style.boxShadow = '0 0 24px rgba(212, 175, 55, 0.28)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(212, 175, 55, 0.48)';
            e.currentTarget.style.backgroundColor = 'rgba(12, 12, 16, 0.45)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <RotateCcw size={13} color="#d4af37" />
          <span>Explore Again</span>
        </button>
      </div>
    </div>
  );
};
