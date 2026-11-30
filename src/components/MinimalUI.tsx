import React, { useState } from 'react';
import { Volume2, VolumeX, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { WORLDS } from '../types';
import { audioEngine } from './AudioEngine';

interface MinimalUIProps {
  scrollProgress: number;
  currentSceneIndex: number;
  onNavigateToScene: (index: number) => void;
  onScrollToExplore: () => void;
}

// 7 Functional Navigation Scenes
const SCENES = [
  { id: 1, label: '01', name: 'Golden Desert' },
  { id: 2, label: '02', name: 'Emerald Forest' },
  { id: 3, label: '03', name: 'Crimson Floral' },
  { id: 4, label: '04', name: 'Ocean' },
  { id: 5, label: '05', name: 'Volcanic' },
  { id: 6, label: '06', name: 'Collection' },
  { id: 7, label: '07', name: 'Christmas Offer', isFestive: true },
];

export const MinimalUI: React.FC<MinimalUIProps> = ({
  scrollProgress,
  currentSceneIndex,
  onNavigateToScene,
  onScrollToExplore,
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleSound = () => {
    const isPlaying = audioEngine.toggleMute();
    setIsPlayingAudio(isPlaying);
  };

  // Fade out explore instruction once scrolling begins
  const showScrollHint = scrollProgress < 0.035;

  return (
    <>
      {/* TOP BAR */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          padding: '24px 36px',
          boxSizing: 'border-box',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 50,
          pointerEvents: 'none',
        }}
      >
        {/* Sound Toggle Pill */}
        <button
          onClick={toggleSound}
          aria-label={isPlayingAudio ? 'Mute ambient sound' : 'Play ambient sound'}
          style={{
            pointerEvents: 'auto',
            background: 'rgba(15, 15, 18, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: '50px',
            padding: '7px 18px',
            color: '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            fontSize: '10px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 400,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
            e.currentTarget.style.backgroundColor = 'rgba(25, 25, 30, 0.65)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
            e.currentTarget.style.backgroundColor = 'rgba(15, 15, 18, 0.45)';
          }}
        >
          {isPlayingAudio ? (
            <>
              <Volume2 size={13} color="#d4af37" />
              <span>Sound On</span>
            </>
          ) : (
            <>
              <VolumeX size={13} color="#9ca3af" />
              <span>Sound Off</span>
            </>
          )}
        </button>

        {/* Circular Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Navigation Menu"
          style={{
            pointerEvents: 'auto',
            background: 'rgba(15, 15, 18, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            color: '#f3f4f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
            e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)';
            e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          {menuOpen ? <X size={15} /> : <Menu size={15} />}
        </button>
      </header>

      {/* RIGHT SIDE NAVIGATION: 7 Milestones */}
      <nav
        aria-label="Scene Navigation"
        style={{
          position: 'fixed',
          right: '28px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          pointerEvents: 'auto',
        }}
      >
        {SCENES.map((scene, idx) => {
          const isActive = currentSceneIndex === idx;
          const isFestive = scene.isFestive;

          return (
            <button
              key={scene.id}
              onClick={() => onNavigateToScene(idx)}
              aria-label={`Jump to ${scene.name}`}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '4px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                outline: 'none',
                position: 'relative',
              }}
            >
              {isActive ? (
                // Active ring with inner dot matching reference screenshot
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    border: isFestive ? '1px solid #BDA16A' : '1px solid #ffffff',
                    boxShadow: isFestive
                      ? '0 0 12px rgba(189, 161, 106, 0.9)'
                      : '0 0 10px rgba(255, 255, 255, 0.7)',
                  }}
                >
                  <span
                    style={{
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      backgroundColor: isFestive ? '#BDA16A' : '#ffffff',
                    }}
                  />
                </span>
              ) : (
                // Inactive dot
                <span
                  style={{
                    display: 'block',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    backgroundColor: isFestive
                      ? 'rgba(189, 161, 106, 0.65)'
                      : 'rgba(255, 255, 255, 0.45)',
                    transition: 'all 0.3s ease',
                  }}
                />
              )}
            </button>
          );
        })}
      </nav>

      {/* BOTTOM CENTER: "SCROLL TO EXPLORE" ACCESSIBLE BUTTON */}
      <div
        style={{
          position: 'fixed',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 45,
          opacity: showScrollHint ? 1 : 0,
          pointerEvents: showScrollHint ? 'auto' : 'none',
          transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <button
          onClick={onScrollToExplore}
          aria-label="Scroll to explore environments"
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(255, 255, 255, 0.72)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
            padding: '10px 20px',
            fontFamily: "'Montserrat', sans-serif",
            fontSize: '10px',
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            fontWeight: 300,
            transition: 'color 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = '#ffffff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
          }}
        >
          <span>Scroll to Explore</span>
          <div style={{ animation: 'bounceDown 2s infinite ease-in-out' }}>
            <ChevronDown size={14} color="rgba(255, 255, 255, 0.6)" />
          </div>
        </button>
      </div>

      {/* MINIMALIST MENU DRAWER (7 SCENES) */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '100%',
            maxWidth: '360px',
            height: '100%',
            backgroundColor: 'rgba(10, 10, 14, 0.96)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            zIndex: 70,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '40px 36px',
            boxSizing: 'border-box',
            borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
            animation: 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '40px' }}>
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#9ca3af',
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {SCENES.map((scene, idx) => {
                const isActive = currentSceneIndex === idx;
                const isOffer = scene.isFestive;

                return (
                  <button
                    key={scene.id}
                    onClick={() => {
                      onNavigateToScene(idx);
                      setMenuOpen(false);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      padding: isOffer ? '12px 0 0 0' : '0',
                      borderTop: isOffer ? '1px solid rgba(189, 161, 106, 0.25)' : 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: '16px',
                      color: isActive
                        ? isOffer
                          ? '#BDA16A'
                          : '#ffffff'
                        : isOffer
                        ? '#BDA16A'
                        : '#6b7280',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontSize: '11px',
                        letterSpacing: '0.15em',
                        color: isOffer ? '#BDA16A' : isActive ? '#d4af37' : '#4b5563',
                        fontWeight: isOffer ? 600 : 400,
                      }}
                    >
                      {scene.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Cormorant Garamond', serif",
                        fontSize: isOffer ? '22px' : '20px',
                        fontWeight: isOffer ? 600 : 300,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {scene.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              paddingTop: '20px',
            }}
          >
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: '9px',
                letterSpacing: '0.22em',
                color: 'rgba(255, 255, 255, 0.35)',
                textTransform: 'uppercase',
                display: 'block',
              }}
            >
              TRIGGER10X Campaign Showcase
            </span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounceDown {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(5px); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </>
  );
};
