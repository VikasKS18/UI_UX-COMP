import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
    mx: 66,
    my: 24,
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

function BookArtifactSVG({ type }) {
  if (type === 'open-folio') {
    return (
      <svg className="book-svg" viewBox="0 0 180 120" fill="none">
        <path
          d="M90 26 C66 13, 24 14, 10 26 L10 102 C30 90, 66 90, 90 104 C114 90, 150 90, 170 102 L170 26 C156 14, 114 13, 90 26 Z"
          fill="#1B1B1F"
          stroke="#E02035"
          strokeWidth="1.5"
        />
        <path
          d="M90 30 C68 18, 30 20, 16 30 L16 95 C34 85, 68 85, 90 98 C112 85, 146 85, 164 95 L164 30 C150 20, 112 18, 90 30 Z"
          fill="rgba(242, 240, 237, 0.16)"
          stroke="#F2F0ED"
          strokeWidth="1"
        />
        <line x1="90" y1="28" x2="90" y2="103" stroke="#E02035" strokeWidth="1.4" />
        <path
          d="M28 44 Q56 38 78 44 M28 57 Q56 51 78 57 M28 70 Q56 64 74 70"
          stroke="rgba(242, 240, 237, 0.65)"
          strokeWidth="1"
        />
        <path
          d="M102 44 Q124 38 152 44 M102 57 Q124 51 152 57 M102 70 Q124 64 148 70"
          stroke="rgba(242, 240, 237, 0.65)"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (type === 'closed-tome') {
    return (
      <svg className="book-svg" viewBox="0 0 130 150" fill="none">
        <path
          d="M30 22 L106 34 L94 134 L18 122 Z"
          fill="#1B1B1F"
          stroke="#BFC3C9"
          strokeWidth="1.2"
        />
        <path
          d="M28 24 L98 35 L87 128 L17 117 Z"
          fill="rgba(242, 240, 237, 0.16)"
          stroke="#F2F0ED"
          strokeWidth="0.95"
        />
        <path
          d="M20 20 L34 22 L22 124 L8 122 Z"
          fill="rgba(181, 18, 38, 0.72)"
          stroke="#E02035"
          strokeWidth="1.3"
        />
        <polygon
          points="62,62 72,76 62,90 52,76"
          stroke="#E02035"
          strokeWidth="1.2"
          fill="rgba(224, 32, 53, 0.22)"
        />
      </svg>
    );
  }

  if (type === 'manuscript') {
    return (
      <svg className="book-svg" viewBox="0 0 150 110" fill="none">
        <path
          d="M22 28 C54 16, 102 22, 132 16 L124 88 C94 92, 48 84, 16 94 Z"
          fill="rgba(27, 27, 31, 0.92)"
          stroke="#F2F0ED"
          strokeWidth="1.1"
        />
        <path
          d="M34 40 H112 M32 54 H108 M30 68 H94"
          stroke="rgba(191, 195, 201, 0.62)"
          strokeWidth="1"
          strokeDasharray="18 4 9 3"
        />
        <circle cx="110" cy="72" r="5.5" stroke="#E02035" strokeWidth="1.2" fill="rgba(181, 18, 38, 0.45)" />
      </svg>
    );
  }

  return (
    <svg className="book-svg" viewBox="0 0 110 135" fill="none">
      <path
        d="M20 14 C48 8, 76 18, 94 28 L82 120 C60 110, 32 106, 10 114 Z"
        fill="rgba(242, 240, 237, 0.14)"
        stroke="#F2F0ED"
        strokeWidth="1.1"
      />
      <path
        d="M28 42 H76 M26 56 H74 M24 70 H68 M22 84 H56"
        stroke="rgba(224, 32, 53, 0.7)"
        strokeWidth="1"
      />
    </svg>
  );
}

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
      const blurBase = item.depth === 'far' ? 0.4 : 0;
      gsap.killTweensOf(el);
      gsap.set(el, {
        y: 0,
        rotation: item.rot,
        opacity: baseOpacity,
        scale: item.scale,
        filter: `blur(${blurBase}px)`,
      });
      el.dataset.glowing = 'false';
      el.style.pointerEvents = 'auto';
    });
  }, [visibleArtifacts]);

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
      dpr = Math.min(window.devicePixelRatio || 1, 2);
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
        ctx.fillStyle = `rgba(${p.color}, ${(p.life * 0.9).toFixed(3)})`;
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
        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: `+=${scrollLength}`,
          pin: '.books-pinned-stage',
          scrub: 0.65,
          anticipatePin: 0,
          refreshPriority: 4,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            // Whenever the visitor scrolls back up to Hero, restore all books for the next descent
            resetAllBooks();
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
                  filter: 'blur(0px)',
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
                  filter: `blur(${(fadeSpan * 4).toFixed(1)}px)`,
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
                const blurBase = item.depth === 'far' ? 0.4 : 0;

                gsap.set(el, {
                  y: yOffset,
                  rotation: item.rot + rotDelta,
                  opacity: baseOpacity,
                  scale: item.scale * (1 + glowFactor * 0.04),
                  filter: `blur(${blurBase}px)`,
                });
              }
            });

            setBooksRemaining(remainingCount);

            const beat1El = section.querySelector('.books-beat--1');
            const beat2El = section.querySelector('.books-beat--2');
            const headingEl = section.querySelector('.books-heading-wrap');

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
      mm.add('(max-width: 767px)', () => setupScrollScene(1450));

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
        filter: 'blur(5px)',
        duration: 0.5,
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
                  <BookArtifactSVG type={item.type} />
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
