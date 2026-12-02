import React, { useEffect, useState, useRef, useCallback } from 'react';
import './App.css';
import { PerfumeProduct } from './components/PerfumeProduct';
import { WorldBackgrounds } from './components/WorldBackgrounds';
import { AtmosphereParticles } from './components/AtmosphereParticles';
import { MinimalUI } from './components/MinimalUI';
import { audioEngine } from './components/AudioEngine';

// Scene target scroll offsets (6 scenes)
const SCENE_TARGETS = [
  0.00,  // 01 Golden Desert
  0.23,  // 02 Emerald Forest
  0.39,  // 03 Crimson Floral
  0.55,  // 04 Sapphire Ocean
  0.705, // 05 Volcanic Obsidian
  0.96,  // 06 The Collection
];

export const App: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastWorldIdxRef = useRef(0);

  // Smooth scroll interpolation loop
  useEffect(() => {
    let animId: number;

    const handleScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        targetProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const updateSmooth = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        targetProgressRef.current = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      }

      const cur = smoothProgressRef.current;
      const tgt = targetProgressRef.current;
      const lerped = cur + (tgt - cur) * 0.12;
      smoothProgressRef.current = lerped;

      setScrollProgress(lerped);

      // Determine active scene (0 to 5)
      let sIdx = 0;
      if (lerped < 0.15) sIdx = 0;
      else if (lerped < 0.31) sIdx = 1;
      else if (lerped < 0.47) sIdx = 2;
      else if (lerped < 0.63) sIdx = 3;
      else if (lerped < 0.78) sIdx = 4;
      else sIdx = 5;

      setCurrentSceneIndex(sIdx);

      // Update natural ambient soundscape across scenes
      if (sIdx !== lastWorldIdxRef.current) {
        lastWorldIdxRef.current = sIdx;
        audioEngine.setScene(sIdx);
      }

      animId = requestAnimationFrame(updateSmooth);
    };

    animId = requestAnimationFrame(updateSmooth);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  // Programmatic smooth navigation to any of the 6 scenes
  const navigateToScene = useCallback((index: number) => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetP = SCENE_TARGETS[index];
    window.scrollTo({
      top: targetP * maxScroll,
      behavior: 'smooth',
    });
  }, []);

  // "Scroll to Explore" functional button click
  const handleScrollToExplore = useCallback(() => {
    navigateToScene(1); // Advance to Scene 02 Emerald Forest
  }, [navigateToScene]);

  // "Explore Again" functional button click from Scene 06
  const handleExploreAgain = useCallback(() => {
    navigateToScene(0); // Return smoothly to Scene 01 Golden Desert
  }, [navigateToScene]);

  return (
    <div ref={containerRef} className="luxury-container">
      {/* PINNED MASTER VIEWPORT STAGE */}
      <main className="pinned-stage">
        {/* Layer 1: Full-Screen Photorealistic Environmental Backgrounds (Scenes 1-6) */}
        <WorldBackgrounds scrollProgress={scrollProgress} />

        {/* Layer 2: Photorealistic Perfume Bottles, Editorial Text & Final Collection Showcase */}
        <PerfumeProduct scrollProgress={scrollProgress} onExploreAgain={handleExploreAgain} />

        {/* Layer 3: Subtle Atmospheric Environment Effects */}
        <AtmosphereParticles scrollProgress={scrollProgress} />

        {/* Layer 4: Minimal Functional User Interface (6 Milestones) */}
        <MinimalUI
          scrollProgress={scrollProgress}
          currentSceneIndex={currentSceneIndex}
          onNavigateToScene={navigateToScene}
          onScrollToExplore={handleScrollToExplore}
        />
      </main>
    </div>
  );
};

export default App;
