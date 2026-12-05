import { useEffect, useId, useRef } from 'react';
import { useCinematicMusic } from '../../audio/MusicContext';
import './RetroTVArchiveModal.css';

function CollectionArchivalPlate({ photoType, title }) {
  const plateGradId = useId();

  return (
    <figure className="archive-plate-frame">
      <svg
        className="archive-plate-svg"
        viewBox="0 0 480 300"
        fill="none"
        role="img"
        aria-label={`Monochrome archival photograph for ${title}`}
      >
        <defs>
          <radialGradient id={plateGradId} cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#F2F0ED" stopOpacity="0.22" />
            <stop offset="58%" stopColor="#BFC3C9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="480" height="300" fill="#080808" />
        <rect width="480" height="300" fill={`url(#${plateGradId})`} />

        {photoType === 'freedom' && (
          <g>
            {/* Historic Monument Gate & Peaceful March Silhouettes */}
            <path d="M168 232 V108 C168 72, 312 72, 312 108 V232" stroke="#BFC3C9" strokeOpacity="0.45" strokeWidth="3" />
            <rect x="148" y="92" width="184" height="14" fill="#1B1B1F" stroke="#BFC3C9" strokeOpacity="0.38" />
            <rect x="164" y="106" width="22" height="126" fill="#1B1B1F" stroke="#BFC3C9" strokeOpacity="0.3" />
            <rect x="294" y="106" width="22" height="126" fill="#1B1B1F" stroke="#BFC3C9" strokeOpacity="0.3" />
            <circle cx="240" cy="144" r="24" stroke="#B51226" strokeOpacity="0.72" strokeWidth="1.5" />
            {[110, 145, 185, 222, 258, 296, 336, 368].map((xPos, i) => (
              <g key={xPos} opacity={0.75 - (i % 3) * 0.12}>
                <circle cx={xPos} cy={196 + (i % 2) * 3} r="5" fill="#F2F0ED" fillOpacity="0.55" />
                <path
                  d={`M${xPos - 6} 244 L${xPos - 4} 204 H${xPos + 4} L${xPos + 6} 244 Z`}
                  fill="#BFC3C9"
                  fillOpacity="0.48"
                />
              </g>
            ))}
          </g>
        )}

        {photoType === 'world-war' && (
          <g>
            {/* Monochrome Searchlights, Silhouetted Horizon & Signal Tower */}
            <polygon points="80,248 210,36 250,36 125,248" fill="#F2F0ED" fillOpacity="0.06" />
            <polygon points="390,248 255,24 290,24 430,248" fill="#F2F0ED" fillOpacity="0.05" />
            <path d="M0 226 L90 214 L156 220 L218 198 L280 218 L360 206 L480 222 V300 H0 Z" fill="#1B1B1F" />
            <line x1="240" y1="74" x2="240" y2="212" stroke="#BFC3C9" strokeWidth="2" />
            <line x1="220" y1="110" x2="260" y2="110" stroke="#BFC3C9" strokeWidth="1.4" />
            <line x1="212" y1="146" x2="268" y2="146" stroke="#BFC3C9" strokeWidth="1.4" />
            <circle cx="240" cy="70" r="5" fill="#E02035" />
            <circle cx="240" cy="70" r="18" stroke="#B51226" strokeOpacity="0.55" strokeWidth="1" strokeDasharray="3 4" />
          </g>
        )}

        {photoType === 'civilizations' && (
          <g>
            {/* Pyramid, Classical Colonnade & Indus Brick Citadel */}
            <polygon points="48,228 134,94 220,228" fill="#1B1B1F" stroke="#BFC3C9" strokeOpacity="0.45" strokeWidth="1.2" />
            <polygon points="164,228 242,118 320,228" fill="#1B1B1F" stroke="#BFC3C9" strokeOpacity="0.32" strokeWidth="1" />
            <polygon points="274,124 356,88 438,124" fill="#1B1B1F" stroke="#F2F0ED" strokeOpacity="0.42" strokeWidth="1.2" />
            {[290, 322, 354, 386, 418].map((cx) => (
              <rect
                key={cx}
                x={cx}
                y="130"
                width="10"
                height="96"
                fill="#1B1B1F"
                stroke="#BFC3C9"
                strokeOpacity="0.42"
              />
            ))}
            <line x1="20" y1="228" x2="460" y2="228" stroke="#B51226" strokeOpacity="0.7" strokeWidth="1.5" />
          </g>
        )}

        {photoType === 'events' && (
          <g>
            {/* Printing Press Gear & Lunar Exploration Horizon */}
            <circle cx="156" cy="148" r="64" stroke="#BFC3C9" strokeOpacity="0.38" strokeWidth="2" strokeDasharray="10 6" />
            <circle cx="156" cy="148" r="36" stroke="#B51226" strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="348" cy="112" r="46" fill="#1B1B1F" stroke="#F2F0ED" strokeOpacity="0.45" strokeWidth="1.4" />
            <path d="M312 228 L338 178 L358 178 L384 228" stroke="#F2F0ED" strokeOpacity="0.55" strokeWidth="1.6" />
            <path d="M0 232 Q240 210 480 232 V300 H0 Z" fill="#1B1B1F" />
          </g>
        )}

        {photoType === 'thinkers' && (
          <g>
            {/* Celestial Orbits, Classical Bust Silhouette & Scientific Geometry */}
            <ellipse cx="240" cy="146" rx="148" ry="48" transform="rotate(-18 240 146)" stroke="#BFC3C9" strokeOpacity="0.36" strokeWidth="1.2" />
            <ellipse cx="240" cy="146" rx="148" ry="48" transform="rotate(18 240 146)" stroke="#B51226" strokeOpacity="0.58" strokeWidth="1.2" />
            <circle cx="240" cy="106" r="26" fill="#1B1B1F" stroke="#F2F0ED" strokeOpacity="0.55" strokeWidth="1.4" />
            <path
              d="M196 238 C200 184, 214 156, 240 156 C266 156, 280 184, 284 238 Z"
              fill="#1B1B1F"
              stroke="#BFC3C9"
              strokeOpacity="0.5"
              strokeWidth="1.3"
            />
            <circle cx="352" cy="96" r="3.5" fill="#E02035" />
            <circle cx="126" cy="186" r="3" fill="#F2F0ED" />
          </g>
        )}

        {/* Subtle Archival Grain Lines */}
        <line x1="94" y1="0" x2="94" y2="300" stroke="#F2F0ED" strokeOpacity="0.06" strokeWidth="0.8" />
        <line x1="364" y1="0" x2="364" y2="300" stroke="#B51226" strokeOpacity="0.12" strokeWidth="0.8" />
      </svg>
      <figcaption className="archive-plate-caption">
        ARCHIVAL PHOTOGRAPH // MONOCHROME MEMORY PLATE
      </figcaption>
    </figure>
  );
}

/**
 * Handles the darkening hall -> Blue Retro CRT Television transition
 * ("RETRIEVING HISTORICAL MEMORY...") -> Red & Black Historical Collection Screen.
 */
export function RetroTVArchiveModal({ collection, phase, onClose }) {
  const staticCanvasRef = useRef(null);
  const { isPlaying, sfxEnabled, toggleMusic, toggleSfx } = useCinematicMusic();

  // Lock page scroll & handle Escape key while TV/Archive is open
  useEffect(() => {
    if (!collection) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [collection, onClose]);

  // Authentic analog TV static snow during the Blue CRT transition phase
  useEffect(() => {
    if (phase !== 'crt-blue') return undefined;
    const canvas = staticCanvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    const w = 320;
    const h = 180;
    canvas.width = w;
    canvas.height = h;
    const imgData = ctx.createImageData(w, h);

    const drawStatic = () => {
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const grain = Math.random();
        // Blue-tinted analog CRT monochrome snow
        data[i] = grain > 0.65 ? 140 : 12;
        data[i + 1] = grain > 0.65 ? 190 : 48;
        data[i + 2] = grain > 0.4 ? 255 : 130;
        data[i + 3] = Math.floor(grain * 62);
      }
      ctx.putImageData(imgData, 0, 0);
      rafId = window.requestAnimationFrame(drawStatic);
    };

    rafId = window.requestAnimationFrame(drawStatic);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [phase]);

  if (!collection || phase === 'idle') return null;

  return (
    <div
      className={`retro-archive-root retro-archive-root--${phase}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-collection-title"
    >
      {/* Phase 1: Surrounding hall darkens smoothly */}
      <div className="retro-hall-dimmer" />

      {/* Phase 2: Special Deep Blue Retro Television Transition */}
      {phase === 'crt-blue' && (
        <div className="crt-blue-screen">
          <canvas ref={staticCanvasRef} className="crt-static-canvas" aria-hidden="true" />
          <div className="crt-scanlines" aria-hidden="true" />
          <div className="crt-vignette" aria-hidden="true" />

          <div className="crt-signal-frame">
            <p className="crt-channel-tag">CH-03 // ARCHIVE TERMINAL {collection.code}</p>
            <p className="crt-retrieving-msg">RETRIEVING HISTORICAL MEMORY...</p>
            <p className="crt-target-name">{collection.title}</p>
          </div>
        </div>
      )}

      {/* Phase 3: Cinematic Red & Black Historical Collection Screen */}
      {phase === 'collection' && (
        <div className="archive-screen">
          <header className="archive-topbar">
            <button
              type="button"
              className="archive-back-btn"
              onClick={onClose}
            >
              <span>← BACK TO HALL</span>
            </button>

            <div className="archive-controls">
              <button
                type="button"
                className={`archive-sound-btn ${sfxEnabled ? 'archive-sound-btn--on' : ''}`}
                onClick={toggleSfx}
                aria-pressed={sfxEnabled}
              >
                {sfxEnabled ? 'TV & SFX: ON' : 'TV & SFX: MUTED'}
              </button>
              <button
                type="button"
                className={`archive-sound-btn ${isPlaying ? 'archive-sound-btn--on' : ''}`}
                onClick={toggleMusic}
                aria-pressed={isPlaying}
              >
                {isPlaying ? 'SCORE: ON' : 'SCORE: OFF'}
              </button>
            </div>
          </header>

          <div className="archive-content">
            <div className="archive-header-block">
              <p className="archive-meta-tag">
                {collection.code} // ERA: {collection.eraSpan}
              </p>
              <h2 id="archive-collection-title" className="archive-title">
                {collection.title}
              </h2>
              <p className="archive-subtitle">{collection.subtitle}</p>
            </div>

            <div className="archive-layout-grid">
              <div className="archive-visual-col">
                <CollectionArchivalPlate
                  photoType={collection.photoType}
                  title={collection.title}
                />
              </div>

              <div className="archive-timeline-col">
                <p className="archive-timeline-label">RECOVERED HISTORICAL TIMELINE</p>
                <ol className="archive-timeline-list">
                  {collection.entries.map((entry) => (
                    <li key={`${entry.date}-${entry.heading}`} className="archive-entry">
                      <span className="archive-entry-date">{entry.date}</span>
                      <h3 className="archive-entry-heading">{entry.heading}</h3>
                      <p className="archive-entry-detail">{entry.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
