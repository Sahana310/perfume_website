import React, { useEffect, useState } from 'react';

interface ChristmasOfferSceneProps {
  scrollProgress: number; // 0 to 1
}

// Configurable WhatsApp Business Contact Number
// Replace with the actual business number when provided (e.g. "919876543210")
export const TRIGGER10X_WHATSAPP_NUMBER = 'XXXXXXXXXX';

export const ChristmasOfferScene: React.FC<ChristmasOfferSceneProps> = ({ scrollProgress }) => {
  // Dynamic floating motion inside previews
  const [previewFloat, setPreviewFloat] = useState(0);
  useEffect(() => {
    let animId: number;
    const start = performance.now();
    const loop = (now: number) => {
      const elapsed = (now - start) / 1000;
      setPreviewFloat(Math.sin(elapsed * 1.8) * 6);
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Scene 07 activates from scrollProgress >= 0.86 and settles at 0.94 - 1.00
  if (scrollProgress < 0.86) return null;

  const revealProgress = Math.min(1, Math.max(0, (scrollProgress - 0.88) / 0.08));

  // WhatsApp prefilled enquiry message
  const enquiryMessage = encodeURIComponent(
    'Hello, I am interested in the Christmas offer for an animated website at ₹3,999. Please share more details.'
  );
  const whatsappUrl = `https://wa.me/${TRIGGER10X_WHATSAPP_NUMBER}?text=${enquiryMessage}`;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#102B60',
        background:
          'radial-gradient(circle at 75% 25%, #183e8a 0%, #102B60 65%, #0b1d42 100%)',
        opacity: revealProgress,
        transform: `scale(${0.96 + revealProgress * 0.04})`,
        transition: 'opacity 0.25s ease-out, transform 0.25s ease-out',
        zIndex: 30,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 'clamp(20px, 4vw, 60px)',
        boxSizing: 'border-box',
        overflow: 'hidden',
        pointerEvents: revealProgress > 0.6 ? 'auto' : 'none',
      }}
    >
      {/* Delicate festive snow particles & gold ambiance */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background:
            'radial-gradient(circle at 20% 80%, rgba(189, 161, 106, 0.08) 0%, transparent 50%), radial-gradient(circle at 85% 15%, rgba(189, 161, 106, 0.12) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      {/* Main Campaign Container */}
      <div
        className="christmas-campaign-grid"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1280px',
          display: 'grid',
          gridTemplateColumns: '1.05fr 1fr',
          gap: 'clamp(24px, 4vw, 64px)',
          alignItems: 'center',
          zIndex: 2,
        }}
      >
        {/* LEFT COLUMN: Animated Luxury Desktop Browser & Mobile Mockups */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `translateY(${(1 - revealProgress) * 40}px)`,
            opacity: revealProgress,
            transition: 'transform 0.4s ease-out, opacity 0.4s ease-out',
          }}
        >
          {/* Desktop Browser Window Mockup */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '560px',
              borderRadius: '14px',
              overflow: 'hidden',
              boxShadow:
                '0 30px 60px rgba(0, 0, 0, 0.55), 0 0 40px rgba(189, 161, 106, 0.15)',
              border: '1px solid rgba(189, 161, 106, 0.35)',
              backgroundColor: '#0a0a0e',
            }}
          >
            {/* Minimal Window Header Bar (No fake domain) */}
            <div
              style={{
                height: '32px',
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                padding: '0 14px',
                gap: '8px',
              }}
            >
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  backgroundColor: '#ef4444',
                  opacity: 0.8,
                }}
              />
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  backgroundColor: '#f59e0b',
                  opacity: 0.8,
                }}
              />
              <span
                style={{
                  width: '9px',
                  height: '9px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  opacity: 0.8,
                }}
              />
            </div>

            {/* Desktop Mockup Screen: Animated Luxury Preview */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                paddingTop: '56.25%', // 16:9 aspect ratio
                backgroundColor: '#050505',
                overflow: 'hidden',
              }}
            >
              <img
                src="/assets/desert_bg.jpg"
                alt="Animated website preview"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(0.95)',
                }}
              />
              {/* Animated Floating Flacon inside preview */}
              <img
                src="/assets/bottle_amber.png"
                alt="Flacon in preview"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) translateY(${previewFloat}px)`,
                  height: '64%',
                  width: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.65))',
                  transition: 'transform 0.1s linear',
                }}
              />
            </div>
          </div>

          {/* Floating Mobile Preview Device Mockup Beside Desktop */}
          <div
            className="christmas-mobile-device"
            style={{
              position: 'absolute',
              right: '-24px',
              bottom: '-28px',
              width: '145px',
              height: '270px',
              borderRadius: '26px',
              border: '2px solid rgba(189, 161, 106, 0.45)',
              backgroundColor: '#0a0a0c',
              overflow: 'hidden',
              boxShadow:
                '0 25px 45px rgba(0, 0, 0, 0.75), 0 0 30px rgba(189, 161, 106, 0.2)',
              zIndex: 3,
            }}
          >
            {/* Animated Phone Screen */}
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <img
                src="/assets/forest_bg.jpg"
                alt="Mobile preview"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
              <img
                src="/assets/bottle_emerald.png"
                alt="Emerald bottle in mobile"
                style={{
                  position: 'absolute',
                  top: '48%',
                  left: '50%',
                  transform: `translate(-50%, -50%) translateY(${-previewFloat * 0.8}px)`,
                  height: '52%',
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: TRIGGER10X Christmas Special Offer Text & Call to Action */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: '#F8F6EE',
            transform: `translateY(${(1 - revealProgress) * 30}px)`,
            opacity: revealProgress,
            transition: 'transform 0.45s ease-out, opacity 0.45s ease-out',
          }}
        >
          {/* Brand Header */}
          <span
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 'clamp(14px, 1.3vw, 17px)',
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: '#F8F6EE',
              fontWeight: 500,
              marginBottom: '8px',
              display: 'block',
            }}
          >
            TRIGGER10X
          </span>

          {/* Campaign Title */}
          <div
            style={{
              display: 'inline-block',
              marginBottom: '18px',
            }}
          >
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 'clamp(12px, 1.1vw, 15px)',
                letterSpacing: '0.28em',
                textTransform: 'uppercase',
                color: '#BDA16A',
                fontWeight: 600,
                borderBottom: '1px solid rgba(189, 161, 106, 0.4)',
                paddingBottom: '4px',
              }}
            >
              CHRISTMAS SPECIAL OFFER
            </span>
          </div>

          {/* Supporting Headline */}
          <h2
            style={{
              margin: '0 0 10px 0',
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: 'clamp(28px, 3.4vw, 48px)',
              fontWeight: 300,
              lineHeight: 1.15,
              color: '#F8F6EE',
              letterSpacing: '0.02em',
            }}
          >
            Your Brand Could Look Like This.
          </h2>

          <p
            style={{
              margin: '0 0 20px 0',
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 'clamp(13px, 1.2vw, 17px)',
              fontWeight: 300,
              letterSpacing: '0.06em',
              color: 'rgba(248, 246, 238, 0.85)',
            }}
          >
            Get Your Own Animated Website
          </p>

          {/* Monumental Price Typography: Highest Visual Prominence (No "All-Inclusive Build") */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              marginBottom: '26px',
            }}
          >
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 'clamp(48px, 5.5vw, 76px)',
                fontWeight: 700,
                lineHeight: 1,
                color: '#F8F6EE',
                letterSpacing: '-0.02em',
                textShadow: '0 4px 30px rgba(0, 0, 0, 0.65)',
              }}
            >
              ₹3,999
            </span>
          </div>

          {/* Thin Muted Gold Accent Line */}
          <div
            style={{
              width: '120px',
              height: '2px',
              backgroundColor: '#BDA16A',
              marginBottom: '28px',
              opacity: 0.8,
            }}
          />

          {/* Functional Call To Action: "GET YOUR WEBSITE NOW" */}
          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get your animated website on WhatsApp"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#BDA16A',
                color: '#102B60',
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 'clamp(11px, 1vw, 13px)',
                fontWeight: 600,
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                padding: '16px 36px',
                borderRadius: '50px',
                boxShadow:
                  '0 12px 28px rgba(0, 0, 0, 0.4), 0 0 24px rgba(189, 161, 106, 0.35)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.04)';
                e.currentTarget.style.backgroundColor = '#d3b67c';
                e.currentTarget.style.boxShadow =
                  '0 16px 36px rgba(0, 0, 0, 0.5), 0 0 32px rgba(189, 161, 106, 0.55)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.backgroundColor = '#BDA16A';
                e.currentTarget.style.boxShadow =
                  '0 12px 28px rgba(0, 0, 0, 0.4), 0 0 24px rgba(189, 161, 106, 0.35)';
              }}
            >
              GET YOUR WEBSITE NOW
            </a>
          </div>

          {/* Large, Clear, Readable Disclaimers */}
          <div
            style={{
              marginTop: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 'clamp(12px, 1vw, 14px)',
                letterSpacing: '0.06em',
                color: 'rgba(248, 246, 238, 0.85)',
                fontWeight: 400,
              }}
            >
              Excludes domain and hosting charges.
            </span>
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: 'clamp(11px, 0.9vw, 12px)',
                letterSpacing: '0.1em',
                color: 'rgba(248, 246, 238, 0.65)',
                fontWeight: 300,
              }}
            >
              T&C Apply.
            </span>
          </div>
        </div>
      </div>

      {/* Responsive Layout Styles */}
      <style>{`
        @media (max-width: 900px) {
          .christmas-campaign-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            text-align: center;
          }
          .christmas-campaign-grid > div:last-child {
            align-items: center !important;
          }
          .christmas-mobile-device {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
