import './LibraryBackdrop.css';

/**
 * Persistent architectural silhouette of THE LAST HUMAN LIBRARY.
 * Remains barely perceptible in Step 1 (mist silhouette) and gradually clarifies
 * across Steps 2–5 before becoming the focal climax in Step 6.
 */
export function LibraryBackdrop({ visibility = 0.05 }) {
  return (
    <div
      className="library-backdrop"
      style={{ '--library-visibility': visibility }}
      aria-hidden="true"
    >
      <div className="library-backdrop-mist" />
      <svg
        className="library-backdrop-svg"
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMax slice"
        fill="none"
      >
        <defs>
          <linearGradient id="librarySilhouetteGrad" x1="720" y1="60" x2="720" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B51226" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#1B1B1F" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0.98" />
          </linearGradient>
          <radialGradient id="sanctuaryDoorGlow" cx="50%" cy="80%" r="34%">
            <stop offset="0%" stopColor="#E02035" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#B51226" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#080808" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Distant Ruined Horizon */}
        <path
          d="M0 365 L240 356 L360 362 L495 344 L540 356 L900 356 L955 342 L1140 360 L1440 354 L1440 420 L0 420 Z"
          fill="#080808"
        />

        {/* Monumental Surviving Library Monolith */}
        <g>
          <polygon points="560,150 720,88 880,150" fill="url(#librarySilhouetteGrad)" />
          <rect x="548" y="150" width="344" height="14" fill="url(#librarySilhouetteGrad)" />
          <rect x="564" y="164" width="312" height="196" fill="url(#librarySilhouetteGrad)" />

          {/* Classical Vertical Pillars */}
          <rect x="584" y="172" width="14" height="184" fill="#080808" opacity="0.78" />
          <rect x="628" y="172" width="14" height="184" fill="#080808" opacity="0.78" />
          <rect x="798" y="172" width="14" height="184" fill="#080808" opacity="0.78" />
          <rect x="842" y="172" width="14" height="184" fill="#080808" opacity="0.78" />

          {/* Central Archway & Twin Doors */}
          <path d="M684 358 V238 C684 214 756 214 756 238 V358 Z" fill="url(#sanctuaryDoorGlow)" />
          <line x1="720" y1="224" x2="720" y2="358" stroke="#080808" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
