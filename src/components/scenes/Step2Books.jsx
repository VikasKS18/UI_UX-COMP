import { memo, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './Step2Books.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Curated multi-depth floating library artifacts (no rectangular cards).
 * All visible books carry titles, highlighted silhouettes, and can be popped by the visitor.
 */
const LIBRARY_ARTIFACTS = [
  {
    id: 'focal-open',
    type: 'open-folio',
    depth: 'near',
    x: 68,
    y: 42,
    mx: 51,
    my: 60,
    rot: -6,
    scale: 1.24,
    dissolveAt: 0.27,
    focal: true,
    mobileVisible: true,
    title: 'Chronicle of Origins',
    excerpt: '“Before the silence, every memory had a name written in ink.”',
  },
  {
    id: 'tome-1',
    type: 'closed-tome',
    depth: 'near',
    x: 83,
    y: 22,
    mx: 82,
    my: 59,
    rot: 11,
    scale: 1.1,
    dissolveAt: 0.34,
    mobileVisible: true,
    title: 'Atlas of Lost Cities',
    excerpt: '“Streets of marble and lantern light, mapped on fragile parchment.”',
  },
  {
    id: 'scroll-1',
    type: 'manuscript',
    depth: 'mid',
    x: 54,
    y: 20,
    mx: 81,
    my: 78,
    rot: -9,
    scale: 0.94,
    dissolveAt: 0.39,
    mobileVisible: true,
    title: 'Letters Before Silence',
    excerpt: '“We wrote so those after us would never walk blindly.”',
  },
  {
    id: 'tome-2',
    type: 'closed-tome',
    depth: 'mid',
    x: 84,
    y: 67,
    mx: 20,
    my: 78,
    rot: -14,
    scale: 0.92,
    dissolveAt: 0.44,
    mobileVisible: true,
    title: 'Book of Distant Shores',
    excerpt: '“Oceans crossed by starlight, remembered in fading margins.”',
  },
  {
    id: 'folio-2',
    type: 'open-folio',
    depth: 'mid',
    x: 50,
    y: 68,
    mx: 51,
    my: 80,
    rot: 8,
    scale: 0.9,
    dissolveAt: 0.49,
    mobileVisible: true,
    title: 'The Celestial Almanac',
    excerpt: '“Constellations named by watchers who trusted tomorrow.”',
  },
  {
    id: 'page-1',
    type: 'loose-page',
    depth: 'near',
    x: 64,
    y: 79,
    mx: 80,
    my: 27,
    rot: 16,
    scale: 1.05,
    dissolveAt: 0.53,
    mobileVisible: false,
    title: 'Fragment of Dawn',
    excerpt: '“A single page held the warmth of an entire century.”',
  },
  {
    id: 'tome-3',
    type: 'closed-tome',
    depth: 'far',
    x: 73,
    y: 12,
    mx: 36,
    my: 25,
    rot: -16,
    scale: 0.68,
    dissolveAt: 0.58,
    mobileVisible: false,
    title: 'The Elder Archive',
    excerpt: '“Wisdom gathered across generations, unbound by time.”',
  },
  {
    id: 'folio-3',
    type: 'open-folio',
    depth: 'near',
    x: 16,
    y: 15,
    mx: 19,
    my: 59,
    rot: 9,
    scale: 1.02,
    dissolveAt: 0.62,
    mobileVisible: true,
    title: 'Book of Stars',
    excerpt: '“Every constellation was once a story told aloud.”',
  },
  {
    id: 'scroll-2',
    type: 'manuscript',
    depth: 'mid',
    x: 34,
    y: 15,
    mx: 56,
    my: 78,
    rot: 12,
    scale: 0.88,
    dissolveAt: 0.66,
    mobileVisible: false,
    title: 'Scroll of Memory',
    excerpt: '“Hold onto the words, even as the ink grows pale.”',
  },
  {
    id: 'tome-4',
    type: 'closed-tome',
    depth: 'mid',
    x: 59,
    y: 53,
    mx: 44,
    my: 82,
    rot: 7,
    scale: 0.86,
    dissolveAt: 0.69,
    mobileVisible: false,
    title: 'Compendium of Voices',
    excerpt: '“Poets and philosophers speaking through quiet pages.”',
  },
  {
    id: 'tome-5',
    type: 'closed-tome',
    depth: 'far',
    x: 42,
    y: 79,
    mx: 62,
    my: 14,
    rot: -12,
    scale: 0.66,
    dissolveAt: 0.72,
    mobileVisible: false,
    title: 'Songs of the Valley',
    excerpt: '“Melodies translated into quiet handwritten verse.”',
  },
  {
    id: 'folio-4',
    type: 'open-folio',
    depth: 'far',
    x: 88,
    y: 42,
    mx: 78,
    my: 69,
    rot: -8,
    scale: 0.7,
    dissolveAt: 0.75,
    mobileVisible: false,
    title: 'The Library Ledger',
    excerpt: '“A record of every volume humanity ever dared to dream.”',
  },
  {
    id: 'tome-6',
    type: 'closed-tome',
    depth: 'far',
    x: 24,
    y: 82,
    mx: 20,
    my: 84,
    rot: 14,
    scale: 0.65,
    dissolveAt: 0.77,
    mobileVisible: false,
    title: 'Echoes of Yesterday',
    excerpt: '“Stories remembered long after their authors were gone.”',
  },
  {
    id: 'scroll-3',
    type: 'manuscript',
    depth: 'far',
    x: 66,
    y: 28,
    mx: 50,
    my: 24,
    rot: -6,
    scale: 0.7,
    dissolveAt: 0.79,
    mobileVisible: false,
    title: 'Ancient Cartography',
    excerpt: '“Lines drawn across continents now lost beneath rising tides.”',
  },
  {
    id: 'page-2',
    type: 'loose-page',
    depth: 'mid',
    x: 78,
    y: 53,
    mx: 72,
    my: 82,
    rot: -18,
    scale: 0.85,
    dissolveAt: 0.81,
    mobileVisible: true,
    title: 'Hymns of Dusk',
    excerpt: '“Even fading letters still glow before they disappear.”',
  },
  {
    id: 'linger-page-1',
    type: 'loose-page',
    depth: 'mid',
    x: 66,
    y: 35,
    mx: 78,
    my: 51,
    rot: 11,
    scale: 0.94,
    dissolveAt: 1.2,
    linger: true,
    mobileVisible: true,
    title: 'The Last Unread Page',
    excerpt: '“One final sentence remained—waiting to be remembered.”',
  },
  {
    id: 'linger-page-2',
    type: 'loose-page',
    depth: 'far',
    x: 82,
    y: 61,
    mx: 30,
    my: 75,
    rot: -14,
    scale: 0.78,
    dissolveAt: 1.2,
    linger: true,
    mobileVisible: true,
    title: 'Solitary Verse',
    excerpt: '“When the books are gone, only the memory of reading endures.”',
  },
];

const BookArtifactSVG = memo(function BookArtifactSVG({ type, id = 'book' }) {
  const uid = useId();

  if (type === 'open-folio') {
    const coverGrad = `${uid}-open-cover`;
    const leftLeaf = `${uid}-open-l`;
    const rightLeaf = `${uid}-open-r`;
    const spineShadow = `${uid}-open-gutter`;
    return (
      <svg className="book-svg" viewBox="0 0 180 124" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={coverGrad} x1="10" y1="20" x2="170" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3a1914" />
            <stop offset="50%" stopColor="#200d0a" />
            <stop offset="100%" stopColor="#120706" />
          </linearGradient>
          <linearGradient id={leftLeaf} x1="14" y1="24" x2="90" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cfb684" />
            <stop offset="45%" stopColor="#eee0bf" />
            <stop offset="88%" stopColor="#dfd0ab" />
            <stop offset="100%" stopColor="#9f824e" />
          </linearGradient>
          <linearGradient id={rightLeaf} x1="90" y1="24" x2="166" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9a7d4a" />
            <stop offset="14%" stopColor="#e5d5ae" />
            <stop offset="58%" stopColor="#f3e7c8" />
            <stop offset="100%" stopColor="#c9ad79" />
          </linearGradient>
          <linearGradient id={spineShadow} x1="82" y1="60" x2="98" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(36,18,10,0)" />
            <stop offset="50%" stopColor="rgba(24,10,6,0.62)" />
            <stop offset="100%" stopColor="rgba(36,18,10,0)" />
          </linearGradient>
        </defs>

        {/* Aged dark leather outer hardcover boards & brass corner mounts */}
        <path
          d="M90 25 C64 13 22 14 7 26 L5 107 C28 96 64 96 90 110 C116 96 152 96 175 107 L173 26 C158 14 116 13 90 25 Z"
          fill={`url(#${coverGrad})`}
          stroke="rgba(217, 166, 90, 0.55)"
          strokeWidth="1.2"
        />
        <path d="M8 29 L16 25 M172 29 L164 25 M6 105 L14 101 M174 105 L166 101" stroke="#c89a54" strokeWidth="1.6" strokeLinecap="round" />

        {/* Stacked under-page thickness steps (left & right blocks) */}
        <path
          d="M90 28 C66 16 26 17 11 28 L10 102 C31 92 66 92 90 105 C114 92 149 92 170 102 L169 28 C154 17 114 16 90 28 Z"
          fill="#9f824e"
          stroke="rgba(68, 42, 18, 0.7)"
          strokeWidth="0.7"
        />
        <path
          d="M90 28 C66 17 28 18 13 29 L13 99 C33 89 66 89 90 102 C114 89 147 89 167 99 L167 29 C152 18 114 17 90 28 Z"
          fill="#c4a772"
          stroke="rgba(82, 52, 24, 0.55)"
          strokeWidth="0.6"
        />
        <path
          d="M90 29 C67 18 30 19 15 30 L15 96 C35 86 67 86 90 99 C113 86 145 86 165 96 L165 30 C150 19 113 18 90 29 Z"
          fill="#d9c293"
        />

        {/* Upper curved aged parchment left leaf + slight dog-ear fold */}
        <path
          d="M90 29 C67 18 32 19 17 30 L17 93 C36 84 67 84 90 97 Z"
          fill={`url(#${leftLeaf})`}
          stroke="rgba(122, 86, 44, 0.55)"
          strokeWidth="0.65"
        />
        {/* Upper curved aged parchment right leaf + curled fore-edge corner */}
        <path
          d="M90 29 C113 18 148 19 163 30 L163 87 L154 94 C135 85 112 85 90 97 Z"
          fill={`url(#${rightLeaf})`}
          stroke="rgba(122, 86, 44, 0.55)"
          strokeWidth="0.65"
        />
        <path d="M154 94 L156 85 L163 87 Z" fill="#bfa16a" stroke="rgba(96, 62, 28, 0.6)" strokeWidth="0.5" />

        {/* Central deep gutter fold shadow */}
        <rect x="82" y="27" width="16" height="71" fill={`url(#${spineShadow})`} />
        <line x1="90" y1="29" x2="90" y2="98" stroke="#533219" strokeWidth="1" />

        {/* Aged foxing spots & subtle paper wear scratches */}
        <circle cx="34" cy="40" r="6" fill="rgba(130, 82, 34, 0.14)" />
        <circle cx="144" cy="76" r="7" fill="rgba(122, 74, 30, 0.13)" />

        {/* Antique handwritten script lines & crimson illuminated initial */}
        <rect x="26" y="38" width="9" height="10" rx="1" fill="rgba(181, 18, 38, 0.25)" stroke="#9b1a28" strokeWidth="0.8" />
        <path
          d="M39 41 H78 M39 47 H76 M26 55 Q52 50 78 55 M26 62 Q52 57 78 62 M26 69 Q50 64 74 69 M26 76 H66"
          stroke="rgba(62, 37, 19, 0.62)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <path
          d="M101 41 Q124 36 151 41 M101 48 Q124 43 151 48 M101 55 Q124 50 148 55 M101 62 H146 M101 69 H138"
          stroke="rgba(62, 37, 19, 0.58)"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="128" cy="79" r="6" stroke="rgba(168, 28, 42, 0.68)" strokeWidth="0.8" />

        {/* Crimson silk bookmark ribbon */}
        <path d="M90 96 C92 104 97 110 100 116 L94 114 L90 118 C89 111 89 103 90 96 Z" fill="#b51226" stroke="#e02035" strokeWidth="0.6" />
      </svg>
    );
  }

  if (type === 'closed-tome') {
    const isCrimsonLeather = id === 'tome-1' || id === 'tome-4';
    const isWalnut = id === 'tome-2' || id === 'tome-5';
    const coverA = isCrimsonLeather ? '#4d151d' : isWalnut ? '#422616' : '#2b2420';
    const coverB = isCrimsonLeather ? '#24080c' : isWalnut ? '#22120a' : '#141110';
    const coverGrad = `${uid}-tome-cov`;
    const spineGrad = `${uid}-tome-sp`;
    const edgeGrad = `${uid}-tome-edg`;

    return (
      <svg className="book-svg" viewBox="0 0 138 156" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={coverGrad} x1="28" y1="18" x2="114" y2="136" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={coverA} />
            <stop offset="65%" stopColor={coverB} />
            <stop offset="100%" stopColor="#100807" />
          </linearGradient>
          <linearGradient id={spineGrad} x1="10" y1="78" x2="36" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#120806" />
            <stop offset="45%" stopColor="rgba(217, 166, 90, 0.34)" />
            <stop offset="75%" stopColor={coverB} />
            <stop offset="100%" stopColor="#090404" />
          </linearGradient>
          <linearGradient id={edgeGrad} x1="94" y1="30" x2="118" y2="134" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ecdab2" />
            <stop offset="55%" stopColor="#cfb178" />
            <stop offset="100%" stopColor="#8d6e3f" />
          </linearGradient>
        </defs>

        {/* Rear leather board shadow edge */}
        <path d="M18 124 L32 16 L118 30 L103 140 Z" fill="#130907" />

        {/* Visible aged yellowish page block (fore-edge & bottom edge) with striated individual sheets */}
        <path
          d="M99 30 L114 33 L100 135 L86 132 Z"
          fill={`url(#${edgeGrad})`}
          stroke="rgba(82, 54, 24, 0.75)"
          strokeWidth="0.7"
        />
        <path
          d="M23 121 L88 131 L100 135 L20 124 Z"
          fill="#bfa068"
          stroke="rgba(76, 48, 22, 0.7)"
          strokeWidth="0.6"
        />
        {[1, 2, 3, 4, 5].map((n) => (
          <line
            key={n}
            x1={99 + n * 2.3}
            y1={31 + n * 0.4}
            x2={86 + n * 2.3}
            y2={132 + n * 0.4}
            stroke="rgba(96, 66, 32, 0.38)"
            strokeWidth="0.55"
          />
        ))}

        {/* Curved antique leather spine + raised embossed binding ribs */}
        <path
          d="M20 18 C13 20 12 24 10 120 C11 124 16 125 22 124 L35 20 Z"
          fill={`url(#${spineGrad})`}
          stroke="rgba(217, 166, 90, 0.45)"
          strokeWidth="0.9"
        />
        {[38, 58, 78, 98, 114].map((ry, idx) => (
          <path
            key={ry}
            d={`M${18 - idx * 1.4} ${ry} Q${25 - idx * 1.4} ${ry + 3} ${32 - idx * 1.4} ${ry + 1}`}
            stroke="rgba(245, 203, 120, 0.62)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}

        {/* Embossed front leather cover + rubbed crease scratches */}
        <path
          d="M34 20 L111 32 L98 134 L21 122 Z"
          fill={`url(#${coverGrad})`}
          stroke="rgba(217, 166, 90, 0.58)"
          strokeWidth="1.15"
        />
        {/* Subtle leather scuff marks & spine hinge crease */}
        <line x1="39" y1="22" x2="26" y2="122" stroke="rgba(8, 4, 4, 0.68)" strokeWidth="1.5" />
        <path d="M52 44 L66 41 M74 106 L86 102" stroke="rgba(245, 203, 120, 0.16)" strokeWidth="0.7" />

        {/* Double gold-tooled cover border & worn brass corners */}
        <path
          d="M41 29 L102 38 L91 125 L30 115 Z"
          stroke="rgba(245, 203, 120, 0.52)"
          strokeWidth="0.95"
        />
        <path
          d="M34 20 L42 21 M34 20 L33 28 M111 32 L103 31 M111 32 L110 40 M98 134 L90 133 M98 134 L99 126 M21 122 L29 123 M21 122 L22 114"
          stroke="#d9a65a"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Embossed cover title plaque & antique emblem */}
        <polygon
          points="51,42 93,49 91,63 49,56"
          fill="rgba(18, 8, 8, 0.65)"
          stroke="rgba(245, 203, 120, 0.65)"
          strokeWidth="0.9"
        />
        <line x1="56" y1="50" x2="86" y2="55" stroke="#f5cb78" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="67" cy="84" r="14" stroke="rgba(245, 203, 120, 0.58)" strokeWidth="1" />
        <polygon points="67,72 74,84 67,96 60,84" fill="rgba(201, 42, 61, 0.34)" stroke="#e02035" strokeWidth="1.1" />
      </svg>
    );
  }

  if (type === 'manuscript') {
    const scrollGrad = `${uid}-scroll-vellum`;
    return (
      <svg className="book-svg" viewBox="0 0 156 116" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={scrollGrad} x1="20" y1="16" x2="136" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ecdab2" />
            <stop offset="48%" stopColor="#d4b782" />
            <stop offset="100%" stopColor="#947442" />
          </linearGradient>
        </defs>

        {/* Top & Bottom wooden scroll rollers with brass end caps */}
        <rect x="26" y="13" width="112" height="10" rx="5" transform="rotate(-5 82 18)" fill="#2d170e" stroke="#d9a65a" strokeWidth="0.8" />
        <rect x="12" y="84" width="114" height="10" rx="5" transform="rotate(-4 69 89)" fill="#24110b" stroke="#d9a65a" strokeWidth="0.8" />

        {/* Unrolled weathered parchment body with worn deckled edges */}
        <path
          d="M25 25 C56 16 102 20 134 15 L126 86 C94 92 48 84 16 93 C19 68 23 44 25 25 Z"
          fill={`url(#${scrollGrad})`}
          stroke="rgba(104, 68, 30, 0.72)"
          strokeWidth="1"
        />
        {/* Rolled curl highlights along top/bottom lips */}
        <path d="M24 26 Q80 18 134 16" stroke="#f7ebd0" strokeWidth="1.4" opacity="0.8" />
        <path d="M17 91 Q72 82 125 85" stroke="rgba(68, 42, 16, 0.65)" strokeWidth="2.2" />

        {/* Tea stains & ancient handwritten cursive + compass rose */}
        <circle cx="48" cy="44" r="10" fill="rgba(130, 80, 34, 0.14)" />
        <path
          d="M36 37 H116 M34 48 H110 M32 59 H102 M30 70 H88"
          stroke="rgba(62, 36, 18, 0.66)"
          strokeWidth="1.15"
          strokeDasharray="16 3 9 2"
        />
        <circle cx="109" cy="69" r="9.5" fill="rgba(181, 18, 38, 0.85)" stroke="#f5cb78" strokeWidth="0.9" />
        <circle cx="109" cy="69" r="5" stroke="rgba(255, 224, 178, 0.72)" strokeWidth="0.8" />
        <path d="M103 77 L99 88 M113 77 L118 87" stroke="#9e1c2b" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  const pageGrad = `${uid}-loose-vellum`;
  return (
    <svg className="book-svg" viewBox="0 0 116 142" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={pageGrad} x1="16" y1="12" x2="96" y2="128" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3e5c4" />
          <stop offset="55%" stopColor="#d8bd8a" />
          <stop offset="100%" stopColor="#947444" />
        </linearGradient>
      </defs>

      {/* Soft paper depth drop-layer underneath */}
      <path d="M24 18 C52 12 80 22 98 32 L86 124 C62 114 34 110 14 118 Z" fill="rgba(22, 12, 6, 0.65)" />

      {/* Main single aged yellowish sheet with torn deckled top-right & curled corner */}
      <path
        d="M21 14 C48 8 76 18 95 27 L91 54 L96 59 L86 112 L75 119 C54 110 30 107 10 114 Z"
        fill={`url(#${pageGrad})`}
        stroke="rgba(96, 62, 28, 0.65)"
        strokeWidth="0.9"
      />

      {/* Curled bottom-right paper corner + soft fold shadow */}
      <path d="M75 119 L76 108 L86 112 Z" fill="#b4925a" stroke="rgba(82, 52, 22, 0.6)" strokeWidth="0.6" />

      {/* Aged ink stains, ruled scribe lines, crimson drop-cap & calligraphy */}
      <circle cx="38" cy="30" r="7" fill="rgba(128, 76, 30, 0.14)" />
      <rect x="27" y="29" width="11" height="11" rx="1" fill="rgba(181, 18, 38, 0.28)" stroke="#9e1b29" strokeWidth="0.85" />
      <path
        d="M42 33 H81 M42 40 H79 M26 51 H78 M25 61 H75 M23 71 H72 M21 81 H66 M19 91 H54"
        stroke="rgba(64, 38, 18, 0.65)"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path d="M21 98 Q46 93 68 98" stroke="rgba(181, 18, 38, 0.68)" strokeWidth="0.9" />
    </svg>
  );
});

export function Step2Books({ isActiveChapter = false, resetSignal = 0 }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const bookRefs = useRef({});
  const dissolvedSetRef = useRef(new Set());
  const manuallyDissolvedRef = useRef(new Set());
  const particlesRef = useRef([]);
  const progressRef = useRef(0);
  const isActiveRef = useRef(isActiveChapter);
  const popCountRef = useRef(0);
  const readingTimerRef = useRef(null);

  const reducedMotion = useReducedMotion();
  const tier = useResponsiveTier();
  const { setStoryStage, playBookPop } = useCinematicMusic();

  const [scrollStage, setScrollStage] = useState(1);
  const [booksRemaining, setBooksRemaining] = useState(LIBRARY_ARTIFACTS.length);
  const [manuallyDissolved, setManuallyDissolved] = useState([]);
  const [readingWhisper, setReadingWhisper] = useState(null);

  useEffect(() => {
    isActiveRef.current = isActiveChapter;
  }, [isActiveChapter]);

  useEffect(() => {
    return () => {
      if (readingTimerRef.current) window.clearTimeout(readingTimerRef.current);
    };
  }, []);

  const visibleArtifacts = useMemo(() => {
    if (tier === 'mobile') {
      return LIBRARY_ARTIFACTS.filter((b) => b.mobileVisible);
    }
    if (tier === 'tablet') {
      return LIBRARY_ARTIFACTS.filter((b) => b.depth !== 'far' || b.linger);
    }
    return LIBRARY_ARTIFACTS;
  }, [tier]);

  const resetAllBooks = useCallback(() => {
    manuallyDissolvedRef.current.clear();
    dissolvedSetRef.current.clear();
    setManuallyDissolved([]);
    setReadingWhisper(null);
    setScrollStage(1);
    setBooksRemaining(visibleArtifacts.length);

    visibleArtifacts.forEach((item) => {
      const el = bookRefs.current[item.id];
      if (!el) return;
      const baseOpacity = item.depth === 'far' ? 0.74 : item.depth === 'mid' ? 0.9 : 1;
      const blurBase = tier === 'mobile' ? 0 : item.depth === 'far' ? 0.4 : 0;
      gsap.killTweensOf(el);
      gsap.set(el, {
        y: 0,
        rotation: item.rot,
        opacity: baseOpacity,
        scale: item.scale,
        filter: blurBase > 0 ? `blur(${blurBase}px)` : 'none',
      });
      el.dataset.glowing = 'false';
      el.style.pointerEvents = 'auto';
    });
  }, [tier, visibleArtifacts]);

  useEffect(() => {
    if (resetSignal > 0) {
      resetAllBooks();
    }
  }, [resetSignal, resetAllBooks]);

  const spawnBookParticles = useCallback(
    (bookId, intensity = 1) => {
      const bookEl = bookRefs.current[bookId];
      const secEl = sectionRef.current;
      if (!bookEl || !secEl) return;

      const secRect = secEl.getBoundingClientRect();
      const bRect = bookEl.getBoundingClientRect();
      const cx = bRect.left - secRect.left + bRect.width * 0.5;
      const cy = bRect.top - secRect.top + bRect.height * 0.5;
      const count = Math.round((tier === 'mobile' ? 20 : 34) * intensity);

      for (let i = 0; i < count; i += 1) {
        const isSilver = i % 3 === 0;
        const isSoftWhite = i % 5 === 0;
        const isBlood = i % 2 === 0;
        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * bRect.width * 0.72,
          y: cy + (Math.random() - 0.5) * bRect.height * 0.65,
          vx: (Math.random() - 0.45) * 1.15,
          vy: -(0.5 + Math.random() * 1.65),
          size: 1.1 + Math.random() * 2.4,
          life: 1,
          decay: 0.008 + Math.random() * 0.012,
          color: isSoftWhite
            ? '242, 240, 237'
            : isSilver
              ? '191, 195, 201'
              : isBlood
                ? '224, 32, 53'
                : '181, 18, 38',
        });
      }
    },
    [tier]
  );

  // Canvas 2D Engine: Deep Crimson Ambient Particles + Dissolving Book Embers
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const ambientCount = tier === 'mobile' ? 34 : tier === 'tablet' ? 60 : 90;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = false;

    const ambientMotes = Array.from({ length: ambientCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.5,
      vy: -(0.00014 + Math.random() * 0.00028),
      vx: (Math.random() - 0.5) * 0.00012,
      alpha: 0.14 + Math.random() * 0.32,
      phase: Math.random() * Math.PI * 2,
      isSilver: i % 4 === 0,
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

      const silenceFade = 1 - Math.max(0, (progressRef.current - 0.75) * 1.6);

      for (let i = 0; i < ambientMotes.length; i += 1) {
        const m = ambientMotes[i];
        if (!reducedMotion) {
          m.y += m.vy;
          m.x += m.vx;
          if (m.y < -0.02) m.y = 1.02;
          if (m.x < -0.02) m.x = 1.02;
          if (m.x > 1.02) m.x = -0.02;
        }
        const pulse = reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(now * 0.0016 + m.phase);
        const alpha = m.alpha * pulse * Math.max(0.28, silenceFade);
        const color = m.isSilver ? '191, 195, 201' : '181, 18, 38';
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x * width, m.y * height, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const embers = particlesRef.current;
      for (let i = embers.length - 1; i >= 0; i -= 1) {
        const p = embers[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.99;
        p.life -= p.decay;
        if (p.life <= 0) {
          embers.splice(i, 1);
          continue;
        }
        // Soft glowing red-and-white halo + bright ember pinpoint
        ctx.fillStyle = `rgba(${p.color}, ${(p.life * 0.28).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${p.color}, ${(p.life * 0.95).toFixed(3)})`;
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
      { threshold: 0.02 }
    );
    observer.observe(section);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, tier]);

  // GSAP ScrollTrigger Choreography for the 4 Stages
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (reducedMotion) {
      setBooksRemaining(visibleArtifacts.length);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const setupScrollScene = (scrollLength) => {
        resetAllBooks();
        const beat1El = section.querySelector('.books-beat--1');
        const beat2El = section.querySelector('.books-beat--2');
        const headingEl = section.querySelector('.books-heading-wrap');
        let lastRemaining = -1;

        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: `+=${scrollLength}`,
          pin: '.books-pinned-stage',
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 4,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            // Whenever the visitor scrolls back up to Hero, restore all books for the next descent
            resetAllBooks();
            lastRemaining = visibleArtifacts.length;
          },
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;

            let nextStage = 1;
            if (p >= 0.66) nextStage = 3;
            else if (p >= 0.32) nextStage = 2;

            setScrollStage((prev) => (prev === nextStage ? prev : nextStage));
            if (isActiveRef.current) {
              if (nextStage === 1) setStoryStage('books-abundant');
              else setStoryStage('books-fading');
            }

            let remainingCount = 0;
            visibleArtifacts.forEach((item) => {
              const el = bookRefs.current[item.id];
              if (!el) return;

              const isUserDissolved = manuallyDissolvedRef.current.has(item.id);
              const depthDrift =
                item.depth === 'near' ? -125 : item.depth === 'mid' ? -72 : -34;
              const yOffset = p * depthDrift;
              const rotDelta = (item.rot > 0 ? 1 : -1) * p * 18;

              if (isUserDissolved) {
                gsap.set(el, { opacity: 0 });
                el.style.pointerEvents = 'none';
                return;
              }

              if (item.linger) {
                const lingerOpacity = p > 0.8 ? 0.68 : 0.88;
                gsap.set(el, {
                  y: yOffset * 0.75,
                  rotation: item.rot + rotDelta * 0.6,
                  opacity: lingerOpacity,
                  scale: item.scale,
                });
                el.style.pointerEvents = 'auto';
                remainingCount += 1;
                return;
              }

              const startGlow = item.dissolveAt - 0.08;
              if (p >= item.dissolveAt) {
                const fadeSpan = Math.min(1, Math.max(0, (p - item.dissolveAt) / 0.09));
                const opacity = Math.max(0, 1 - fadeSpan);

                if (!dissolvedSetRef.current.has(item.id)) {
                  dissolvedSetRef.current.add(item.id);
                  spawnBookParticles(item.id, item.focal ? 1.5 : 1);
                }

                gsap.set(el, {
                  y: yOffset - fadeSpan * 28,
                  rotation: item.rot + rotDelta,
                  opacity,
                  scale: item.scale * (1 + fadeSpan * 0.08),
                });
                el.dataset.glowing = 'false';
                el.style.pointerEvents = opacity < 0.12 ? 'none' : 'auto';
              } else {
                dissolvedSetRef.current.delete(item.id);
                remainingCount += 1;

                const glowFactor =
                  p >= startGlow ? Math.min(1, (p - startGlow) / 0.08) : 0;
                el.dataset.glowing = glowFactor > 0.15 ? 'true' : 'false';
                el.style.pointerEvents = 'auto';

                const baseOpacity = item.depth === 'far' ? 0.74 : item.depth === 'mid' ? 0.9 : 1;

                gsap.set(el, {
                  y: yOffset,
                  rotation: item.rot + rotDelta,
                  opacity: baseOpacity,
                  scale: item.scale * (1 + glowFactor * 0.04),
                });
              }
            });

            if (remainingCount !== lastRemaining) {
              lastRemaining = remainingCount;
              setBooksRemaining(remainingCount);
            }

            if (headingEl) {
              gsap.set(headingEl, { opacity: 1, y: 0 });
            }

            if (beat1El) {
              const o1 =
                p < 0.28 ? 1 : p < 0.4 ? Math.max(0, 1 - (p - 0.28) / 0.12) : 0;
              gsap.set(beat1El, { opacity: o1, y: (1 - o1) * -12 });
            }

            if (beat2El) {
              const o2 = p < 0.36 ? 0 : Math.min(1, (p - 0.36) / 0.14);
              gsap.set(beat2El, { opacity: o2, y: (1 - o2) * 14 });
            }
          },
        });

        return () => st.kill();
      };

      mm.add('(min-width: 1024px)', () => setupScrollScene(2000));
      mm.add('(min-width: 768px) and (max-width: 1023px)', () => setupScrollScene(1750));
      mm.add('(max-width: 767px)', () => setupScrollScene(980));

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, resetAllBooks, setStoryStage, spawnBookParticles, visibleArtifacts]);

  // Every visible book & page is pop-able with sound effect + fleeting reading excerpt
  const handleBookPop = (item) => {
    if (manuallyDissolvedRef.current.has(item.id)) return;
    manuallyDissolvedRef.current.add(item.id);
    dissolvedSetRef.current.add(item.id);

    playBookPop(popCountRef.current);
    popCountRef.current += 1;

    spawnBookParticles(item.id, 1.55);

    setReadingWhisper({ title: item.title, excerpt: item.excerpt, key: Date.now() });
    if (readingTimerRef.current) window.clearTimeout(readingTimerRef.current);
    readingTimerRef.current = window.setTimeout(() => {
      setReadingWhisper(null);
    }, 1750);

    const el = bookRefs.current[item.id];
    if (el) {
      gsap.to(el, {
        opacity: 0,
        scale: item.scale * 1.14,
        y: '-=32',
        ...(tier === 'mobile' ? {} : { filter: 'blur(5px)' }),
        duration: 0.45,
        ease: 'power2.out',
      });
    }

    setManuallyDissolved((prev) => [...prev, item.id]);
    setBooksRemaining((prev) => Math.max(0, prev - 1));
  };

  return (
    <section
      id="step-2-anchor"
      ref={sectionRef}
      className={`books-chapter ${reducedMotion ? 'books-chapter--reduced' : ''}`}
      aria-labelledby="books-chapter-heading"
    >
      <div className="books-pinned-stage">
        <div className="books-fog" aria-hidden="true" />
        <canvas ref={canvasRef} className="books-canvas" aria-hidden="true" />

        {/* Multi-Depth Highlighted Floating Books & Titles (All Pop-able) */}
        <div className="books-field">
          {visibleArtifacts.map((item) => {
            const leftPos = tier === 'mobile' ? item.mx : item.x;
            const topPos = tier === 'mobile' ? item.my : item.y;
            const isDissolved = manuallyDissolved.includes(item.id);
            return (
              <button
                key={item.id}
                ref={(el) => {
                  if (el) bookRefs.current[item.id] = el;
                }}
                type="button"
                className={`floating-book floating-book--${item.depth} ${
                  item.focal ? 'floating-book--focal' : ''
                } ${isDissolved ? 'floating-book--vanished' : ''}`}
                style={{
                  left: `${leftPos}%`,
                  top: `${topPos}%`,
                  '--idle-delay': `${(item.x % 7) * 0.45}s`,
                }}
                onClick={() => handleBookPop(item)}
                aria-label={`Read and release ${item.title}`}
                disabled={isDissolved}
              >
                <span className="floating-book-inner">
                  <span className="floating-book-glow" aria-hidden="true" />
                  <BookArtifactSVG type={item.type} id={item.id} />
                  <span className="floating-book-title">{item.title}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Staged Editorial Storytelling Typography */}
        <div className="books-narrative-layer">
          <div className="books-heading-wrap">
            <h2 id="books-chapter-heading" className="books-heading">
              WHEN STORIES BEGIN TO DISAPPEAR
            </h2>

            {/* Highlighted Interactive Prompt */}
            <p className="books-choose-prompt">
              <span className="books-choose-diamond" aria-hidden="true">◆</span>
              <span className="books-choose-highlight">Choose any book to read</span>
              <span className="books-choose-sub"> — tap a floating volume to read &amp; release it</span>
            </p>
          </div>

          <div className="books-copy-stack">
            <p className="books-beat books-beat--1">
              Once, every book carried a thousand stories. Every page preserved a piece of human
              knowledge. Generations learned, imagined and discovered through the words written
              before them.
            </p>
            <p className="books-beat books-beat--2">
              But slowly, the pages began to fade. Stories vanished. Books disappeared. And
              humanity started forgetting what it once knew.
            </p>
          </div>

          {/* Fleeting Poetic Reading Excerpt When a Book Is Popped */}
          {readingWhisper && (
            <div key={readingWhisper.key} className="books-reading-whisper" role="status" aria-live="polite">
              <span className="books-reading-title">{readingWhisper.title}</span>
              <p className="books-reading-excerpt">{readingWhisper.excerpt}</p>
            </div>
          )}
        </div>

        <div className="books-hud-footer">
          <div className="books-footer-left">
            {manuallyDissolved.length > 0 && (
              <button
                type="button"
                className="books-restore-btn"
                onClick={resetAllBooks}
              >
                ↺ RESTORE BOOKS
              </button>
            )}
          </div>
          <p className="books-scroll-hint">
            {scrollStage < 3
              ? 'Scroll to continue • Tap any book to read & pop it'
              : 'Scroll to continue into Lost History ↓'}
          </p>
        </div>
      </div>
    </section>
  );
}
