import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './Step3History.css';

gsap.registerPlugin(ScrollTrigger);

const WALL_PHOTOGRAPHS = [
  {
    id: 'indian-freedom-struggle',
    code: '01',
    title: 'Indian Freedom Struggle',
    era: '1857 — 1947',
    wallSlot: 'front-left',
    type: 'freedom',
  },
  {
    id: 'world-war',
    code: '02',
    title: 'World War I and II',
    era: '1914 — 1945',
    wallSlot: 'back-left',
    type: 'world-war',
  },
  {
    id: 'ancient-civilizations',
    code: '03',
    title: 'Ancient Civilizations',
    era: '3300 BCE — 476 CE',
    wallSlot: 'center-back',
    type: 'civilizations',
  },
  {
    id: 'historical-revolutions',
    code: '04',
    title: 'Historical Revolutions',
    era: '1440 — 1969',
    wallSlot: 'back-right',
    type: 'revolutions',
  },
  {
    id: 'great-leaders-thinkers',
    code: '05',
    title: 'Great Leaders and Thinkers',
    era: '470 BCE — 1956 CE',
    wallSlot: 'front-right',
    type: 'leaders',
  },
];

// Deterministic suspended documents canopy matching the reference ceiling cloud
const HANGING_PAPERS = Array.from({ length: 42 }, (_, i) => {
  const col = i % 14;
  const row = Math.floor(i / 14);
  const left = 10 + col * 6 + ((i * 7) % 5);
  const top = 3 + row * 9 + ((i * 11) % 7);
  const width = 20 + ((i * 13) % 24);
  const height = 28 + ((i * 17) % 26);
  const rotZ = -28 + ((i * 23) % 56);
  const rotY = -35 + ((i * 19) % 70);
  const depthScale = 0.55 + (row * 0.22);
  const delay = ((i * 0.37) % 5).toFixed(2);
  const duration = (6.5 + (i % 5) * 1.4).toFixed(1);
  return {
    id: `paper-${i}`,
    left,
    top,
    width,
    height,
    rotZ,
    rotY,
    depthScale,
    delay,
    duration,
    isMap: i % 6 === 0,
    isMobile: i % 2 === 0,
  };
});

const CrimsonDarkroomPhoto = memo(function CrimsonDarkroomPhoto({ type, title }) {
  const gradId = useId();

  return (
    <svg
      className="wall-photo-svg"
      viewBox="0 0 260 320"
      fill="none"
      role="img"
      aria-label={`Archival crimson photograph: ${title}`}
    >
      <defs>
        <linearGradient id={gradId} x1="130" y1="0" x2="130" y2="320" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E02035" stopOpacity="0.95" />
          <stop offset="52%" stopColor="#B51226" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#080808" stopOpacity="0.98" />
        </linearGradient>
      </defs>

      {/* Deep Darkroom Base */}
      <rect width="260" height="320" fill={`url(#${gradId})`} />

      {type === 'freedom' && (
        <g>
          {/* Monument Gate Arch & Historic Freedom March Silhouettes */}
          <rect x="0" y="0" width="260" height="320" fill="#080808" fillOpacity="0.34" />
          <path d="M72 250 V116 C72 74, 188 74, 188 116 V250" stroke="#080808" strokeWidth="14" />
          <rect x="52" y="72" width="156" height="22" fill="#080808" />
          <circle cx="130" cy="144" r="24" stroke="#F2F0ED" strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="130" cy="144" r="5" fill="#F2F0ED" fillOpacity="0.65" />
          {/* March Silhouettes in Foreground */}
          {[36, 70, 102, 134, 166, 198, 226].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={222 + (idx % 2) * 5} r="8" fill="#080808" />
              <path
                d={`M${x - 13} 320 L${x - 9} 234 H${x + 9} L${x + 13} 320 Z`}
                fill="#080808"
              />
            </g>
          ))}
          <ellipse cx="130" cy="108" rx="68" ry="42" fill="#F2F0ED" fillOpacity="0.14" />
        </g>
      )}

      {type === 'world-war' && (
        <g>
          {/* Searchlights, Ruined City & Signal Tower */}
          <polygon points="32,276 122,22 152,22 72,276" fill="#F2F0ED" fillOpacity="0.22" />
          <polygon points="228,276 138,18 164,18 256,276" fill="#F2F0ED" fillOpacity="0.16" />
          <path
            d="M0 245 L42 228 L76 236 L102 182 L138 226 L168 194 L204 234 L236 218 L260 240 V320 H0 Z"
            fill="#080808"
          />
          <line x1="130" y1="68" x2="130" y2="236" stroke="#080808" strokeWidth="4" />
          <line x1="108" y1="112" x2="152" y2="112" stroke="#080808" strokeWidth="3" />
          <line x1="100" y1="148" x2="160" y2="148" stroke="#080808" strokeWidth="3" />
          <circle cx="130" cy="64" r="6" fill="#F2F0ED" fillOpacity="0.82" />
        </g>
      )}

      {type === 'civilizations' && (
        <g>
          {/* Great Pyramids, Classical Colonnade & Indus Citadel */}
          <ellipse cx="130" cy="112" rx="84" ry="52" fill="#F2F0ED" fillOpacity="0.18" />
          <polygon points="10,248 92,110 174,248" fill="#080808" fillOpacity="0.88" />
          <polygon points="106,248 164,148 222,248" fill="#080808" fillOpacity="0.72" />
          {/* Classical Columns */}
          <polygon points="122,126 190,94 252,126" fill="#080808" />
          {[134, 158, 182, 206, 230].map((cx) => (
            <rect key={cx} x={cx} y="130" width="9" height="118" fill="#080808" />
          ))}
          <rect x="0" y="246" width="260" height="74" fill="#080808" />
        </g>
      )}

      {type === 'revolutions' && (
        <g>
          {/* Printing Press Wheel, Historic Tower & Torch/Dawn Horizon */}
          <circle cx="118" cy="146" r="66" stroke="#080808" strokeWidth="10" strokeDasharray="16 8" />
          <circle cx="118" cy="146" r="36" stroke="#F2F0ED" strokeOpacity="0.35" strokeWidth="3" />
          <path d="M168 260 L182 96 L216 96 L230 260 Z" fill="#080808" />
          <rect x="176" y="74" width="46" height="22" fill="#080808" />
          <ellipse cx="122" cy="112" rx="58" ry="38" fill="#F2F0ED" fillOpacity="0.16" />
          <rect x="0" y="254" width="260" height="66" fill="#080808" />
        </g>
      )}

      {type === 'leaders' && (
        <g>
          {/* Dramatic Close-Up Crimson Portrait Silhouette (Echoing Reference Photo) */}
          <ellipse cx="130" cy="118" rx="82" ry="96" fill="#F2F0ED" fillOpacity="0.18" />
          {/* Portrait Head & Shoulders */}
          <path
            d="M130 48
               C162 48 184 74 184 114
               C184 148 168 174 152 186
               L156 212
               C194 224 226 254 236 320
               H24
               C34 254 66 224 104 212
               L108 186
               C92 174 76 148 76 114
               C76 74 98 48 130 48 Z"
            fill="#080808"
          />
          {/* Subtle Portrait Facial Rim Shading */}
          <path
            d="M106 106 Q118 100 126 108 M136 108 Q144 100 156 106 M122 146 Q130 152 140 146"
            stroke="#E02035"
            strokeOpacity="0.55"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Subtle Celestial Orbit Behind Portrait */}
          <ellipse
            cx="130"
            cy="126"
            rx="106"
            ry="34"
            transform="rotate(-14 130 126)"
            stroke="#F2F0ED"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
        </g>
      )}

      {/* Photographic Vignette & Darkroom Film Lines */}
      <rect
        width="260"
        height="320"
        fill="none"
        stroke="rgba(8, 8, 8, 0.72)"
        strokeWidth="14"
      />
      <line x1="58" y1="0" x2="58" y2="320" stroke="#F2F0ED" strokeOpacity="0.08" strokeWidth="0.8" />
      <line x1="204" y1="0" x2="204" y2="320" stroke="#080808" strokeOpacity="0.24" strokeWidth="1" />
    </svg>
  );
});

export function Step3History({ isActiveChapter = false, resetSignal = 0 }) {
  const sectionRef = useRef(null);
  const roomRef = useRef(null);
  const canvasRef = useRef(null);
  const photoRefs = useRef({});
  const photoArtworkRefs = useRef({});
  const particlesRef = useRef([]);
  const deletionTimersRef = useRef([]);

  const reducedMotion = useReducedMotion();
  const tier = useResponsiveTier();
  const {
    isAvailable,
    isPlaying,
    sfxEnabled,
    toggleMusic,
    toggleSfx,
    setStoryStage,
    playHistoryDeletion,
  } = useCinematicMusic();

  const [deletedIds, setDeletedIds] = useState([]);
  const [highlightingId, setHighlightingId] = useState(null);
  const [blurringId, setBlurringId] = useState(null);
  const [roomDarkened, setRoomDarkened] = useState(false);

  const visibleHangingPapers = useMemo(() => {
    if (tier === 'mobile') return HANGING_PAPERS.filter((_, idx) => idx % 4 === 0);
    return HANGING_PAPERS;
  }, [tier]);

  const clearDeletionTimers = useCallback(() => {
    deletionTimersRef.current.forEach((t) => window.clearTimeout(t));
    deletionTimersRef.current = [];
  }, []);

  const restoreAllPhotographs = useCallback(() => {
    clearDeletionTimers();
    setDeletedIds([]);
    setHighlightingId(null);
    setBlurringId(null);
    setRoomDarkened(false);

    WALL_PHOTOGRAPHS.forEach((photo) => {
      const artEl = photoArtworkRefs.current[photo.id];
      if (artEl) {
        gsap.killTweensOf(artEl);
        gsap.set(artEl, { clearProps: 'opacity,filter,transform' });
      }
    });
  }, [clearDeletionTimers]);

  useEffect(() => {
    if (resetSignal > 0) {
      restoreAllPhotographs();
    }
  }, [resetSignal, restoreAllPhotographs]);

  useEffect(() => {
    return () => clearDeletionTimers();
  }, [clearDeletionTimers]);

  // Spawn crimson and silver particles from the dissolving photograph
  const spawnDeletionParticles = useCallback(
    (photoId) => {
      const el = photoRefs.current[photoId];
      const secEl = sectionRef.current;
      if (!el || !secEl) return;

      const secRect = secEl.getBoundingClientRect();
      const pRect = el.getBoundingClientRect();
      const cx = pRect.left - secRect.left + pRect.width * 0.5;
      const cy = pRect.top - secRect.top + pRect.height * 0.5;
      const count = tier === 'mobile' ? 58 : 96;

      for (let i = 0; i < count; i += 1) {
        const isSilver = i % 3 === 0;
        const isSoftWhite = i % 7 === 0;
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.25 + Math.random() * 1.15;

        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * pRect.width * 0.85,
          y: cy + (Math.random() - 0.5) * pRect.height * 0.85,
          vx: Math.cos(angle) * speed * 0.65,
          vy: -(0.35 + Math.random() * 1.3) + Math.sin(angle) * 0.3,
          size: 1.1 + Math.random() * 2.5,
          life: 1,
          decay: 0.006 + Math.random() * 0.009,
          color: isSoftWhite
            ? '242, 240, 237'
            : isSilver
              ? '191, 195, 201'
              : i % 2 === 0
                ? '224, 32, 53'
                : '181, 18, 38',
        });
      }
    },
    [tier]
  );

  // Canvas 2D Engine: Slow Archive Dust Particles + Photograph Dissolution Embers
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const ambientCount = tier === 'mobile' ? 36 : tier === 'tablet' ? 60 : 88;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = false;

    const dust = Array.from({ length: ambientCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.6,
      vy: -(0.0001 + Math.random() * 0.00022),
      vx: (Math.random() - 0.5) * 0.00012,
      alpha: 0.14 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      isSilver: i % 3 === 0,
    }));

    const resize = () => {
      const rect = section.getBoundingClientRect();
      dpr = tier === 'mobile' ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < dust.length; i += 1) {
        const d = dust[i];
        if (!reducedMotion) {
          d.y += d.vy;
          d.x += d.vx;
          if (d.y < -0.02) d.y = 1.02;
          if (d.x < -0.02) d.x = 1.02;
          if (d.x > 1.02) d.x = -0.02;
        }
        const twinkle = reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(now * 0.0014 + d.phase);
        const color = d.isSilver ? '191, 195, 201' : '181, 18, 38';
        ctx.fillStyle = `rgba(${color}, ${(d.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const embers = particlesRef.current;
      for (let i = embers.length - 1; i >= 0; i -= 1) {
        const p = embers[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.992;
        p.life -= p.decay;
        if (p.life <= 0) {
          embers.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${p.color}, ${(p.life * 0.92).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    if (reducedMotion) {
      render(performance.now());
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry && entry.isIntersecting);
        if (isVisible && !reducedMotion && rafId === null) {
          rafId = window.requestAnimationFrame(render);
        } else if (!isVisible && rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.04 }
    );
    observer.observe(section);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, tier]);

  // Subtle Desktop Camera Perspective Parallax
  useEffect(() => {
    const section = sectionRef.current;
    const room = roomRef.current;
    if (!section || !room || reducedMotion || tier !== 'desktop') return undefined;

    const xTo = gsap.quickTo(room, 'x', { duration: 0.9, ease: 'power3.out' });
    const yTo = gsap.quickTo(room, 'y', { duration: 0.9, ease: 'power3.out' });

    const onMouseMove = (event) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 2;
      const ny = (event.clientY / window.innerHeight - 0.5) * 2;
      xTo(nx * -12);
      yTo(ny * -6);
    };

    section.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => section.removeEventListener('mousemove', onMouseMove);
  }, [reducedMotion, tier]);

  // Subtle Entrance Animation + Archive Ambience Sync
  useEffect(() => {
    if (isActiveChapter) {
      setStoryStage('history-memories');
    }
  }, [isActiveChapter, setStoryStage]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.archive-header-overlay',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Independent HISTORY DELETED TV Lost-Signal Sequence Strictly Inside the Photo Frame
  const handleDeletePhotograph = (photo) => {
    if (deletedIds.includes(photo.id) || blurringId) return;

    clearDeletionTimers();

    // 1. Highlight selected photograph briefly + play old-TV lost-signal sound
    setHighlightingId(photo.id);
    playHistoryDeletion();

    // 2. Darken the surrounding room gradually
    const tDark = window.setTimeout(() => {
      setRoomDarkened(true);
    }, 160);

    // 3-4. Blur the photograph inside its frame & 5. Dissolve into crimson/silver particles
    const tBlur = window.setTimeout(() => {
      setBlurringId(photo.id);
      const artEl = photoArtworkRefs.current[photo.id];
      if (artEl) {
        gsap.to(artEl, {
          filter: reducedMotion || tier === 'mobile' ? 'blur(10px)' : 'blur(22px)',
          opacity: 0.14,
          scale: 1.07,
          duration: reducedMotion ? 0.45 : 1.05,
          ease: 'power2.in',
        });
      }
      spawnDeletionParticles(photo.id);
    }, 340);

    // 6-7. Reveal old-TV lost-signal "HISTORY DELETED" message inside that frame's boundary
    const tMsg = window.setTimeout(() => {
      setDeletedIds((prev) => (prev.includes(photo.id) ? prev : [...prev, photo.id]));
      setHighlightingId(null);
      setBlurringId(null);
    }, reducedMotion ? 650 : 1250);

    // 8. Smoothly lift room darkening while leaving the TV lost-signal error inside the frame
    const tSettle = window.setTimeout(() => {
      setRoomDarkened(false);
    }, reducedMotion ? 1400 : 2500);

    deletionTimersRef.current = [tDark, tBlur, tMsg, tSettle];
  };

  const intactCount = WALL_PHOTOGRAPHS.length - deletedIds.length;

  return (
    <section
      id="step-3-anchor"
      ref={sectionRef}
      className={`archive-hall ${roomDarkened ? 'archive-hall--darkened' : ''} ${
        reducedMotion ? 'archive-hall--reduced' : ''
      }`}
      aria-labelledby="archive-hall-heading"
    >
      {/* 3D Perspective Archive Architecture */}
      <div ref={roomRef} className="archive-room-stage">
        {/* Concrete Walls, Pillars, Dappled Shadows & Crimson Floor Reflections */}
        <div className="archive-architecture" aria-hidden="true">
          <div className="archive-ceiling-shadow" />
          <div className="archive-wall-left" />
          <div className="archive-wall-right" />
          <div className="archive-pillar-left" />
          <div className="archive-pillar-right" />
          <div className="archive-corridor-depth" />
          <div className="archive-floor-plane">
            <div className="archive-floor-reflection archive-floor-reflection--left" />
            <div className="archive-floor-reflection archive-floor-reflection--center" />
            <div className="archive-floor-reflection archive-floor-reflection--right" />
          </div>
        </div>

        {/* Canopy of Hanging Papers, Newspapers, Documents & Maps from the Ceiling */}
        <div className="ceiling-papers-canopy" aria-hidden="true">
          {visibleHangingPapers.map((paper) => (
            <span
              key={paper.id}
              className={`hanging-paper ${paper.isMap ? 'hanging-paper--map' : ''}`}
              style={{
                left: `${paper.left}%`,
                top: `${paper.top}%`,
                width: `${paper.width}px`,
                height: `${paper.height}px`,
                '--paper-rz': `${paper.rotZ}deg`,
                '--paper-ry': `${paper.rotY}deg`,
                '--paper-scale': paper.depthScale,
                '--sway-delay': `${paper.delay}s`,
                '--sway-dur': `${paper.duration}s`,
              }}
            />
          ))}

          {/* Gentle Mid-Air Drifting Documents */}
          <span className="drifting-doc drifting-doc--1" />
          <span className="drifting-doc drifting-doc--2" />
          <span className="drifting-doc drifting-doc--3" />
        </div>

        {/* Five Wall-Mounted Crimson Historical Photographs */}
        <div className="archive-wall-gallery">
          {WALL_PHOTOGRAPHS.map((photo) => {
            const isDeleted = deletedIds.includes(photo.id);
            const isHighlighted = highlightingId === photo.id;
            const isBlurring = blurringId === photo.id;

            return (
              <div
                key={photo.id}
                className={`wall-mount wall-mount--${photo.wallSlot} ${
                  isDeleted ? 'wall-mount--erased' : ''
                } ${isHighlighted || isBlurring ? 'wall-mount--active' : ''}`}
              >
                <span className="wall-mount-rod" aria-hidden="true" />
                <button
                  ref={(el) => {
                    if (el) photoRefs.current[photo.id] = el;
                  }}
                  type="button"
                  className={`wall-photo-frame ${
                    isHighlighted ? 'wall-photo-frame--highlighted' : ''
                  } ${isBlurring ? 'wall-photo-frame--blurring' : ''} ${
                    isDeleted ? 'wall-photo-frame--deleted' : ''
                  }`}
                  onClick={() => handleDeletePhotograph(photo)}
                  disabled={isDeleted || Boolean(blurringId)}
                  aria-label={
                    isDeleted
                      ? `${photo.title} — History deleted: The memory of this moment no longer exists.`
                      : `Click to inspect and witness deletion of ${photo.title}`
                  }
                >
                  <div
                    ref={(el) => {
                      if (el) photoArtworkRefs.current[photo.id] = el;
                    }}
                    className="wall-photo-artwork"
                  >
                    <CrimsonDarkroomPhoto type={photo.type} title={photo.title} />
                    <span className="wall-photo-label">
                      <span className="wall-photo-code">
                        {photo.code} // {photo.era}
                      </span>
                      <span className="wall-photo-title">{photo.title}</span>
                      <span className="wall-photo-cta">CLICK TO EXPLORE →</span>
                    </span>
                  </div>

                  {/* Old-TV Lost Signal Error Strictly Inside This Photo Frame Boundary */}
                  {(isBlurring || isDeleted) && (
                    <div
                      className={`frame-lost-signal ${
                        isDeleted ? 'frame-lost-signal--visible' : ''
                      }`}
                      role={isDeleted ? 'status' : undefined}
                      aria-live={isDeleted ? 'polite' : undefined}
                    >
                      <span className="frame-tv-static" aria-hidden="true" />
                      <span className="frame-tv-scanlines" aria-hidden="true" />
                      <span className="frame-tv-signal-tag">SIGNAL LOST // {photo.code}</span>
                      <span className="frame-tv-deleted-title">HISTORY DELETED</span>
                      <span className="frame-tv-deleted-sub">
                        “The memory of this moment no longer exists.”
                      </span>
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Canvas 2D Dust Particles & Crimson/Silver Dissolution Embers */}
      <canvas ref={canvasRef} className="archive-canvas" aria-hidden="true" />

      {/* Room Darkening Veil During Deletion Sequence */}
      <div className="archive-room-darkener" aria-hidden="true" />

      {/* Top Editorial Overlay & Archive Sound Controls */}
      <div className="archive-header-overlay">
        <div className="archive-header-text">
          <h2 id="archive-hall-heading" className="archive-heading">
            WHEN HUMANITY FORGETS ITS PAST
          </h2>
          <p className="archive-lead">
            {intactCount > 0
              ? 'Documents hang frozen from the ceiling inside this forgotten archive.'
              : 'Every photograph on these walls has been erased from human memory.'}
          </p>
          {intactCount > 0 && (
            <p className="archive-click-prompt">
              <span className="archive-click-diamond" aria-hidden="true">◆</span>
              <span className="archive-click-highlight">Click to explore history</span>
              <span className="archive-click-sub"> — select any glowing wall photograph</span>
            </p>
          )}
        </div>

        <div className="archive-controls-bar">
          {isAvailable && (
            <>
              <button
                type="button"
                className={`archive-ctrl-btn ${sfxEnabled ? 'archive-ctrl-btn--active' : ''}`}
                onClick={toggleSfx}
                aria-pressed={sfxEnabled}
              >
                {sfxEnabled ? 'SOUND: ON' : 'SOUND: OFF'}
              </button>
              <button
                type="button"
                className={`archive-ctrl-btn ${isPlaying ? 'archive-ctrl-btn--active' : ''}`}
                onClick={toggleMusic}
                aria-pressed={isPlaying}
              >
                {isPlaying ? 'AMBIENCE: ON' : 'AMBIENCE: OFF'}
              </button>
            </>
          )}

          {deletedIds.length > 0 && (
            <button
              type="button"
              className="archive-ctrl-btn archive-ctrl-btn--restore"
              onClick={restoreAllPhotographs}
            >
              ↺ RESTORE ARCHIVE
            </button>
          )}
        </div>
      </div>

      {/* Bottom Archive Room Cue */}
      <div className="archive-room-footer">
        <p className="archive-scroll-cue">
          Scroll down to continue into Forgotten Languages ↓
        </p>
      </div>
    </section>
  );
}
