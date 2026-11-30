import React from 'react';
import { WORLDS } from '../types';
import { CinematicEnvironmentFX } from './CinematicEnvironmentFX';

interface WorldBackgroundsProps {
  scrollProgress: number; // 0 to 1
}

// 7 Scenes Milestones
// 0: Desert (0.00 - 0.13)
// 1: Forest (0.16 - 0.29)
// 2: Rose   (0.32 - 0.45)
// 3: Ocean  (0.48 - 0.61)
// 4: Volcano(0.64 - 0.77)
// 5: Collection (0.80 - 0.88)
// 6: Christmas Offer (0.91 - 1.00)

const MILESTONES = [
  { start: 0.00, end: 0.13 }, // Desert
  { start: 0.16, end: 0.29 }, // Forest
  { start: 0.32, end: 0.45 }, // Rose
  { start: 0.48, end: 0.61 }, // Ocean
  { start: 0.64, end: 0.77 }, // Volcano
];

export const WorldBackgrounds: React.FC<WorldBackgroundsProps> = ({ scrollProgress }) => {
  const transitionWindow = 0.03;

  const getWorldState = (index: number) => {
    const { start, end } = MILESTONES[index];

    // Completely unmount when outside its active range + transition window
    if (scrollProgress < start - transitionWindow || scrollProgress > end + transitionWindow) {
      return { visible: false, opacity: 0, scale: 1.04, translateY: 0, clipPath: 'none' };
    }

    let opacity = 1;
    let scale = 1.04;
    let translateY = 0;
    let clipPath = 'none';

    if (scrollProgress >= start - transitionWindow && scrollProgress < start) {
      // Transition IN
      const t = (scrollProgress - (start - transitionWindow)) / transitionWindow;
      opacity = t;
      scale = 1.09 - t * 0.05;
      translateY = (1 - t) * 12;

      // Clean wipes
      if (index === 1) {
        clipPath = `polygon(${100 - t * 100}% 0%, 100% 0%, 100% 100%, ${100 - t * 115}% 100%)`;
      } else if (index === 2) {
        clipPath = `polygon(0% 0%, 100% 0%, 100% ${t * 100}%, 0% ${t * 110}%)`;
      } else if (index === 3) {
        // Ocean sweeps cleanly from left
        clipPath = `polygon(0% 0%, ${t * 110}% 0%, ${t * 100}% 100%, 0% 100%)`;
      } else if (index === 4) {
        clipPath = `polygon(0% ${100 - t * 100}%, 100% ${100 - t * 110}%, 100% 100%, 0% 100%)`;
      }
    } else if (scrollProgress >= start && scrollProgress <= end) {
      // FULLY ACTIVE & STABLE
      opacity = 1;
      const innerT = (scrollProgress - start) / (end - start);
      scale = 1.04 + innerT * 0.03;
      translateY = innerT * -6;
      clipPath = 'none'; // Strictly no diagonal crop when fully active!
    } else if (scrollProgress > end && scrollProgress <= end + transitionWindow) {
      // Transition OUT
      const t = (scrollProgress - end) / transitionWindow;
      opacity = 1 - t;
      scale = 1.07 + t * 0.03;
      translateY = -6 - t * 10;
    }

    return { visible: true, opacity, scale, translateY, clipPath };
  };

  // Studio Collection Background (Scene 06: 0.77 to 0.90)
  const getStudioState = () => {
    const start = 0.78;
    const end = 0.88;
    const trans = 0.03;

    if (scrollProgress < start - trans || scrollProgress > end + trans) {
      return { visible: false, opacity: 0, scale: 1.08 };
    }

    let opacity = 1;
    let scale = 1.08;

    if (scrollProgress < start) {
      opacity = (scrollProgress - (start - trans)) / trans;
      scale = 1.12 - opacity * 0.04;
    } else if (scrollProgress > end) {
      opacity = 1 - (scrollProgress - end) / trans;
      scale = 1.08 - (1 - opacity) * 0.04;
    }

    return { visible: true, opacity, scale };
  };

  const studioState = getStudioState();

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
        backgroundColor: '#0a0a0c',
      }}
    >
      {/* 5 World Environmental Backgrounds */}
      {WORLDS.map((world, idx) => {
        const state = getWorldState(idx);
        if (!state.visible || state.opacity <= 0.001) return null;

        return (
          <div
            key={world.id}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              opacity: state.opacity,
              clipPath: state.clipPath,
              transform: `scale(${state.scale}) translateY(${state.translateY}px)`,
              transformOrigin: 'center center',
              transition: 'opacity 0.08s ease-out, transform 0.08s ease-out',
              willChange: 'transform, opacity',
            }}
          >
            <img
              src={world.bgImage}
              alt=""
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
                display: 'block',
              }}
            />

            {/* Dynamic Cinematic Environmental VFX Layer (Heat haze, blowing sand, God rays, caustics, smoke) */}
            <CinematicEnvironmentFX worldIndex={idx} intensity={state.opacity} />

            {/* Subtle atmospheric glow overlay */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: `radial-gradient(circle at 50% 40%, ${world.glowColor} 0%, transparent 65%)`,
                mixBlendMode: 'screen',
                pointerEvents: 'none',
              }}
            />
          </div>
        );
      })}

      {/* Scene 06: Dark Luxury Studio Stage for Collection Reveal */}
      {studioState.visible && studioState.opacity > 0.001 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: studioState.opacity,
            transform: `scale(${studioState.scale})`,
            transformOrigin: 'center center',
            transition: 'opacity 0.1s ease-out, transform 0.1s ease-out',
            zIndex: 2,
          }}
        >
          <img
            src="/assets/studio_bg.jpg"
            alt=""
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background:
                'radial-gradient(ellipse at 50% 35%, rgba(212, 175, 55, 0.12) 0%, rgba(5, 5, 8, 0.7) 80%)',
              pointerEvents: 'none',
            }}
          />
        </div>
      )}
    </div>
  );
};
