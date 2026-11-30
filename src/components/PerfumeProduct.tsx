import React, { useEffect, useState } from 'react';
import { WORLDS } from '../types';
import { CollectionShowcase } from './CollectionShowcase';

interface PerfumeProductProps {
  scrollProgress: number; // 0 to 1
}

// 7 Scenes Milestones
const MILESTONES = [
  { start: 0.00, end: 0.13 }, // 01 Desert
  { start: 0.16, end: 0.29 }, // 02 Forest
  { start: 0.32, end: 0.45 }, // 03 Rose
  { start: 0.48, end: 0.61 }, // 04 Ocean
  { start: 0.64, end: 0.77 }, // 05 Volcano
];

export const PerfumeProduct: React.FC<PerfumeProductProps> = ({ scrollProgress }) => {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [floatOffset, setFloatOffset] = useState(0);

  // Mouse & Touch tilt interaction for physical depth feel
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setMouseTilt({ x: nx, y: ny });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        const nx = (t.clientX / window.innerWidth) * 2 - 1;
        const ny = (t.clientY / window.innerHeight) * 2 - 1;
        setMouseTilt({ x: nx * 0.7, y: ny * 0.7 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Gentle floating idle animation (sinusoidal levitation)
  useEffect(() => {
    let animId: number;
    const start = performance.now();
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      setFloatOffset(Math.sin(elapsed * 1.5) * 6);
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Collection Stage: 0.78 to 0.89
  const isCollectionStage = scrollProgress >= 0.78 && scrollProgress < 0.90;
  const collectionEnterProgress = Math.min(1, Math.max(0, (scrollProgress - 0.77) / 0.04));
  const collectionExitProgress = scrollProgress >= 0.88 ? Math.min(1, (scrollProgress - 0.88) / 0.03) : 0;
  const collectionNetOpacity = isCollectionStage ? collectionEnterProgress * (1 - collectionExitProgress) : 0;

  // Calculate visibility and motion for each of the 5 individual bottles
  const transitionWindow = 0.03;
  const getBottleState = (index: number) => {
    const { start, end } = MILESTONES[index];

    if (scrollProgress < start - transitionWindow || scrollProgress > end + transitionWindow) {
      return { visible: false, opacity: 0, scale: 1.0, translateY: 0, textOpacity: 0, textOffset: 20 };
    }

    let opacity = 1;
    let scale = 1.0;
    let translateY = 0;
    let textOpacity = 1;
    let textOffset = 0;

    if (scrollProgress >= start - transitionWindow && scrollProgress < start) {
      // Transition IN
      const t = (scrollProgress - (start - transitionWindow)) / transitionWindow;
      opacity = t;
      scale = 0.96 + t * 0.04;
      translateY = (1 - t) * 16;
      textOpacity = Math.max(0, (t - 0.3) / 0.7);
      textOffset = (1 - t) * 18;
    } else if (scrollProgress >= start && scrollProgress <= end) {
      // FULLY ACTIVE & STABLE
      opacity = 1;
      scale = 1.0;
      translateY = 0;
      textOpacity = 1;
      textOffset = 0;
    } else if (scrollProgress > end && scrollProgress <= end + transitionWindow) {
      // Transition OUT
      const t = (scrollProgress - end) / transitionWindow;
      opacity = 1 - t;
      scale = 1.0 - t * 0.04;
      translateY = -t * 16;
      textOpacity = 1 - t * 1.2;
      textOffset = -t * 14;
    }

    return { visible: true, opacity, scale, translateY, textOpacity: Math.max(0, textOpacity), textOffset };
  };

  return (
    <>
      {/* 1. SINGLE HERO BOTTLE LAYER (Worlds 01 to 05) */}
      {scrollProgress < 0.80 && (
        <>
          {/* OUTER CENTERING CONTAINER: Strictly locked to horizontal 50% and vertical 43% */}
          <div
            style={{
              position: 'fixed',
              top: '43%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              height: 'clamp(340px, 44vh, 500px)',
              aspectRatio: '896 / 1200', // Matches exact aspect ratio of flacon
              pointerEvents: 'none',
              zIndex: 15,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* INNER MOTION CONTAINER: Controls floating levitation, tilt & depth */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                transform: `translateY(${floatOffset}px) perspective(1000px) rotateX(${
                  -mouseTilt.y * 4
                }deg) rotateY(${mouseTilt.x * 6}deg)`,
                willChange: 'transform',
              }}
            >
              {WORLDS.map((world, idx) => {
                const state = getBottleState(idx);
                if (!state.visible || state.opacity <= 0.001) return null;

                return (
                  <div
                    key={world.id}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      margin: 'auto',
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      opacity: state.opacity,
                      transform: `scale(${state.scale}) translateY(${state.translateY}px)`,
                      transition: 'opacity 0.08s ease-out, transform 0.08s ease-out',
                      willChange: 'opacity, transform',
                    }}
                  >
                    {/* Environmental ambient aura */}
                    <div
                      style={{
                        position: 'absolute',
                        width: '120%',
                        height: '120%',
                        background: `radial-gradient(circle at 50% 50%, ${world.glowColor} 0%, transparent 68%)`,
                        mixBlendMode: 'screen',
                        pointerEvents: 'none',
                        zIndex: -1,
                        filter: 'blur(22px)',
                      }}
                    />

                    {/* Ultra-photorealistic transparent perfume bottle */}
                    <img
                      src={world.bottleImage}
                      alt=""
                      style={{
                        height: '100%',
                        width: '100%',
                        objectFit: 'contain',
                        filter: `drop-shadow(0 20px 36px rgba(0, 0, 0, 0.65)) drop-shadow(0 0 45px ${world.glowColor})`,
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

          {/* EDITORIAL TEXT SECTION BENEATH THE BOTTLE (Centered at 50% width, comfortably below flacon) */}
          <div
            style={{
              position: 'fixed',
              top: '70%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '90%',
              maxWidth: '680px',
              textAlign: 'center',
              pointerEvents: 'none',
              zIndex: 16,
            }}
          >
            {WORLDS.map((world, idx) => {
              const state = getBottleState(idx);
              if (!state.visible || state.textOpacity <= 0.001) return null;

              return (
                <div
                  key={world.id}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: `translateX(-50%) translateY(${state.textOffset}px)`,
                    width: '100%',
                    opacity: state.textOpacity,
                    transition: 'opacity 0.2s ease-out, transform 0.2s ease-out',
                    willChange: 'opacity, transform',
                  }}
                >
                  <h2
                    style={{
                      margin: '0 0 8px 0',
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: 'clamp(28px, 3.2vw, 40px)',
                      fontWeight: 300,
                      letterSpacing: '0.08em',
                      color: '#F8F6EE',
                      textShadow: '0 4px 20px rgba(0, 0, 0, 0.85)',
                      lineHeight: 1.15,
                    }}
                  >
                    {world.headline}
                  </h2>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: 'clamp(12px, 1.1vw, 15px)',
                      fontWeight: 300,
                      letterSpacing: '0.06em',
                      color: 'rgba(248, 246, 238, 0.85)',
                      textShadow: '0 2px 14px rgba(0, 0, 0, 0.9)',
                      lineHeight: 1.5,
                    }}
                  >
                    {world.description}
                  </p>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* 2. REBUILT 4-STAGE COLLECTION SHOWCASE (Scene 06: 0.77 to 0.90) */}
      <CollectionShowcase scrollProgress={scrollProgress} />
    </>
  );
};
