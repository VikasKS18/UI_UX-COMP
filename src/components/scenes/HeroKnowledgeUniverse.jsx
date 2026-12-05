import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './HeroKnowledgeUniverse.css';

export const HERO_UNIVERSE_BOOKS = [
  {
    id: 'literature',
    roman: 'TOMUS I',
    title: 'Literature',
    subtitle: 'Faded Verses & Epics',
    coverBg: 'linear-gradient(155deg, #4b2316 0%, #2a120b 65%, #160805 100%)',
    accent: '#f5cb78',
    rim: 'rgba(245, 203, 120, 0.72)',
    fragments: [
      {
        label: 'FRAGMENT I // HANDWRITTEN LETTER',
        sentence: 'A forgotten handwritten story slowly returns in trembling ink: “Remember the libraries that taught us to dream.”',
      },
      {
        label: 'FRAGMENT II // CHARRED EPIC',
        sentence: 'Half a poem survives along a burnt margin, speaking of travelers who carried songs across silent seas.',
      },
      {
        label: 'FRAGMENT III // FOLK MEMORY',
        sentence: 'Faded ink traces an ancestral bedtime tale told to children long before the cities fell quiet.',
      },
    ],
  },
  {
    id: 'science',
    roman: 'TOMUS II',
    title: 'Science',
    subtitle: 'Glowing Diagrams & Laws',
    coverBg: 'linear-gradient(155deg, #2b211a 0%, #171211 65%, #0b0807 100%)',
    accent: '#f5cb78',
    rim: 'rgba(245, 203, 120, 0.7)',
    fragments: [
      {
        label: 'FRAGMENT I // ATOMIC GEOMETRY',
        sentence: 'A faded scientific diagram begins glowing faintly across torn vellum, recalling how matter dances in hidden orbits.',
      },
      {
        label: 'FRAGMENT II // CELESTIAL EQUATION',
        sentence: 'Golden chalk lines trace a forgotten planetary arc measured from a ruined stone observatory.',
      },
      {
        label: 'FRAGMENT III // CELLULAR ATLAS',
        sentence: 'A delicate double helix emerges between water stains—humanity’s first map of living memory.',
      },
    ],
  },
  {
    id: 'history',
    roman: 'TOMUS III',
    title: 'History',
    subtitle: 'Submerged Civilizations',
    coverBg: 'linear-gradient(155deg, #442716 0%, #26150b 65%, #130a05 100%)',
    accent: '#f5cb78',
    rim: 'rgba(245, 203, 120, 0.72)',
    fragments: [
      {
        label: 'FRAGMENT I // SUNKEN CITADEL',
        sentence: 'An ancient civilization rises slowly out of damaged sepia ink, its stone colonnades catching forgotten morning light.',
      },
      {
        label: 'FRAGMENT II // TORN CARTOGRAPHY',
        sentence: 'Compass lines reappear along cracked margins, marking harbours and freedom marches once etched in stone.',
      },
      {
        label: 'FRAGMENT III // INDIAN CHRONICLE',
        sentence: 'Weathered palm-leaf lines whisper of ancient universities where scholars debated beneath open courtyards.',
      },
    ],
  },
  {
    id: 'art',
    roman: 'TOMUS IV',
    title: 'Art',
    subtitle: 'Returning Pigments',
    coverBg: 'linear-gradient(155deg, #471c19 0%, #270e0d 65%, #130606 100%)',
    accent: '#f5cb78',
    rim: 'rgba(245, 203, 120, 0.74)',
    fragments: [
      {
        label: 'FRAGMENT I // AWAKENING FRESCO',
        sentence: 'A forgotten painting gradually regains its crimson, ochre, and gold colours across cracked canvas.',
      },
      {
        label: 'FRAGMENT II // CHISEL STUDY',
        sentence: 'Charcoal proportions materialize on empty vellum—how trembling hands carved grace out of silent marble.',
      },
      {
        label: 'FRAGMENT III // SILVER NEGATIVE',
        sentence: 'A sunlit arch reveals itself through faded wash, preserving the quiet beauty of a lost street.',
      },
    ],
  },
  {
    id: 'music',
    roman: 'TOMUS V',
    title: 'Music',
    subtitle: 'Silent Staves & Notes',
    coverBg: 'linear-gradient(155deg, #3e1d19 0%, #230f0d 65%, #120605 100%)',
    accent: '#ffd784',
    rim: 'rgba(245, 203, 120, 0.72)',
    fragments: [
      {
        label: 'FRAGMENT I // AWAKENED MELODY',
        sentence: 'Forgotten musical notes ignite along weathered stave lines, echoing a gentle hymn of shared joy.',
      },
      {
        label: 'FRAGMENT II // TEMPLE FLUTE',
        sentence: 'An outline of carved bamboo and taut strings emerges, remembering how human breath once turned silence into song.',
      },
      {
        label: 'FRAGMENT III // RAGA ARCHIVE',
        sentence: 'Faint calligraphic intervals glow softly beside a torn margin marked for twilight gatherings.',
      },
    ],
  },
  {
    id: 'traditions',
    roman: 'TOMUS VI',
    title: 'Cultural Traditions',
    subtitle: 'Living Scripts & Lamps',
    coverBg: 'linear-gradient(155deg, #352717 0%, #1d150c 65%, #0e0a05 100%)',
    accent: '#f5cb78',
    rim: 'rgba(245, 203, 120, 0.72)',
    fragments: [
      {
        label: 'FRAGMENT I // FESTIVAL LAMP',
        sentence: 'A faded cultural illustration slowly comes alive as a small clay lamp kindles its golden flame.',
      },
      {
        label: 'FRAGMENT II // LIVING SCRIPTS',
        sentence: 'Vanished greetings shimmer back onto empty parchment—ಕನ್ನಡ, संस्कृतम्, தமிழ், हिन्दी—remembering how neighbors welcomed home.',
      },
      {
        label: 'FRAGMENT III // HANDLOOM WEAVE',
        sentence: 'Intricate geometric gold threads reappear bit by bit along the damaged border of an ancestral shawl.',
      },
    ],
  },
];

function BookCoverCrest({ id }) {
  switch (id) {
    case 'literature':
      return (
        <svg viewBox="0 0 72 72" fill="none" className="book-crest-svg" aria-hidden="true">
          <circle cx="36" cy="36" r="24" stroke="rgba(245,203,120,0.28)" strokeWidth="0.9" strokeDasharray="2 3" />
          <path
            d="M54 14 C40 18 28 32 22 50 L17 58 L25 53 C38 46 49 32 54 14 Z"
            fill="rgba(245,203,120,0.28)"
            stroke="#f7d388"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          <path d="M18 57 C28 45 40 31 52 16" stroke="#fff3cf" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M31 35 L25 32 M37 28 L31 25 M43 22 L38 20 M36 42 L42 44 M29 47 L35 49" stroke="#f5cb78" strokeWidth="1" strokeLinecap="round" />
          <path d="M14 60 Q28 63 48 56" stroke="#c92a3d" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 72 72" fill="none" className="book-crest-svg" aria-hidden="true">
          <ellipse cx="36" cy="36" rx="25" ry="9.5" transform="rotate(-32 36 36)" stroke="#f7d388" strokeWidth="1.35" />
          <ellipse cx="36" cy="36" rx="25" ry="9.5" transform="rotate(32 36 36)" stroke="#f5cb78" strokeWidth="1.35" />
          <ellipse cx="36" cy="36" rx="25" ry="9.5" transform="rotate(90 36 36)" stroke="rgba(201,42,61,0.85)" strokeWidth="1.25" />
          <circle cx="36" cy="36" r="5" fill="#fff2cf" stroke="#f5cb78" strokeWidth="1.2" />
          <circle cx="53" cy="24" r="2.3" fill="#f5cb78" />
          <circle cx="19" cy="48" r="2.3" fill="#f5cb78" />
          <circle cx="36" cy="12" r="2.2" fill="#e02035" />
        </svg>
      );
    case 'history':
      return (
        <svg viewBox="0 0 72 72" fill="none" className="book-crest-svg" aria-hidden="true">
          <line x1="20" y1="14" x2="52" y2="14" stroke="#f7d388" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="20" y1="58" x2="52" y2="58" stroke="#f7d388" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M24 15 C24 27 33 32 36 36 C33 40 24 45 24 57 H48 C48 45 39 40 36 36 C39 32 48 27 48 15 Z"
            fill="rgba(245,203,120,0.16)"
            stroke="#f5cb78"
            strokeWidth="1.45"
          />
          <path d="M29 24 H43 L36 33 Z" fill="rgba(245,203,120,0.65)" />
          <path d="M28 56 L36 47 L44 56 Z" fill="rgba(245,203,120,0.82)" />
          <line x1="36" y1="36" x2="36" y2="48" stroke="#fff2cf" strokeWidth="1.1" strokeDasharray="1.5 2" />
        </svg>
      );
    case 'art':
      return (
        <svg viewBox="0 0 72 72" fill="none" className="book-crest-svg" aria-hidden="true">
          <path
            d="M36 14 C21 14 13 24 14 37 C15 48 24 55 34 55 C40 55 42 51 40 47 C39 44 42 41 46 42 C53 43 58 38 58 31 C58 21 48 14 36 14 Z"
            fill="rgba(245,203,120,0.22)"
            stroke="#f7d388"
            strokeWidth="1.45"
          />
          <circle cx="25" cy="29" r="3" fill="#e02035" stroke="#f5cb78" strokeWidth="0.8" />
          <circle cx="34" cy="23" r="3" fill="#f5cb78" />
          <circle cx="45" cy="26" r="3" fill="#fff2cf" />
          <circle cx="24" cy="40" r="2.8" fill="#d98926" />
          <circle cx="48" cy="36" r="3.4" fill="#1b0d09" stroke="#f5cb78" strokeWidth="1" />
          <path d="M18 56 L54 18" stroke="#f7d388" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'music':
      return (
        <svg viewBox="0 0 72 72" fill="none" className="book-crest-svg" aria-hidden="true">
          <circle cx="36" cy="36" r="24" stroke="rgba(245,203,120,0.25)" strokeWidth="0.9" strokeDasharray="3 3" />
          <path d="M27 49 V20 L50 14 V43" stroke="#f7d388" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 27 L50 21" stroke="#f5cb78" strokeWidth="1.5" />
          <ellipse cx="22" cy="50" rx="6.5" ry="4.8" transform="rotate(-18 22 50)" fill="rgba(245,203,120,0.48)" stroke="#fff2cf" strokeWidth="1.2" />
          <ellipse cx="45" cy="44" rx="6.5" ry="4.8" transform="rotate(-18 45 44)" fill="rgba(245,203,120,0.48)" stroke="#fff2cf" strokeWidth="1.2" />
          <path d="M14 34 Q21 26 24 34 M52 32 Q58 24 61 32" stroke="rgba(224,32,53,0.75)" strokeWidth="1.15" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 72 72" fill="none" className="book-crest-svg" aria-hidden="true">
          <polygon points="36,13 58,26 14,26" fill="rgba(245,203,120,0.26)" stroke="#f7d388" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="16" y1="29" x2="56" y2="29" stroke="#f5cb78" strokeWidth="1.2" />
          <rect x="21" y="29" width="4.5" height="22" fill="rgba(245,203,120,0.34)" stroke="#f5cb78" strokeWidth="0.9" />
          <rect x="33.8" y="29" width="4.5" height="22" fill="rgba(245,203,120,0.34)" stroke="#f5cb78" strokeWidth="0.9" />
          <rect x="46.5" y="29" width="4.5" height="22" fill="rgba(245,203,120,0.34)" stroke="#f5cb78" strokeWidth="0.9" />
          <line x1="14" y1="52" x2="58" y2="52" stroke="#f7d388" strokeWidth="1.8" />
          <line x1="11" y1="56" x2="61" y2="56" stroke="#f5cb78" strokeWidth="1.4" />
          <circle cx="36" cy="21" r="2.4" fill="#fff2cf" />
        </svg>
      );
  }
}

function ForgottenMemoryIllustration({ id, emerged, fragmentIndex = 0 }) {
  const cls = `memory-frag-svg ${emerged ? 'memory-frag-svg--emerged' : ''}`;
  if (id === 'literature') {
    if (fragmentIndex === 1) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <path d="M24 96 Q70 74 112 96 T196 92" className="mem-ink-path" stroke="#6b1d23" strokeWidth="1.8" />
          <path d="M32 110 Q80 94 128 110 T188 106" className="mem-ink-path" stroke="#4b2e1b" strokeWidth="1.2" strokeDasharray="5 4" />
          <path d="M108 32 L134 78 H84 Z" fill="rgba(217,166,90,0.3)" stroke="#7b4c24" strokeWidth="1.3" />
          <line x1="108" y1="26" x2="108" y2="82" stroke="#5b3419" strokeWidth="1.5" />
          <circle cx="52" cy="40" r="10" fill="rgba(245,203,120,0.38)" stroke="#b97b24" strokeWidth="1.1" />
        </svg>
      );
    }
    if (fragmentIndex === 2) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <path d="M36 92 C58 58 84 48 110 54 C136 48 162 58 184 92" className="mem-ink-path" stroke="#5b3419" strokeWidth="1.6" />
          <circle cx="72" cy="36" r="3" fill="#b51226" />
          <circle cx="110" cy="24" r="4" fill="#d98926" className="mem-glow-core" />
          <circle cx="148" cy="38" r="3" fill="#b51226" />
          <path d="M44 108 H176" stroke="#7b4c24" strokeWidth="1.3" strokeDasharray="4 4" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
        <path
          d="M28 98 Q64 78 92 92 T154 78 T194 84"
          className="mem-ink-path"
          stroke="#6b1d23"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M34 52 H136 M34 68 H162 M34 114 H116"
          className="mem-ink-path"
          stroke="#4b2e1b"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <path
          d="M168 24 C150 38 142 64 136 92 L148 90 C162 66 174 42 186 24 Z"
          fill="rgba(217, 166, 90, 0.34)"
          stroke="#7b4c24"
          strokeWidth="1.2"
        />
      </svg>
    );
  }
  if (id === 'science') {
    if (fragmentIndex === 1) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <ellipse cx="110" cy="74" rx="74" ry="28" stroke="#b97b24" strokeWidth="1.4" strokeDasharray="5 4" />
          <circle cx="110" cy="74" r="11" fill="#d98926" className="mem-glow-core" />
          <circle cx="168" cy="58" r="5" fill="#b51226" />
          <circle cx="56" cy="86" r="4" fill="#6d4322" />
          <path d="M36 116 L110 34 L184 116" stroke="rgba(120,74,34,0.45)" strokeWidth="1.1" strokeDasharray="3 3" />
        </svg>
      );
    }
    if (fragmentIndex === 2) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <path d="M40 50 C76 22 104 118 140 50 C162 24 178 96 190 70" className="mem-glow-stroke" stroke="#b51226" strokeWidth="2" />
          <path d="M40 90 C76 118 104 22 140 90 C162 116 178 44 190 70" className="mem-glow-stroke" stroke="#b97b24" strokeWidth="2" />
          {[62, 92, 122, 152].map((x) => (
            <line key={x} x1={x} y1="52" x2={x} y2="88" stroke="rgba(92,58,30,0.48)" strokeWidth="1.2" />
          ))}
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
        <circle cx="110" cy="70" r="42" stroke="rgba(120, 74, 34, 0.45)" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="110" cy="70" rx="54" ry="18" transform="rotate(-22 110 70)" className="mem-glow-stroke" stroke="#b51226" strokeWidth="1.6" />
        <ellipse cx="110" cy="70" rx="54" ry="18" transform="rotate(24 110 70)" className="mem-glow-stroke" stroke="#b97b24" strokeWidth="1.5" />
        <circle cx="110" cy="70" r="7" fill="#d98926" className="mem-glow-core" />
        <circle cx="152" cy="52" r="3" fill="#b51226" />
      </svg>
    );
  }
  if (id === 'history') {
    if (fragmentIndex === 1) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <circle cx="110" cy="70" r="42" stroke="#5b371b" strokeWidth="1.4" strokeDasharray="4 3" />
          <polygon points="110,24 118,62 156,70 118,78 110,116 102,78 64,70 102,62" fill="rgba(181,18,38,0.22)" stroke="#7d4f28" strokeWidth="1.3" />
          <circle cx="110" cy="70" r="5" fill="#d98926" />
        </svg>
      );
    }
    if (fragmentIndex === 2) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <rect x="34" y="42" width="152" height="56" rx="22" fill="rgba(217,166,90,0.22)" stroke="#6d4322" strokeWidth="1.4" />
          <path d="M52 62 H166 M52 76 H148 M52 88 H126" className="mem-ink-path" stroke="#5b371b" strokeWidth="1.4" />
          <circle cx="44" cy="70" r="3" fill="#b51226" />
          <circle cx="176" cy="70" r="3" fill="#b51226" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
        <polygon points="52,48 110,22 168,48" fill="rgba(130, 82, 42, 0.22)" stroke="#5b371b" strokeWidth="1.4" />
        {[66, 92, 128, 154].map((px) => (
          <rect key={px} x={px - 4} y="52" width="8" height="58" fill="rgba(110, 70, 38, 0.25)" stroke="#6d4322" strokeWidth="1.1" />
        ))}
        <path d="M26 116 Q110 104 194 116" stroke="#7d4f28" strokeWidth="1.4" />
        <circle cx="110" cy="36" r="5" fill="#b51226" opacity="0.7" />
      </svg>
    );
  }
  if (id === 'art') {
    if (fragmentIndex === 1) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <path d="M74 114 L82 64 C84 36 136 36 138 64 L146 114 Z" fill="rgba(143,36,44,0.16)" stroke="#5e3a1d" strokeWidth="1.5" />
          <circle cx="110" cy="36" r="14" stroke="#7b4c24" strokeWidth="1.4" />
          <line x1="56" y1="115" x2="164" y2="115" stroke="#5e3a1d" strokeWidth="1.8" />
        </svg>
      );
    }
    if (fragmentIndex === 2) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <path d="M52 116 V60 C52 24 168 24 168 60 V116" fill="rgba(217,147,44,0.18)" stroke="#5e3a1d" strokeWidth="1.6" />
          <path d="M76 116 V68 C76 42 144 42 144 68 V116" stroke="#8f242c" strokeWidth="1.3" />
          <circle cx="110" cy="72" r="10" className="mem-pigment-sun" fill="#d9932c" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
        <rect x="40" y="18" width="140" height="104" rx="2" fill="rgba(90, 56, 30, 0.12)" stroke="#5e3a1d" strokeWidth="1.4" />
        <circle cx="140" cy="48" r="14" className="mem-pigment-sun" fill="#d9932c" />
        <path d="M46 116 L84 68 L116 94 L144 64 L174 116 Z" className="mem-pigment-mountain" fill="#8f242c" stroke="#4d2b16" strokeWidth="1.1" />
        <path d="M52 106 Q110 88 168 108" className="mem-pigment-river" stroke="#225847" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'music') {
    if (fragmentIndex === 1) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <rect x="36" y="64" width="148" height="10" rx="5" fill="rgba(217,166,90,0.4)" stroke="#6d4322" strokeWidth="1.4" />
          {[64, 86, 108, 130, 152].map((cx) => (
            <circle key={cx} cx={cx} cy="69" r="2.2" fill="#4b2816" />
          ))}
          <path d="M48 44 Q110 20 172 44" className="mem-glow-stroke" stroke="#b97b24" strokeWidth="1.6" strokeDasharray="4 4" />
        </svg>
      );
    }
    if (fragmentIndex === 2) {
      return (
        <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
          <path d="M24 72 Q58 30 92 72 T160 72 T196 72" className="mem-glow-stroke" stroke="#8b1c26" strokeWidth="2.2" />
          <path d="M24 72 Q58 112 92 72 T160 72 T196 72" className="mem-glow-stroke" stroke="#b97b24" strokeWidth="1.5" strokeDasharray="4 3" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
        {[42, 56, 70, 84, 98].map((y) => (
          <line key={y} x1="26" y1={y} x2="194" y2={y} stroke="rgba(92, 58, 30, 0.42)" strokeWidth="1" />
        ))}
        <path d="M72 90 V34 L124 24 V78" className="mem-glow-stroke" stroke="#8b1c26" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="66" cy="92" r="6.5" fill="#c92a3d" stroke="#f5cb78" strokeWidth="1" />
        <circle cx="118" cy="80" r="6.5" fill="#c92a3d" stroke="#f5cb78" strokeWidth="1" />
        <path d="M144 68 Q162 42 180 68 T198 68" className="mem-glow-stroke" stroke="#b97b24" strokeWidth="1.8" />
      </svg>
    );
  }
  if (fragmentIndex === 1) {
    return (
      <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
        <rect x="34" y="24" width="152" height="92" rx="3" fill="rgba(217,166,90,0.16)" stroke="#7b4c24" strokeWidth="1.3" />
        <text x="110" y="58" textAnchor="middle" fill="#6b1d23" fontFamily="'Noto Sans Kannada', 'Noto Sans Devanagari', serif" fontSize="14">
          ಕನ್ನಡ • संस्कृतम्
        </text>
        <text x="110" y="88" textAnchor="middle" fill="#5e2a1b" fontFamily="'Noto Sans Tamil', 'Noto Sans Devanagari', serif" fontSize="14">
          தமிழ் • हिन्दी
        </text>
      </svg>
    );
  }
  if (fragmentIndex === 2) {
    return (
      <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
        <polygon points="110,24 166,70 110,116 54,70" fill="rgba(181,18,38,0.15)" stroke="#8b1c26" strokeWidth="1.5" />
        <polygon points="110,40 144,70 110,100 76,70" fill="rgba(217,166,90,0.28)" stroke="#b97b24" strokeWidth="1.3" />
        <circle cx="110" cy="70" r="6" fill="#d98926" className="mem-glow-core" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 140" fill="none" className={cls} aria-hidden="true">
      <path d="M62 96 Q110 122 158 96 Q136 82 110 84 Q84 82 62 96 Z" fill="#5e321a" stroke="#b97b24" strokeWidth="1.3" />
      <path d="M110 34 C122 50 126 66 110 82 C94 66 98 50 110 34 Z" className="mem-flame" fill="#e69a2e" />
      <circle cx="110" cy="60" r="24" stroke="#b51226" strokeOpacity="0.45" strokeDasharray="3 4" />
      <text x="110" y="25" textAnchor="middle" fill="#5e2a1b" fontFamily="'Noto Sans Kannada', 'Noto Sans Devanagari', serif" fontSize="11">
        ಕನ್ನಡ • संस्कृतम् • தமிழ்
      </text>
    </svg>
  );
}

function normalizeSignedDeg(deg) {
  let d = ((deg % 360) + 360) % 360;
  if (d > 180) d -= 360;
  return d;
}

export function HeroKnowledgeUniverse({ visible = true, onReadingChange, onBookClosed }) {
  const tier = useResponsiveTier();
  const reducedMotion = useReducedMotion();
  const { playLibraryPage, playLibraryRestore } = useCinematicMusic();

  const stageRef = useRef(null);
  const rotDegRef = useRef(0);
  const velRef = useRef(0);
  const rafRef = useRef(null);
  const hoveringRef = useRef(false);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    moved: 0,
    horizontalLocked: false,
  });

  const [rotationDeg, setRotationDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Selected 3D Book Reader state with Forgotten Memory Emergence
  const [openedBook, setOpenedBook] = useState(null);
  const [coverOpen, setCoverOpen] = useState(false);
  const [fragmentIndex, setFragmentIndex] = useState(0);
  const [memoryEmerged, setMemoryEmerged] = useState(false);
  const [closingParticle, setClosingParticle] = useState(false);
  const [leafTurnKey, setLeafTurnKey] = useState(0);
  const [turnDirection, setTurnDirection] = useState('next');

  const openTimerRef = useRef(null);
  const emergeTimerRef = useRef(null);
  const closeTimerRef = useRef(null);

  const ringRadius = tier === 'mobile' ? 148 : tier === 'tablet' ? 285 : 390;

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current);
    if (emergeTimerRef.current) window.clearTimeout(emergeTimerRef.current);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
  }, []);

  // Continuous gentle 360° circular orbit around the seated person + interactive inertia
  useEffect(() => {
    if (!visible || reducedMotion || openedBook) return undefined;

    let animId = null;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;

      if (!dragRef.current.active) {
        if (Math.abs(velRef.current) > 0.02) {
          rotDegRef.current += velRef.current;
          velRef.current *= 0.92;
          setRotationDeg(rotDegRef.current);
        } else if (!hoveringRef.current) {
          velRef.current = 0;
          // Slow, graceful ambient circular rotation (~72s per full 360° orbit)
          rotDegRef.current += (dt / 16.67) * 0.082;
          setRotationDeg(rotDegRef.current);
        }
      }

      animId = window.requestAnimationFrame(loop);
    };

    animId = window.requestAnimationFrame(loop);
    return () => {
      if (animId !== null) window.cancelAnimationFrame(animId);
    };
  }, [openedBook, reducedMotion, visible]);

  const ensureInertiaLoop = useCallback(() => {
    // Handled continuously by orbit rAF when not paused/reading
  }, []);

  useEffect(() => {
    if (onReadingChange) {
      onReadingChange(openedBook ? openedBook.id : null);
    }
  }, [onReadingChange, openedBook]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      clearTimers();
    };
  }, [clearTimers]);

  const handlePointerDown = (e) => {
    if (!visible || openedBook) return;

    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      moved: 0,
      horizontalLocked: false,
    };
    velRef.current = 0;
    setIsDragging(true);
  };

  useEffect(() => {
    const onPointerMove = (e) => {
      const st = dragRef.current;
      if (!st.active || st.pointerId !== e.pointerId) return;

      const dxTotal = e.clientX - st.startX;
      const dyTotal = e.clientY - st.startY;
      const dx = e.clientX - st.lastX;
      st.lastX = e.clientX;
      st.moved = Math.max(st.moved, Math.hypot(dxTotal, dyTotal));

      if (!st.horizontalLocked) {
        if (Math.abs(dxTotal) > 10 && Math.abs(dxTotal) > Math.abs(dyTotal) * 1.3) {
          st.horizontalLocked = true;
        } else if (Math.abs(dyTotal) > 10 && Math.abs(dyTotal) >= Math.abs(dxTotal)) {
          st.active = false;
          setIsDragging(false);
          return;
        }
      }

      if (st.horizontalLocked || e.pointerType === 'mouse') {
        const degDelta = dx * (tier === 'mobile' ? 0.34 : 0.28);
        rotDegRef.current += degDelta;
        velRef.current = degDelta * 0.85;
        setRotationDeg(rotDegRef.current);
      }
    };

    const onPointerUp = (e) => {
      const st = dragRef.current;
      if (!st.active || st.pointerId !== e.pointerId) return;
      st.active = false;
      setIsDragging(false);
      ensureInertiaLoop();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [ensureInertiaLoop, tier]);

  // Prevent accidental page scroll during confirmed horizontal drag; preserve normal vertical scrolling outside
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const onTouchMove = (e) => {
      if (dragRef.current.horizontalLocked && !openedBook) {
        e.preventDefault();
      }
    };

    const onWheel = (e) => {
      if (!visible || openedBook) return;
      const isHorizontalWheel = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontalWheel) return;
      e.preventDefault();
      const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const deg = Math.max(-18, Math.min(18, -raw * 0.14));
      rotDegRef.current += deg;
      velRef.current = deg * 0.55;
      setRotationDeg(rotDegRef.current);
      ensureInertiaLoop();
    };

    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('wheel', onWheel);
    };
  }, [ensureInertiaLoop, openedBook, visible]);

  const scheduleMemoryEmergence = useCallback(
    (bookId, delayMs = 440) => {
      if (emergeTimerRef.current) window.clearTimeout(emergeTimerRef.current);
      setMemoryEmerged(false);
      emergeTimerRef.current = window.setTimeout(
        () => {
          setMemoryEmerged(true);
          if (bookId === 'music') {
            playLibraryRestore();
          }
        },
        reducedMotion ? 20 : delayMs
      );
    },
    [playLibraryRestore, reducedMotion]
  );

  const handleOpenBook = useCallback(
    (book, idx) => {
      if (dragRef.current.moved > 7 || !visible || closingParticle) return;
      clearTimers();

      // Rotate selected book smoothly front-facing toward the camera
      const baseAngle = idx * 60;
      const currentSigned = normalizeSignedDeg(baseAngle + rotDegRef.current);
      const targetRot = rotDegRef.current - currentSigned;
      rotDegRef.current = targetRot;
      velRef.current = 0;
      setRotationDeg(targetRot);

      playLibraryPage();
      setClosingParticle(false);
      setOpenedBook(book);
      setFragmentIndex(0);
      setCoverOpen(false);
      setMemoryEmerged(false);
      setLeafTurnKey((k) => k + 1);

      openTimerRef.current = window.setTimeout(
        () => {
          setCoverOpen(true);
          scheduleMemoryEmergence(book.id, 240);
        },
        reducedMotion ? 20 : 180
      );
    },
    [clearTimers, closingParticle, playLibraryPage, reducedMotion, scheduleMemoryEmergence, visible]
  );

  const handleTurnPage = useCallback(
    (delta) => {
      if (!openedBook || closingParticle) return;
      const total = openedBook.fragments.length;
      const nextIdx = (fragmentIndex + delta + total) % total;
      playLibraryPage();
      setTurnDirection(delta < 0 ? 'prev' : 'next');
      setFragmentIndex(nextIdx);
      setLeafTurnKey((k) => k + 1);
      scheduleMemoryEmergence(openedBook.id, 130);
    },
    [closingParticle, fragmentIndex, openedBook, playLibraryPage, scheduleMemoryEmergence]
  );

  // Close book cleanly and return immediately back to the library
  const handleCloseBook = useCallback(() => {
    if (!openedBook || closingParticle) return;
    const closingBook = openedBook;
    clearTimers();
    playLibraryPage();
    setClosingParticle(true);
    setMemoryEmerged(false);
    setCoverOpen(false);

    closeTimerRef.current = window.setTimeout(
      () => {
        setClosingParticle(false);
        setOpenedBook(null);
        if (onBookClosed) {
          onBookClosed(closingBook);
        }
      },
      reducedMotion ? 10 : 320
    );
  }, [clearTimers, closingParticle, onBookClosed, openedBook, playLibraryPage, reducedMotion]);

  useEffect(() => {
    if (!openedBook) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleCloseBook();
      if (e.key === 'ArrowLeft') handleTurnPage(-1);
      if (e.key === 'ArrowRight') handleTurnPage(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCloseBook, handleTurnPage, openedBook]);

  const currentFragment = openedBook ? openedBook.fragments[fragmentIndex] : null;

  return (
    <div
      ref={stageRef}
      className={`hero-universe-shell hero-universe-shell--orbit ${visible ? 'hero-universe-shell--visible' : ''} ${
        isDragging ? 'hero-universe-shell--dragging' : ''
      } ${openedBook ? 'hero-universe-shell--reading' : ''}`}
      onPointerDown={handlePointerDown}
    >
      {/* 3D Perspective Orbit Ring Surrounding Seated Scholar */}
      <div className="universe-perspective-stage">
        {/* Glowing Golden Orbital Rings & Celestial Trails Surrounding Central Reading Area */}
        <svg
          className="universe-orbit-rings"
          viewBox="0 0 1000 380"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="orbitGoldMain" x1="0" y1="190" x2="1000" y2="190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(245, 203, 120, 0.08)" />
              <stop offset="25%" stopColor="rgba(245, 203, 120, 0.56)" />
              <stop offset="50%" stopColor="rgba(255, 236, 179, 0.92)" />
              <stop offset="75%" stopColor="rgba(245, 203, 120, 0.56)" />
              <stop offset="100%" stopColor="rgba(245, 203, 120, 0.08)" />
            </linearGradient>
          </defs>
          <ellipse cx="500" cy="204" rx="442" ry="126" stroke="url(#orbitGoldMain)" strokeWidth="1.6" />
          <ellipse
            cx="500"
            cy="204"
            rx="468"
            ry="136"
            stroke="rgba(245, 203, 120, 0.24)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <ellipse
            cx="500"
            cy="192"
            rx="380"
            ry="104"
            transform="rotate(-5 500 192)"
            stroke="rgba(217, 166, 90, 0.26)"
            strokeWidth="1"
          />
          <circle cx="106" cy="176" r="2.8" fill="#fff4d1" className="orbit-trail-spark" />
          <circle cx="288" cy="310" r="2.4" fill="#f5cb78" className="orbit-trail-spark orbit-trail-spark--2" />
          <circle cx="718" cy="312" r="2.8" fill="#fff4d1" className="orbit-trail-spark" />
          <circle cx="894" cy="184" r="2.4" fill="#f5cb78" className="orbit-trail-spark orbit-trail-spark--2" />
          <circle cx="500" cy="78" r="2.2" fill="#f5cb78" className="orbit-trail-spark" />
        </svg>

        <div className="universe-ring">
          {HERO_UNIVERSE_BOOKS.map((book, idx) => {
            const angle = normalizeSignedDeg(idx * 60 + rotationDeg);
            const absAngle = Math.abs(angle);
            const depthNorm = Math.max(0, 1 - absAngle / 180);
            const isFront = absAngle < 32;
            const slotScale = (0.82 + depthNorm * 0.24).toFixed(3);
            const opacity = (0.42 + depthNorm * 0.58).toFixed(3);
            const blurPx =
              tier !== 'mobile' && absAngle > 122 ? ((absAngle - 122) / 58) * 1.3 : 0;

            return (
              <div
                key={book.id}
                className={`universe-book-slot ${isFront ? 'universe-book-slot--front' : ''}`}
                style={{
                  transform: `rotateY(${angle.toFixed(2)}deg) translateZ(${ringRadius}px) rotateX(15deg) scale(${slotScale})`,
                  zIndex: Math.round(depthNorm * 100),
                  opacity,
                }}
                onMouseEnter={() => {
                  hoveringRef.current = true;
                }}
                onMouseLeave={() => {
                  hoveringRef.current = false;
                }}
              >
                <button
                  type="button"
                  className="universe-antique-book"
                  style={{
                    '--book-cover-bg': book.coverBg,
                    '--book-accent': book.accent,
                    '--book-rim': book.rim,
                    '--book-bob-delay': `${(idx * 0.55).toFixed(2)}s`,
                    filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : 'none',
                  }}
                  onClick={() => handleOpenBook(book, idx)}
                  tabIndex={!openedBook ? 0 : -1}
                  aria-label={`Open antique book: ${book.title}`}
                >
                  <span className="book-spine" aria-hidden="true" />
                  <span className="book-pages-edge" aria-hidden="true" />
                  <span className="book-pages-bottom" aria-hidden="true" />
                  <span className="book-cover-face">
                    <span className="book-corner-border" aria-hidden="true" />
                    <span className="book-filigree book-filigree--tl" aria-hidden="true" />
                    <span className="book-filigree book-filigree--tr" aria-hidden="true" />
                    <span className="book-filigree book-filigree--bl" aria-hidden="true" />
                    <span className="book-filigree book-filigree--br" aria-hidden="true" />
                    <span className="book-vol-label">{book.roman}</span>
                    <BookCoverCrest id={book.id} />
                    <span className="book-cover-title">{book.title}</span>
                    <span className="book-cover-sub">{book.subtitle}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3D Opening Forgotten-Memory Book Reader (Portaled to body so page never overlaps library headings) */}
      {openedBook &&
        currentFragment &&
        createPortal(
          <div
            className={`book-reader-backdrop ${closingParticle ? 'book-reader-backdrop--closing' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="opened-book-heading"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleCloseBook();
            }}
          >
            <div className={`book-reader-stage ${coverOpen ? 'book-reader-stage--open' : ''}`}>
              <div className="codex-stage-topbar">
                <span className="codex-stage-title">
                  {openedBook.roman} // {openedBook.title}
                </span>
                <button
                  type="button"
                  className="codex-floating-close-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCloseBook();
                  }}
                  aria-label="Close book and return to library"
                >
                  ✕ Close Book
                </button>
              </div>

              <div
                className={`book-3d-codex ${closingParticle ? 'book-3d-codex--fading' : ''}`}
                style={{
                  '--book-cover-bg': openedBook.coverBg,
                  '--book-accent': openedBook.accent,
                  '--book-rim': openedBook.rim,
                }}
              >
                {/* Luminous Particle Orb Released When Memory Fades on Close */}
                {closingParticle && <div className="codex-closing-orb" aria-hidden="true" />}

                {/* Left Damaged & Mostly Empty Parchment Page (Gradual Forgotten Illustration Reveal) */}
                <div className="codex-spread-left">
                  <div className="codex-parchment-page codex-parchment-page--left codex-parchment-damaged">
                    <span className="parchment-burn-corner parchment-burn-corner--tl" aria-hidden="true" />
                    <span className="parchment-burn-corner parchment-burn-corner--bl" aria-hidden="true" />
                    <div className="codex-page-inner">
                      <div className="codex-left-top">
                        <span className="codex-vol-badge">
                          {openedBook.roman} // {openedBook.title}
                        </span>
                      </div>

                      <div className={`codex-memory-canvas ${memoryEmerged ? 'codex-memory-canvas--visible' : ''}`}>
                        <ForgottenMemoryIllustration
                          id={openedBook.id}
                          emerged={memoryEmerged}
                          fragmentIndex={fragmentIndex}
                        />
                      </div>

                      <div className="codex-left-actions">
                        <button
                          type="button"
                          className="codex-close-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleCloseBook();
                          }}
                        >
                          ← Close Book
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Damaged Parchment Page (Mostly Blank + One Short Forgotten Memory Sentence) */}
                <div className="codex-spread-right">
                  <div className="codex-parchment-page codex-parchment-page--right codex-parchment-damaged">
                    <span className="parchment-burn-corner parchment-burn-corner--tr" aria-hidden="true" />
                    <span className="parchment-burn-corner parchment-burn-corner--br" aria-hidden="true" />
                    <div
                      key={leafTurnKey}
                      className={`codex-turning-leaf codex-turning-leaf--${turnDirection}`}
                      aria-hidden="true"
                    />

                    <div className="codex-page-inner">
                      <h2 id="opened-book-heading" className="codex-fragment-heading">
                        {currentFragment.label}
                      </h2>

                      <div className={`codex-fragment-body ${memoryEmerged ? 'codex-fragment-body--visible' : ''}`}>
                        <p className="codex-fragment-sentence">{currentFragment.sentence}</p>
                      </div>

                      <div className="codex-page-turn-bar">
                        <button
                          type="button"
                          className="codex-turn-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTurnPage(-1);
                          }}
                          aria-label="Previous page in book"
                        >
                          ← Prev Page
                        </button>
                        <span className="codex-page-count">
                          PAGE {fragmentIndex + 1} / {openedBook.fragments.length}
                        </span>
                        <button
                          type="button"
                          className="codex-turn-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleTurnPage(1);
                          }}
                          aria-label="Next page in book"
                        >
                          Next Page →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hinged 3D Antique Cover */}
                <div className="codex-hinged-cover" aria-hidden="true">
                  <div className="codex-cover-front">
                    <span className="book-corner-border" />
                    <span className="book-vol-label">{openedBook.roman}</span>
                    <BookCoverCrest id={openedBook.id} />
                    <span className="codex-front-title">{openedBook.title}</span>
                    <span className="codex-front-sub">{openedBook.subtitle}</span>
                  </div>
                  <div className="codex-cover-back-marbled" />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
