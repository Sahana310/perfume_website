import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { WORLDS } from '../types';
import { CollectionShowcase } from './CollectionShowcase';

interface PerfumeProductProps {
  scrollProgress: number; // 0 to 1
  onExploreAgain: () => void;
}

// 6 Scenes Milestones (Worlds 01-05; Collection is Scene 06)
const MILESTONES = [
  { start: 0.00, end: 0.13 }, // 01 Golden Desert
  { start: 0.17, end: 0.29 }, // 02 Emerald Forest
  { start: 0.33, end: 0.45 }, // 03 Crimson Floral
  { start: 0.49, end: 0.61 }, // 04 Sapphire Ocean
  { start: 0.65, end: 0.76 }, // 05 Volcanic Obsidian
];

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const PerfumeProduct: React.FC<PerfumeProductProps> = ({
  scrollProgress,
  onExploreAgain,
}) => {
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [floatOffset, setFloatOffset] = useState(0);
  const [expandedWorldId, setExpandedWorldId] = useState<number | null>(null);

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

  // Determine currently focused world index (0..4, or -1 in Collection)
  const activeWorldIdx =
    scrollProgress < 0.15
      ? 0
      : scrollProgress < 0.31
      ? 1
      : scrollProgress < 0.47
      ? 2
      : scrollProgress < 0.63
      ? 3
      : scrollProgress < 0.78
      ? 4
      : -1;

  // Automatically close Discover More drawer if user scrolls away from that world
  useEffect(() => {
    if (expandedWorldId !== null) {
      const activeWorld = activeWorldIdx >= 0 ? WORLDS[activeWorldIdx] : null;
      if (!activeWorld || activeWorld.id !== expandedWorldId) {
        setExpandedWorldId(null);
      }
    }
  }, [activeWorldIdx, expandedWorldId]);

  // Allow Escape key to close the expandable panel cleanly
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && expandedWorldId !== null) {
        setExpandedWorldId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expandedWorldId]);

  // Calculate scroll-synchronised visibility, bottle motion, and editorial text animations
  const transitionWindow = 0.04;
  const getWorldVisualState = (index: number) => {
    const { start, end } = MILESTONES[index];

    if (scrollProgress < start - transitionWindow || scrollProgress > end + transitionWindow) {
      return {
        visible: false,
        bottleOpacity: 0,
        bottleScale: 1.0,
        bottleTranslateY: 0,
        headlineMaskY: 105,
        headlineOpacity: 0,
        descOpacity: 0,
        descTranslateY: 18,
        buttonOpacity: 0,
        isInteractive: false,
      };
    }

    let bottleOpacity = 1;
    let bottleScale = 1.0;
    let bottleTranslateY = 0;
    let headlineMaskY = 0;
    let headlineOpacity = 1;
    let descOpacity = 1;
    let descTranslateY = 0;
    let buttonOpacity = 1;
    let isInteractive = true;

    if (scrollProgress >= start - transitionWindow && scrollProgress < start) {
      // Transition IN (Environment & bottle lead, headline masks up cleanly, description glides up)
      const t = (scrollProgress - (start - transitionWindow)) / transitionWindow;
      const bottleEase = easeOutCubic(clamp01(t / 0.85));
      bottleOpacity = bottleEase;
      bottleScale = 0.96 + bottleEase * 0.04;
      bottleTranslateY = (1 - bottleEase) * 16;

      const headlineProg = easeOutCubic(clamp01((t - 0.25) / 0.6));
      headlineMaskY = (1 - headlineProg) * 105;
      headlineOpacity = clamp01(headlineProg * 1.3);

      const descProg = easeOutCubic(clamp01((t - 0.45) / 0.55));
      descOpacity = descProg;
      descTranslateY = (1 - descProg) * 18;
      buttonOpacity = clamp01((t - 0.6) / 0.4);
      isInteractive = t > 0.65;
    } else if (scrollProgress >= start && scrollProgress <= end) {
      // FULLY ACTIVE & COMFORTABLY READABLE
      bottleOpacity = 1;
      bottleScale = 1.0;
      bottleTranslateY = 0;
      headlineMaskY = 0;
      headlineOpacity = 1;
      descOpacity = 1;
      descTranslateY = 0;
      buttonOpacity = 1;
      isInteractive = true;
    } else if (scrollProgress > end && scrollProgress <= end + transitionWindow) {
      // Transition OUT (Outgoing text animates out before next environment dominates)
      const t = (scrollProgress - end) / transitionWindow;
      const textExit = easeOutCubic(clamp01(t / 0.72));
      buttonOpacity = clamp01(1 - t / 0.5);
      descOpacity = 1 - textExit;
      descTranslateY = -textExit * 14;

      const headlineExit = easeOutCubic(clamp01((t - 0.1) / 0.68));
      headlineMaskY = -headlineExit * 105;
      headlineOpacity = 1 - headlineExit;

      bottleOpacity = 1 - t;
      bottleScale = 1.0 - t * 0.04;
      bottleTranslateY = -t * 16;
      isInteractive = t < 0.25;
    }

    return {
      visible: true,
      bottleOpacity,
      bottleScale,
      bottleTranslateY,
      headlineMaskY,
      headlineOpacity,
      descOpacity,
      descTranslateY,
      buttonOpacity,
      isInteractive,
    };
  };

  const expandedWorld =
    expandedWorldId !== null ? WORLDS.find((w) => w.id === expandedWorldId) || null : null;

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
              height: 'clamp(285px, 43vh, 500px)',
              aspectRatio: '896 / 1200',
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
                const state = getWorldVisualState(idx);
                if (!state.visible || state.bottleOpacity <= 0.001) return null;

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
                      opacity: state.bottleOpacity,
                      transform: `scale(${state.bottleScale}) translateY(${state.bottleTranslateY}px)`,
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

          {/* EDITORIAL TEXT & DISCOVER MORE SECTION BENEATH THE BOTTLE */}
          <div
            style={{
              position: 'fixed',
              top: '67.5%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '88%',
              maxWidth: '640px',
              textAlign: 'center',
              pointerEvents: 'none',
              zIndex: 16,
            }}
          >
            {WORLDS.map((world, idx) => {
              const state = getWorldVisualState(idx);
              if (!state.visible || (state.headlineOpacity <= 0.001 && state.descOpacity <= 0.001)) {
                return null;
              }

              const isExpanded = expandedWorldId === world.id;

              return (
                <div
                  key={world.id}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  {/* Masked Editorial Serif Headline */}
                  <div
                    style={{
                      overflow: 'hidden',
                      marginBottom: '8px',
                      paddingBottom: '2px',
                    }}
                  >
                    <h2
                      style={{
                        margin: 0,
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: 'clamp(25px, 3.1vw, 42px)',
                        fontWeight: 300,
                        letterSpacing: '0.07em',
                        color: '#F8F6EE',
                        textShadow: '0 4px 22px rgba(0, 0, 0, 0.88)',
                        lineHeight: 1.15,
                        opacity: state.headlineOpacity,
                        transform: `translateY(${state.headlineMaskY}%)`,
                        willChange: 'transform, opacity',
                      }}
                    >
                      {world.headline}
                    </h2>
                  </div>

                  {/* Supporting Description with Subtle Upward Motion */}
                  <p
                    style={{
                      margin: '0 0 16px 0',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: 'clamp(11.5px, 1.05vw, 14px)',
                      fontWeight: 300,
                      letterSpacing: '0.05em',
                      color: 'rgba(248, 246, 238, 0.88)',
                      textShadow: '0 2px 16px rgba(0, 0, 0, 0.92)',
                      lineHeight: 1.55,
                      maxWidth: '580px',
                      opacity: state.descOpacity,
                      transform: `translateY(${state.descTranslateY}px)`,
                      willChange: 'transform, opacity',
                    }}
                  >
                    {world.description}
                  </p>

                  {/* Minimal Luxury Outlined Discover More Button */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setExpandedWorldId((prev) => (prev === world.id ? null : world.id));
                    }}
                    aria-expanded={isExpanded}
                    aria-controls={`world-details-${world.id}`}
                    style={{
                      pointerEvents: state.isInteractive && state.buttonOpacity > 0.2 ? 'auto' : 'none',
                      opacity: state.buttonOpacity,
                      transform: `translateY(${state.descTranslateY}px)`,
                      background: 'rgba(10, 10, 14, 0.28)',
                      border: '1px solid rgba(248, 246, 238, 0.36)',
                      borderRadius: '999px',
                      padding: '8px 24px',
                      color: '#F8F6EE',
                      fontFamily: "'Montserrat', sans-serif",
                      fontSize: '10px',
                      fontWeight: 400,
                      letterSpacing: '0.24em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      transition:
                        'border-color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = world.accentColor;
                      e.currentTarget.style.backgroundColor = 'rgba(16, 16, 22, 0.56)';
                      e.currentTarget.style.boxShadow = `0 0 18px ${world.glowColor}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(248, 246, 238, 0.36)';
                      e.currentTarget.style.backgroundColor = 'rgba(10, 10, 14, 0.28)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {isExpanded ? 'Close Details' : 'Discover More'}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* EXPANDABLE SENSORY DETAIL PANEL (Smoothly opens without disrupting scroll) */}
      <div
        aria-hidden={!expandedWorld}
        onClick={() => setExpandedWorldId(null)}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 60,
          backgroundColor: expandedWorld ? 'rgba(6, 6, 10, 0.42)' : 'rgba(6, 6, 10, 0)',
          backdropFilter: expandedWorld ? 'blur(4px)' : 'blur(0px)',
          WebkitBackdropFilter: expandedWorld ? 'blur(4px)' : 'blur(0px)',
          pointerEvents: expandedWorld ? 'auto' : 'none',
          opacity: expandedWorld ? 1 : 0,
          transition: 'opacity 0.38s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {expandedWorld && (
          <div
            id={`world-details-${expandedWorld.id}`}
            role="dialog"
            aria-label={`${expandedWorld.navName} Sensory Notes`}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'fixed',
              bottom: 'clamp(18px, 4.5vh, 44px)',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'min(92vw, 660px)',
              maxHeight: '62vh',
              overflowY: 'auto',
              background: 'rgba(12, 12, 16, 0.88)',
              backdropFilter: 'blur(26px)',
              WebkitBackdropFilter: 'blur(26px)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderTop: `1px solid ${expandedWorld.accentColor}88`,
              borderRadius: '14px',
              padding: 'clamp(20px, 3vw, 30px)',
              boxShadow: `0 24px 60px rgba(0, 0, 0, 0.78), 0 0 36px ${expandedWorld.glowColor}`,
              color: '#F8F6EE',
              textAlign: 'left',
              animation: 'panelRevealUp 0.38s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Panel Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                paddingBottom: '14px',
                marginBottom: '18px',
              }}
            >
              <div>
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '9.5px',
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    color: expandedWorld.accentColor,
                    display: 'block',
                    marginBottom: '4px',
                  }}
                >
                  World {expandedWorld.label} &mdash; {expandedWorld.navName}
                </span>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: 'clamp(22px, 2.5vw, 28px)',
                    fontWeight: 300,
                    letterSpacing: '0.05em',
                    color: '#ffffff',
                  }}
                >
                  {expandedWorld.headline}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setExpandedWorldId(null)}
                aria-label="Close sensory description"
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#f3f4f6',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'all 0.25s ease',
                }}
              >
                <X size={15} />
              </button>
            </div>

            {/* 4 Conceptual Fragrance Dimensions */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '16px 24px',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '9px',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(248, 246, 238, 0.5)',
                    marginBottom: '5px',
                  }}
                >
                  Fragrance Inspiration
                </div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '12px',
                    fontWeight: 300,
                    lineHeight: 1.6,
                    color: 'rgba(248, 246, 238, 0.9)',
                  }}
                >
                  {expandedWorld.details.inspiration}
                </p>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '9px',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(248, 246, 238, 0.5)',
                    marginBottom: '5px',
                  }}
                >
                  Environmental Mood
                </div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '12px',
                    fontWeight: 300,
                    lineHeight: 1.6,
                    color: 'rgba(248, 246, 238, 0.9)',
                  }}
                >
                  {expandedWorld.details.mood}
                </p>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '9px',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(248, 246, 238, 0.5)',
                    marginBottom: '5px',
                  }}
                >
                  Suggested Aromatic Character
                </div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '12px',
                    fontWeight: 300,
                    lineHeight: 1.6,
                    color: 'rgba(248, 246, 238, 0.9)',
                  }}
                >
                  {expandedWorld.details.aromaticCharacter}
                </p>
              </div>

              <div>
                <div
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '9px',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'rgba(248, 246, 238, 0.5)',
                    marginBottom: '5px',
                  }}
                >
                  Sensory Description
                </div>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: '12px',
                    fontWeight: 300,
                    lineHeight: 1.6,
                    color: 'rgba(248, 246, 238, 0.9)',
                  }}
                >
                  {expandedWorld.details.sensoryDescription}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2. FINAL COLLECTION SHOWCASE (Scene 06: 0.76 to 1.00) */}
      <CollectionShowcase scrollProgress={scrollProgress} onExploreAgain={onExploreAgain} />

      <style>{`
        @keyframes panelRevealUp {
          from {
            opacity: 0;
            transform: translate(-50%, 16px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
      `}</style>
    </>
  );
};
