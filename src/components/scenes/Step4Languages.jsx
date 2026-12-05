import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './Step4Languages.css';

gsap.registerPlugin(ScrollTrigger);

const LANGUAGE_ENTRIES = [
  {
    id: 'en',
    language: 'English',
    word: 'Hello',
    pageSide: 'left',
    x: 43,
    y: 23,
    mx: 15,
    my: 47,
    dissolveAt: 0.34,
    rtl: false,
  },
  {
    id: 'kn',
    language: 'Kannada',
    word: 'ನಮಸ್ಕಾರ',
    pageSide: 'left',
    x: 39,
    y: 44,
    mx: 39,
    my: 47,
    dissolveAt: 0.4,
    rtl: false,
  },
  {
    id: 'hi',
    language: 'Hindi',
    word: 'नमस्ते',
    pageSide: 'left',
    x: 42,
    y: 69,
    mx: 64,
    my: 47,
    dissolveAt: 0.46,
    rtl: false,
  },
  {
    id: 'sa',
    language: 'Sanskrit',
    word: 'नमः',
    pageSide: 'left',
    x: 59,
    y: 17,
    mx: 86,
    my: 47,
    dissolveAt: 0.52,
    rtl: false,
  },
  {
    id: 'ta',
    language: 'Tamil',
    word: 'வணக்கம்',
    pageSide: 'right',
    x: 84,
    y: 23,
    mx: 24,
    my: 78,
    dissolveAt: 0.58,
    rtl: false,
  },
  {
    id: 'ja',
    language: 'Japanese',
    word: 'こんにちは',
    pageSide: 'right',
    x: 88,
    y: 45,
    mx: 73,
    my: 78,
    dissolveAt: 0.64,
    rtl: false,
  },
  {
    id: 'ar',
    language: 'Arabic',
    word: 'مرحباً',
    pageSide: 'right',
    x: 84,
    y: 69,
    mx: 26,
    my: 86,
    dissolveAt: 0.7,
    rtl: true,
  },
  {
    id: 'fr',
    language: 'French',
    word: 'Bonjour',
    pageSide: 'right',
    x: 65,
    y: 80,
    mx: 74,
    my: 86,
    dissolveAt: 0.76,
    rtl: false,
  },
];

const FLOATING_GLYPH_POOL = [
  'A', 'ಕ', 'अ', 'न', 'வ', 'あ', 'م', 'B', 'ಜ್ಞಾ', 'क', 'ழ', 'こ', 'ح', 'é', 'Ω', 'Σ', 'ह', 'ಬ', 'த', 'ん',
];

function splitGraphemes(text) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (seg) => seg.segment);
  }
  return Array.from(text);
}

export function Step4Languages({ isActiveChapter = false, resetSignal = 0 }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const wordRefs = useRef({});
  const pageWordRefs = useRef({});
  const bookSpineRef = useRef(null);
  const particlesRef = useRef([]);
  const progressRef = useRef(0);
  const isActiveRef = useRef(isActiveChapter);
  const manuallyVanishedRef = useRef(new Set());
  const scrollVanishedRef = useRef(new Set());
  const dissolvingNowRef = useRef(new Set());
  const fadeSoundCountRef = useRef(0);

  const reducedMotion = useReducedMotion();
  const tier = useResponsiveTier();
  const { setStoryStage, playLanguageFade } = useCinematicMusic();

  const [vanishedIds, setVanishedIds] = useState([]);
  const [highlightedId, setHighlightedId] = useState(null);
  const [storyBeat, setStoryBeat] = useState(1);
  const [manStraining, setManStraining] = useState(false);

  useEffect(() => {
    isActiveRef.current = isActiveChapter;
  }, [isActiveChapter]);

  const leftPageWords = useMemo(
    () => LANGUAGE_ENTRIES.filter((entry) => entry.pageSide === 'left'),
    []
  );
  const rightPageWords = useMemo(
    () => LANGUAGE_ENTRIES.filter((entry) => entry.pageSide === 'right'),
    []
  );

  const spawnWordParticles = useCallback(
    (id, intensity = 1) => {
      const secEl = sectionRef.current;
      const wordEl = wordRefs.current[id];
      const pageEl = pageWordRefs.current[id];
      if (!secEl) return;

      const secRect = secEl.getBoundingClientRect();
      const targets = [wordEl, pageEl].filter(Boolean);

      targets.forEach((el, tIdx) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) return;
        const cx = rect.left - secRect.left + rect.width * 0.5;
        const cy = rect.top - secRect.top + rect.height * 0.5;
        const count = Math.round((tier === 'mobile' ? 16 : 26) * intensity * (tIdx === 0 ? 1 : 0.65));

        for (let i = 0; i < count; i += 1) {
          const isSilver = i % 3 === 0;
          const isSoftWhite = i % 6 === 0;
          particlesRef.current.push({
            x: cx + (Math.random() - 0.5) * Math.max(24, rect.width),
            y: cy + (Math.random() - 0.5) * Math.max(16, rect.height),
            vx: (Math.random() - 0.45) * 0.9,
            vy: -(0.5 + Math.random() * 1.45),
            size: 1.0 + Math.random() * 2.3,
            life: 1,
            decay: 0.007 + Math.random() * 0.01,
            color: isSoftWhite
              ? '242, 240, 237'
              : isSilver
                ? '191, 195, 201'
                : i % 2 === 0
                  ? '224, 32, 53'
                  : '181, 18, 38',
          });
        }
      });
    },
    [tier]
  );

  const resetAllLanguages = useCallback(() => {
    manuallyVanishedRef.current.clear();
    scrollVanishedRef.current.clear();
    dissolvingNowRef.current.clear();
    setVanishedIds([]);
    setHighlightedId(null);
    setStoryBeat(1);

    LANGUAGE_ENTRIES.forEach((entry) => {
      const floatEl = wordRefs.current[entry.id];
      const pageEl = pageWordRefs.current[entry.id];
      [floatEl, pageEl].forEach((el) => {
        if (!el) return;
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: 'opacity,transform,filter' });
        const letters = el.querySelectorAll('.lang-letter');
        if (letters.length) {
          gsap.killTweensOf(letters);
          gsap.set(letters, { clearProps: 'x,y,rotation,opacity,filter' });
        }
      });
    });

    const sec = sectionRef.current;
    if (sec) {
      ['.lang-man-stage', '.lang-man-head', '.lang-man-reach-arm', '.lang-man-brow-arm', '.lang-man-torso', '.lang-man-recall-echo', '.lang-table-ripple'].forEach(
        (sel) => {
          const el = sec.querySelector(sel);
          if (el) gsap.set(el, { clearProps: 'opacity,transform' });
        }
      );
    }
  }, []);

  useEffect(() => {
    if (resetSignal > 0) {
      resetAllLanguages();
    }
  }, [resetSignal, resetAllLanguages]);

  // Canvas 2D Engine: Glowing Letters Rising From Open Dictionary + Dissolve Particles
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const glyphCount = tier === 'mobile' ? 22 : tier === 'tablet' ? 38 : 56;
    const dustCount = tier === 'mobile' ? 28 : tier === 'tablet' ? 50 : 76;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = false;

    const risingGlyphs = Array.from({ length: glyphCount }, (_, i) => ({
      char: FLOATING_GLYPH_POOL[i % FLOATING_GLYPH_POOL.length],
      t: Math.random(),
      speed: 0.0007 + Math.random() * 0.0012,
      spreadX: (Math.random() - 0.5) * 2.2,
      swayAmp: 10 + Math.random() * 24,
      swayFreq: 1.5 + Math.random() * 2,
      size: 11 + Math.random() * 11,
      isRed: i % 3 !== 0,
      phase: Math.random() * Math.PI * 2,
    }));

    const ambientDust = Array.from({ length: dustCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.65 + Math.random() * 1.45,
      vy: -(0.00014 + Math.random() * 0.00026),
      vx: (Math.random() - 0.5) * 0.0001,
      alpha: 0.14 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
      isSilver: i % 3 === 0,
    }));

    let cachedSpineOrigin = { ox: 0, oy: 0 };

    const updateSpineOrigin = () => {
      const spine = bookSpineRef.current;
      if (spine && section) {
        const sRect = section.getBoundingClientRect();
        const bRect = spine.getBoundingClientRect();
        if (bRect.width > 0) {
          cachedSpineOrigin = {
            ox: bRect.left - sRect.left + bRect.width * 0.5,
            oy: bRect.top - sRect.top + bRect.height * 0.45,
          };
          return;
        }
      }
      cachedSpineOrigin = {
        ox: tier === 'mobile' ? width * 0.5 : width * 0.63,
        oy: height * 0.52,
      };
    };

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
      updateSpineOrigin();
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Gently fade rising letters as the book closes in Stage 5 (0.80 -> 1.0)
      const silenceFade = 1 - Math.max(0, (progressRef.current - 0.78) * 4.2);

      // 1. Ambient crimson & silver particles
      for (let i = 0; i < ambientDust.length; i += 1) {
        const d = ambientDust[i];
        if (!reducedMotion) {
          d.y += d.vy;
          d.x += d.vx;
          if (d.y < -0.02) d.y = 1.02;
          if (d.x < -0.02) d.x = 1.02;
          if (d.x > 1.02) d.x = -0.02;
        }
        const pulse = reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(now * 0.0016 + d.phase);
        const alpha = d.alpha * pulse * Math.max(0.22, silenceFade);
        const color = d.isSilver ? '191, 195, 201' : '181, 18, 38';
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Glowing multilingual letters rising from the dictionary pages
      if (silenceFade > 0.03) {
        const { ox, oy } = cachedSpineOrigin;
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < risingGlyphs.length; i += 1) {
          const g = risingGlyphs[i];
          if (!reducedMotion) {
            g.t += g.speed;
            if (g.t > 1) g.t = 0;
          }
          const rise = g.t * (height * 0.52);
          const x =
            ox +
            g.spreadX * (width * 0.14) * (0.3 + g.t * 0.9) +
            Math.sin(g.t * Math.PI * g.swayFreq + g.phase) * g.swayAmp;
          const y = oy - rise;
          const lifeAlpha = Math.sin(g.t * Math.PI) * 0.58 * silenceFade;

          ctx.font = `500 ${g.size}px 'Cormorant Garamond', 'Noto Sans Kannada', 'Noto Sans Devanagari', 'Noto Sans Tamil', 'Noto Sans JP', 'Noto Sans Arabic', serif`;
          ctx.fillStyle = g.isRed
            ? `rgba(224, 32, 53, ${lifeAlpha.toFixed(3)})`
            : `rgba(191, 195, 201, ${(lifeAlpha * 0.85).toFixed(3)})`;
          ctx.fillText(g.char, x, y);
        }
        ctx.restore();
      }

      // 3. Word dissolution particles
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

  // Interactive 6-Step Word Dissolve Sequence
  const handleWordDissolve = useCallback(
    (entry) => {
      if (
        manuallyVanishedRef.current.has(entry.id) ||
        scrollVanishedRef.current.has(entry.id) ||
        dissolvingNowRef.current.has(entry.id)
      ) {
        return;
      }

      dissolvingNowRef.current.add(entry.id);
      manuallyVanishedRef.current.add(entry.id);

      // 1-2. Highlight floating word + dictionary page entry + whisper fade SFX
      setHighlightedId(entry.id);
      setManStraining(true);
      playLanguageFade(fadeSoundCountRef.current);
      fadeSoundCountRef.current += 1;

      const floatEl = wordRefs.current[entry.id];
      const pageEl = pageWordRefs.current[entry.id];

      // Intense frustrated two-hands-on-head clutching & shudder when a language vanishes
      const manHead = sectionRef.current?.querySelector('.lang-man-head');
      const manTorso = sectionRef.current?.querySelector('.lang-man-torso');
      const reachArm = sectionRef.current?.querySelector('.lang-man-reach-arm');
      const browArm = sectionRef.current?.querySelector('.lang-man-brow-arm');
      const tableRipple = sectionRef.current?.querySelector('.lang-table-ripple');

      if (!reducedMotion) {
        if (reachArm) {
          gsap.fromTo(
            reachArm,
            { rotation: '+=0' },
            { rotation: '-=7', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.inOut', svgOrigin: '92 151' }
          );
        }
        if (tableRipple) {
          gsap.fromTo(
            tableRipple,
            { opacity: 0.72, scaleX: 0.55, svgOrigin: '108 156' },
            { opacity: 0, scaleX: 1.35, duration: 0.65, ease: 'power2.out' }
          );
        }
        if (browArm) {
          gsap.fromTo(
            browArm,
            { rotation: '+=0' },
            { rotation: '+=7', duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.inOut', svgOrigin: '115 153' }
          );
        }
        if (manHead) {
          gsap.fromTo(
            manHead,
            { x: -2.8 },
            { x: 2.8, duration: 0.06, yoyo: true, repeat: 7, ease: 'sine.inOut', clearProps: 'x' }
          );
        }
        if (manTorso) {
          gsap.fromTo(
            manTorso,
            { x: 1.6 },
            { x: -1.6, duration: 0.065, yoyo: true, repeat: 5, ease: 'sine.inOut', clearProps: 'x' }
          );
        }
      }

      // 3-4. Letters separate from each other and dissolve into particles
      if (floatEl) {
        const letters = floatEl.querySelectorAll('.lang-letter');
        if (letters.length && !reducedMotion) {
          gsap.to(letters, {
            x: () => (Math.random() - 0.5) * 34,
            y: () => -14 - Math.random() * 28,
            rotation: () => (Math.random() - 0.5) * 28,
            opacity: 0,
            ...(tier === 'mobile' ? {} : { filter: 'blur(3px)' }),
            duration: 0.78,
            stagger: 0.04,
            ease: 'power2.out',
          });
        }
        gsap.to(floatEl, {
          opacity: 0,
          duration: 0.85,
          delay: 0.12,
          ease: 'power2.out',
        });
      }

      if (pageEl) {
        gsap.to(pageEl, {
          opacity: 0,
          ...(tier === 'mobile' ? {} : { filter: 'blur(3px)' }),
          y: -8,
          duration: 0.78,
          delay: 0.2,
          ease: 'power2.in',
        });
      }

      window.setTimeout(() => {
        spawnWordParticles(entry.id, 1.35);
      }, 180);

      // 6. Vanish cleanly from state
      window.setTimeout(() => {
        dissolvingNowRef.current.delete(entry.id);
        setHighlightedId((prev) => (prev === entry.id ? null : prev));
        setManStraining(false);
        setVanishedIds((prev) => (prev.includes(entry.id) ? prev : [...prev, entry.id]));
      }, 980);
    },
    [playLanguageFade, reducedMotion, spawnWordParticles]
  );

  // Scroll-Driven Story & Dictionary Closing Choreography
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (reducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const setupScroll = (scrollLen) => {
        resetAllLanguages();
        const rightCover = section.querySelector('.dict-right-wing');
        const bookContainer = section.querySelector('.dictionary-book');
        const turningLeaf = section.querySelector('.dict-turning-leaf');
        const bookGlow = section.querySelector('.dict-underglow');
        const dictWrap = section.querySelector('.dictionary-stage');
        const headingEl = section.querySelector('.lang-heading-wrap');
        const b1 = section.querySelector('.lang-beat--1');
        const b2 = section.querySelector('.lang-beat--2');
        const b3 = section.querySelector('.lang-beat--3');
        const b4 = section.querySelector('.lang-beat--4');
        const finalEl = section.querySelector('.lang-final-statement');
        const manWrap = section.querySelector('.lang-man-stage');
        const manHead = section.querySelector('.lang-man-head');
        const manReach = section.querySelector('.lang-man-reach-arm');
        const manBrow = section.querySelector('.lang-man-brow-arm');
        const manTorso = section.querySelector('.lang-man-torso');
        const manRecall = section.querySelector('.lang-man-recall-echo');

        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: `+=${scrollLen}`,
          pin: '.lang-pinned-stage',
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 3,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            resetAllLanguages();
          },
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;

            let beat = 1;
            if (p >= 0.82) beat = 5;
            else if (p >= 0.62) beat = 4;
            else if (p >= 0.42) beat = 3;
            else if (p >= 0.22) beat = 2;

            setStoryBeat((prev) => (prev === beat ? prev : beat));
            if (isActiveRef.current) {
              if (beat <= 2) setStoryStage('lang-abundant');
              else if (beat <= 4) setStoryStage('lang-fading');
              else setStoryStage('lang-silence');
            }

            // Progressively dissolve remaining words as visitor scrolls (GPU transform/opacity only)
            const newlyVanished = [];
            const newlyRestored = [];
            LANGUAGE_ENTRIES.forEach((entry) => {
              if (manuallyVanishedRef.current.has(entry.id)) return;

              const floatEl = wordRefs.current[entry.id];
              const pageEl = pageWordRefs.current[entry.id];
              if (!floatEl && !pageEl) return;

              if (p >= entry.dissolveAt) {
                const span = Math.min(1, (p - entry.dissolveAt) / 0.08);
                if (!scrollVanishedRef.current.has(entry.id)) {
                  scrollVanishedRef.current.add(entry.id);
                  spawnWordParticles(entry.id, 1);
                  newlyVanished.push(entry.id);
                }
                const remOp = Math.max(0, 1 - span);
                if (floatEl) {
                  gsap.set(floatEl, {
                    opacity: remOp,
                    y: -span * 24,
                    scale: 1 - span * 0.06,
                  });
                }
                if (pageEl) {
                  gsap.set(pageEl, {
                    opacity: remOp,
                  });
                }
              } else {
                if (scrollVanishedRef.current.has(entry.id)) {
                  scrollVanishedRef.current.delete(entry.id);
                  newlyRestored.push(entry.id);
                }
                const glowNear = p >= entry.dissolveAt - 0.07;
                if (floatEl) {
                  floatEl.dataset.scrollGlow = glowNear ? 'true' : 'false';
                  gsap.set(floatEl, { opacity: 1, y: 0, scale: 1 });
                }
                if (pageEl) {
                  pageEl.dataset.scrollGlow = glowNear ? 'true' : 'false';
                  gsap.set(pageEl, { opacity: 1 });
                }
              }
            });

            if (newlyVanished.length > 0 || newlyRestored.length > 0) {
              setVanishedIds((prev) => {
                let next = prev;
                if (newlyRestored.length > 0) {
                  next = next.filter((id) => !newlyRestored.includes(id));
                }
                if (newlyVanished.length > 0) {
                  const missing = newlyVanished.filter((id) => !next.includes(id));
                  if (missing.length > 0) next = [...next, ...missing];
                }
                return next;
              });
            }

            // Dictionary Book Slowly Closes in Stage 5 (0.80 -> 0.94)
            const closeFactor = p >= 0.8 ? Math.min(1, (p - 0.8) / 0.14) : 0;

            if (rightCover) {
              gsap.set(rightCover, {
                rotateY: -166 * closeFactor,
                opacity: 1 - closeFactor * 0.22,
              });
            }
            if (bookContainer) {
              gsap.set(bookContainer, {
                xPercent: closeFactor * 18,
              });
            }
            if (turningLeaf) {
              gsap.set(turningLeaf, { opacity: Math.max(0, 1 - closeFactor * 2.2) });
            }
            if (bookGlow) {
              gsap.set(bookGlow, { opacity: Math.max(0.12, 1 - closeFactor * 0.88) });
            }
            if (dictWrap) {
              gsap.set(dictWrap, { opacity: 1 - closeFactor * 0.42 });
            }

            if (headingEl) {
              const ho = p < 0.78 ? 1 : Math.max(0, 1 - (p - 0.78) / 0.08);
              gsap.set(headingEl, { opacity: ho });
            }

            if (b1) {
              const o1 = p < 0.2 ? 1 : p < 0.26 ? Math.max(0, 1 - (p - 0.2) / 0.06) : 0;
              gsap.set(b1, { opacity: o1, y: (1 - o1) * -10 });
            }
            if (b2) {
              let o2 = 0;
              if (p >= 0.22 && p < 0.28) o2 = (p - 0.22) / 0.06;
              else if (p >= 0.28 && p < 0.4) o2 = 1;
              else if (p >= 0.4 && p < 0.46) o2 = Math.max(0, 1 - (p - 0.4) / 0.06);
              gsap.set(b2, { opacity: o2, y: (1 - o2) * 10 });
            }
            if (b3) {
              let o3 = 0;
              if (p >= 0.42 && p < 0.48) o3 = (p - 0.42) / 0.06;
              else if (p >= 0.48 && p < 0.6) o3 = 1;
              else if (p >= 0.6 && p < 0.66) o3 = Math.max(0, 1 - (p - 0.6) / 0.06);
              gsap.set(b3, { opacity: o3, y: (1 - o3) * 10 });
            }
            if (b4) {
              let o4 = 0;
              if (p >= 0.62 && p < 0.68) o4 = (p - 0.62) / 0.06;
              else if (p >= 0.68 && p < 0.78) o4 = 1;
              else if (p >= 0.78 && p < 0.84) o4 = Math.max(0, 1 - (p - 0.78) / 0.06);
              gsap.set(b4, { opacity: o4, y: (1 - o4) * 10 });
            }
            if (finalEl) {
              const of = p >= 0.84 ? Math.min(1, (p - 0.84) / 0.1) : 0;
              gsap.set(finalEl, { opacity: of, y: (1 - of) * 16 });
            }

            if (manHead) {
              const headRot = p < 0.2 ? 4 : p < 0.65 ? 4 + ((p - 0.2) / 0.45) * 14 : 18;
              const headDrop = p < 0.2 ? 0 : Math.min(5, ((p - 0.2) / 0.5) * 5);
              gsap.set(manHead, { rotation: headRot, y: headDrop, svgOrigin: '88 102' });
            }
            if (manReach) {
              const gripFactor = p < 0.18 ? 0 : Math.min(1, (p - 0.18) / 0.42);
              gsap.set(manReach, {
                rotation: -5 * gripFactor,
                svgOrigin: '92 151',
              });
            }
            if (manBrow) {
              const pressFactor = p < 0.22 ? 0 : Math.min(1, (p - 0.22) / 0.45);
              gsap.set(manBrow, {
                rotation: 5 * pressFactor,
                svgOrigin: '115 153',
              });
            }
            if (manTorso) {
              const slump = p < 0.25 ? 0.15 : Math.min(1, 0.15 + ((p - 0.25) / 0.5) * 0.85);
              gsap.set(manTorso, {
                rotation: 7 * slump,
                y: -3 * slump,
                svgOrigin: '52 176',
              });
            }
            if (manRecall) {
              let rOp = 0;
              if (p >= 0.24 && p < 0.42) rOp = (p - 0.24) / 0.18;
              else if (p >= 0.42 && p < 0.72) rOp = 1;
              else if (p >= 0.72 && p < 0.84) rOp = Math.max(0, 1 - (p - 0.72) / 0.12);
              gsap.set(manRecall, { opacity: rOp });
            }
            if (manWrap) {
              const dimEnd = p >= 0.84 ? Math.max(0.48, 1 - (p - 0.84) * 2.8) : 1;
              gsap.set(manWrap, { opacity: dimEnd });
            }
          },
        });

        return () => st.kill();
      };

      mm.add('(min-width: 1024px)', () => setupScroll(2650));
      mm.add('(min-width: 768px) and (max-width: 1023px)', () => setupScroll(2200));
      mm.add('(max-width: 767px)', () => setupScroll(1200));

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, resetAllLanguages, setStoryStage, spawnWordParticles]);

  const remainingLanguages = LANGUAGE_ENTRIES.length - vanishedIds.length;

  return (
    <section
      id="step-4-anchor"
      ref={sectionRef}
      className={`languages-chapter ${reducedMotion ? 'languages-chapter--reduced' : ''}`}
      aria-labelledby="languages-chapter-heading"
    >
      <div className="lang-pinned-stage">
        <div className="lang-fog" aria-hidden="true" />
        <canvas ref={canvasRef} className="lang-canvas" aria-hidden="true" />

        {/* Centerpiece: The Enormous Floating Ancient Dictionary */}
        <div className="dictionary-stage">
          <div className="dict-underglow" aria-hidden="true" />

          <div className="dictionary-book">
            {/* Left Cover & Manuscript Page */}
            <div className="dict-wing dict-left-wing">
              <div className="dict-page dict-page--left">
                <span className="dict-page-rule" aria-hidden="true" />
                <p className="dict-page-header">LEXICON // I</p>
                <ul className="dict-page-entries">
                  {leftPageWords.map((entry) => {
                    const isVanished = vanishedIds.includes(entry.id);
                    const isActive = highlightedId === entry.id;
                    return (
                      <li key={entry.id}>
                        <button
                          ref={(el) => {
                            if (el) pageWordRefs.current[entry.id] = el;
                          }}
                          type="button"
                          className={`dict-page-word ${isActive ? 'dict-page-word--active' : ''} ${
                            isVanished ? 'dict-page-word--vanished' : ''
                          }`}
                          onClick={() => handleWordDissolve(entry)}
                          disabled={isVanished}
                          lang={entry.id}
                          dir={entry.rtl ? 'rtl' : undefined}
                        >
                          <span className="dict-word-script">{entry.word}</span>
                          <span className="dict-word-lang">{entry.language}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Center Spine */}
            <div ref={bookSpineRef} className="dict-spine" aria-hidden="true" />

            {/* Slow Natural Page-Turning Leaf */}
            <div className="dict-turning-leaf" aria-hidden="true" />

            {/* Right Cover & Manuscript Page */}
            <div className="dict-wing dict-right-wing">
              <div className="dict-page dict-page--right">
                <span className="dict-page-rule" aria-hidden="true" />
                <p className="dict-page-header">LEXICON // II</p>
                <ul className="dict-page-entries">
                  {rightPageWords.map((entry) => {
                    const isVanished = vanishedIds.includes(entry.id);
                    const isActive = highlightedId === entry.id;
                    return (
                      <li key={entry.id}>
                        <button
                          ref={(el) => {
                            if (el) pageWordRefs.current[entry.id] = el;
                          }}
                          type="button"
                          className={`dict-page-word ${isActive ? 'dict-page-word--active' : ''} ${
                            isVanished ? 'dict-page-word--vanished' : ''
                          }`}
                          onClick={() => handleWordDissolve(entry)}
                          disabled={isVanished}
                          lang={entry.id}
                          dir={entry.rtl ? 'rtl' : undefined}
                        >
                          <span className="dict-word-script">{entry.word}</span>
                          <span className="dict-word-lang">{entry.language}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Individual Floating Multilingual Words in Mid-Air (NOT Cards) */}
        <div className="floating-words-cosmos">
          {LANGUAGE_ENTRIES.map((entry, idx) => {
            const leftPos = tier === 'mobile' ? entry.mx : entry.x;
            const topPos = tier === 'mobile' ? entry.my : entry.y;
            const isVanished = vanishedIds.includes(entry.id);
            const isActive = highlightedId === entry.id;
            const graphemes = entry.rtl ? [entry.word] : splitGraphemes(entry.word);

            return (
              <button
                key={entry.id}
                ref={(el) => {
                  if (el) wordRefs.current[entry.id] = el;
                }}
                type="button"
                className={`floating-lang-word ${isActive ? 'floating-lang-word--glowing' : ''} ${
                  isVanished ? 'floating-lang-word--vanished' : ''
                }`}
                style={{
                  left: `${leftPos}%`,
                  top: `${topPos}%`,
                  '--float-delay': `${(idx * 0.45).toFixed(2)}s`,
                }}
                onClick={() => handleWordDissolve(entry)}
                disabled={isVanished}
                aria-label={`${entry.language}: ${entry.word} — click to watch it dissolve`}
                lang={entry.id}
                dir={entry.rtl ? 'rtl' : undefined}
              >
                <span className="floating-lang-script">
                  {graphemes.map((g, gIdx) => (
                    <span key={`${entry.id}-${gIdx}`} className="lang-letter">
                      {g}
                    </span>
                  ))}
                </span>
                <span className="floating-lang-name">{entry.language}</span>
              </button>
            );
          })}
        </div>

        {/* Progressive Scroll Storytelling Column */}
        <div className="lang-narrative-layer">
          <div className="lang-heading-wrap">
            <h2 id="languages-chapter-heading" className="lang-heading">
              WHEN WORDS FALL SILENT
            </h2>
            <p className="lang-interact-cue">
              <span className="lang-cue-dot" aria-hidden="true">◆</span>
              <span className="lang-cue-highlight">Click any language</span>
              <span className="lang-cue-sub"> — select a floating word or dictionary entry to watch it vanish</span>
            </p>
          </div>

          <div className="lang-copy-stack">
            <p className="lang-beat lang-beat--1">
              Once, humanity spoke thousands of languages. Every language carried its own stories,
              traditions, emotions and memories.
            </p>
            <p className="lang-beat lang-beat--2">
              Every word held a meaning. Every script preserved a culture. Every language connected
              generations.
            </p>
            <p className="lang-beat lang-beat--3">
              But slowly, voices disappeared. Words were forgotten. Ancient scripts became
              unreadable. Languages that once connected humanity began to fall silent.
            </p>
            <p className="lang-beat lang-beat--4">
              An entire world of human expression was disappearing, one word at a time.
            </p>
          </div>
        </div>

        {/* Man Sitting at Table Trying to Remember Lost Languages — Full of Depression & Frustration */}
        <div
          className={`lang-man-stage ${manStraining ? 'lang-man-stage--straining' : ''} ${
            vanishedIds.length >= 2 || storyBeat >= 2 ? 'lang-man-stage--depressed' : ''
          }`}
          aria-hidden="true"
        >
          <div className="lang-man-recall-echo">
            <span className="lang-recall-frag">ನ… ?</span>
            <span className="lang-recall-frag">अ… ?</span>
            <span className="lang-recall-sub">cannot remember…</span>
          </div>

          <svg className="lang-man-svg" viewBox="0 0 220 240" fill="none">
            <defs>
              <linearGradient id="langManGrad" x1="80" y1="60" x2="100" y2="230" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#B51226" stopOpacity="0.65" />
                <stop offset="45%" stopColor="#1B1B1F" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#080808" stopOpacity="1" />
              </linearGradient>
              <linearGradient id="langTableGlow" x1="92" y1="156" x2="204" y2="156" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#B51226" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#E02035" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#B51226" stopOpacity="0.25" />
              </linearGradient>
            </defs>

            {/* Archive Floor Ground Line */}
            <line
              x1="14"
              y1="229"
              x2="206"
              y2="229"
              stroke="rgba(181, 18, 38, 0.35)"
              strokeWidth="1.1"
            />

            {/* Chair Silhouette (behind & beneath seated figure) */}
            <g className="lang-man-chair">
              <path
                d="M22 118 L28 118 L35 182 L29 182 Z"
                fill="#080808"
                stroke="rgba(191, 195, 201, 0.28)"
                strokeWidth="1.05"
              />
              <rect
                x="28"
                y="180"
                width="48"
                height="6"
                rx="1.5"
                fill="#1B1B1F"
                stroke="rgba(181, 18, 38, 0.4)"
                strokeWidth="1"
              />
              <path
                d="M31 186 L25 229 L30 229 L36 186 Z M66 186 L68 229 L73 229 L71 186 Z"
                fill="#080808"
                stroke="rgba(191, 195, 201, 0.22)"
                strokeWidth="0.95"
              />
            </g>

            {/* Seated Lower Body (Hips on chair, knees bent cleanly beneath the table) */}
            <path
              d="M40 171
                 C58 171 78 173 92 177
                 C100 179 102 188 100 202
                 L98 223
                 L112 225
                 C115 226 114 229 109 229
                 L88 229
                 L87 192
                 L45 184
                 C37 182 36 172 40 171 Z"
              fill="#080808"
              stroke="rgba(181, 18, 38, 0.48)"
              strokeWidth="1.2"
            />

            {/* Study / Archive Table Silhouette */}
            <g className="lang-man-table">
              {/* Inner & Outer Table Legs */}
              <path
                d="M108 163 L113 163 L113 229 L108 229 Z M184 163 L190 163 L192 229 L186 229 Z"
                fill="#080808"
                stroke="rgba(191, 195, 201, 0.24)"
                strokeWidth="1"
              />
              {/* Tabletop */}
              <rect
                x="92"
                y="156"
                width="112"
                height="7"
                rx="1.5"
                fill="#1B1B1F"
                stroke="url(#langTableGlow)"
                strokeWidth="1.35"
              />
              {/* Faint Forgotten Page on Table */}
              <path
                d="M150 156 L178 156 L174 153 L146 153 Z"
                fill="rgba(242, 240, 237, 0.22)"
              />
              {/* Desk Elbow Distress Ripple */}
              <line
                className="lang-table-ripple"
                x1="94"
                y1="156"
                x2="132"
                y2="156"
                stroke="#E02035"
                strokeWidth="2.2"
                opacity="0"
              />
            </g>

            {/* Hunched Torso Seated Over the Table, Both Hands Clutching Head in Frustration */}
            <g className="lang-man-torso">
              {/* Far/Left Arm: Elbow on Table, Hand Clutching Back/Crown of Head */}
              <g className="lang-man-reach-arm">
                <path
                  d="M70 113
                     L86 154
                     C88 157 96 156 96 150
                     L80 73
                     C80 65 82 59 76 59
                     C71 59 70 67 72 75
                     L80 118
                     L77 109 Z"
                  fill="#080808"
                  stroke="rgba(191, 195, 201, 0.5)"
                  strokeWidth="1.15"
                />
              </g>

              <path
                d="M42 178
                   C42 150 52 122 68 106
                   C76 98 94 102 96 116
                   L84 176
                   C70 183 50 184 42 178 Z"
                fill="url(#langManGrad)"
                stroke="rgba(224, 32, 53, 0.55)"
                strokeWidth="1.25"
              />

              {/* Head & Neck + Spinning Forgetting Ring Directly Above Top of Head */}
              <g className="lang-man-head">
                {/* Spinning 3D Perspective Forgotten-Language Halo Ring Above Top of Head */}
                <g
                  className={`lang-forget-ring ${
                    manStraining ? 'lang-forget-ring--active' : ''
                  } ${vanishedIds.length > 0 ? 'lang-forget-ring--lingering' : ''}`}
                  transform="translate(91, 41) scale(1, 0.34)"
                >
                  <g className="lang-forget-ring-orbit">
                    <circle
                      cx="0"
                      cy="0"
                      r="25"
                      stroke="#E02035"
                      strokeWidth="2.6"
                      strokeDasharray="18 10 8 10"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="17"
                      stroke="#F2F0ED"
                      strokeOpacity="0.72"
                      strokeWidth="1.6"
                      strokeDasharray="10 10"
                    />
                    <circle cx="-25" cy="0" r="3.4" fill="#E02035" />
                    <circle cx="25" cy="0" r="3.4" fill="#F2F0ED" />
                  </g>
                </g>

                <path
                  d="M90 58
                     C102 58 110 66 110 78
                     C110 88 104 95 96 98
                     L94 110
                     L80 107
                     L82 95
                     C76 91 73 84 73 75
                     C73 65 81 58 90 58 Z"
                  fill="url(#langManGrad)"
                  stroke="rgba(242, 240, 237, 0.48)"
                  strokeWidth="1.2"
                />
              </g>

              {/* Near/Right Arm: Elbow Planted on Tabletop, Hand Gripping Forehead/Hair */}
              <g className="lang-man-brow-arm">
                <path
                  d="M82 116
                     L112 154
                     C114 157 122 156 122 150
                     L106 77
                     C106 69 107 64 101 64
                     C96 64 96 71 98 78
                     L108 130
                     L88 110 Z"
                  fill="#1B1B1F"
                  stroke="rgba(224, 32, 53, 0.65)"
                  strokeWidth="1.15"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Final Powerful Statement */}
        <div className="lang-final-statement">
          <p className="lang-final-quote">
            “WHEN A LANGUAGE DISAPPEARS, AN ENTIRE WORLD OF HUMAN MEMORIES DISAPPEARS WITH IT.”
          </p>
        </div>

        {/* Bottom Controls & Scroll Cue */}
        <div className="lang-hud-footer">
          <div className="lang-footer-left">
            {vanishedIds.length > 0 && (
              <button
                type="button"
                className="lang-restore-btn"
                onClick={resetAllLanguages}
              >
                ↺ RESTORE LANGUAGES
              </button>
            )}
          </div>
          <p className="lang-scroll-hint">
            {storyBeat < 5
              ? 'Scroll to continue • Click any language to dissolve it'
              : 'Scroll to enter The Lost Science and Technology ↓'}
          </p>
        </div>
      </div>
    </section>
  );
}
