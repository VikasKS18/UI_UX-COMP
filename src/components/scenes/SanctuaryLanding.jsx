import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './SanctuaryLanding.css';
import { KNOWLEDGE_CATEGORIES, TopicIllustrationSVG } from './LibraryTopicsData';
import { HeroKnowledgeUniverse } from './HeroKnowledgeUniverse';

function CategoryShelfGlyph({ id }) {
  if (id === 'lit') {
    return (
      <svg className="cat-glyph-svg" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <path d="M32 14 C23 8 10 9 5 14 V40 C12 35 24 35 32 41 C40 35 52 35 59 40 V14 C54 9 41 8 32 14 Z" fill="rgba(158, 28, 43, 0.35)" stroke="#f5cb78" strokeWidth="1.35" />
        <line x1="32" y1="14" x2="32" y2="41" stroke="#f5cb78" strokeWidth="1.1" />
        <path d="M11 21 H26 M11 27 H25 M38 21 H53 M38 27 H51" stroke="#ede0c4" strokeOpacity="0.7" strokeWidth="1" />
      </svg>
    );
  }
  if (id === 'sci') {
    return (
      <svg className="cat-glyph-svg" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <circle cx="32" cy="24" r="16" stroke="#f5cb78" strokeWidth="1.2" />
        <ellipse cx="32" cy="24" rx="22" ry="7" transform="rotate(-24 32 24)" stroke="#ede0c4" strokeOpacity="0.8" strokeWidth="1.1" />
        <ellipse cx="32" cy="24" rx="22" ry="7" transform="rotate(24 32 24)" stroke="#c92a3d" strokeWidth="1.15" />
        <circle cx="32" cy="24" r="3.4" fill="#f5cb78" />
      </svg>
    );
  }
  if (id === 'hist') {
    return (
      <svg className="cat-glyph-svg" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <rect x="12" y="10" width="40" height="28" rx="2" fill="rgba(77, 34, 23, 0.55)" stroke="#f5cb78" strokeWidth="1.25" />
        <circle cx="24" cy="24" r="7" stroke="#ede0c4" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="2 2" />
        <path d="M35 19 H46 M35 25 H46 M35 31 H42" stroke="#ede0c4" strokeOpacity="0.75" strokeWidth="1.1" />
        <circle cx="44" cy="34" r="4.5" fill="#9e1c2b" stroke="#f5cb78" strokeWidth="1" />
      </svg>
    );
  }
  if (id === 'art') {
    return (
      <svg className="cat-glyph-svg" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <path d="M16 38 C10 30 12 14 26 10 C42 6 54 16 50 28 C47 36 39 32 34 36 C30 39 21 43 16 38 Z" fill="rgba(53, 27, 19, 0.72)" stroke="#f5cb78" strokeWidth="1.25" />
        <circle cx="24" cy="19" r="2.4" fill="#c92a3d" />
        <circle cx="34" cy="16" r="2.4" fill="#f5cb78" />
        <circle cx="42" cy="22" r="2.4" fill="#ede0c4" />
        <circle cx="23" cy="28" r="2.6" fill="#28634c" />
      </svg>
    );
  }
  if (id === 'mus') {
    return (
      <svg className="cat-glyph-svg" viewBox="0 0 64 48" fill="none" aria-hidden="true">
        <path d="M24 34 V13 L46 9 V30" stroke="#f5cb78" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="35" r="5" fill="rgba(158, 28, 43, 0.55)" stroke="#f5cb78" strokeWidth="1.2" />
        <circle cx="42" cy="31" r="5" fill="rgba(158, 28, 43, 0.55)" stroke="#f5cb78" strokeWidth="1.2" />
        <path d="M24 19 L46 15" stroke="#ede0c4" strokeOpacity="0.65" strokeWidth="1" />
      </svg>
    );
  }
  return (
    <svg className="cat-glyph-svg" viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <circle cx="32" cy="24" r="15" stroke="#f5cb78" strokeWidth="1.2" />
      <polygon points="32,10 42,24 32,38 22,24" fill="rgba(158, 28, 43, 0.36)" stroke="#ede0c4" strokeOpacity="0.82" strokeWidth="1" />
      <circle cx="32" cy="24" r="4" fill="#f5cb78" />
    </svg>
  );
}

function CategoryShowcaseVisual({ id }) {
  if (id === 'lit') {
    return (
      <div className="folio-visual-box folio-visual--lit" aria-hidden="true">
        <svg viewBox="0 0 260 110" fill="none" className="folio-art-svg">
          <path d="M130 22 C96 10 44 12 22 24 V94 C50 82 96 82 130 96 C164 82 210 82 238 94 V24 C216 12 164 10 130 22 Z" fill="rgba(53,27,19,0.72)" stroke="#d9a65a" strokeWidth="1.3" />
          <line x1="130" y1="22" x2="130" y2="96" stroke="#d9a65a" strokeWidth="1.2" />
          <path d="M40 40 H112 M40 53 H108 M40 66 H98 M148 40 H218 M148 53 H212 M148 66 H204" stroke="#ede0c4" strokeOpacity="0.55" strokeWidth="1.1" />
          <path d="M196 12 L212 34" stroke="#f5cb78" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="folio-floating-tag">“In written ink, every century breathes.”</span>
      </div>
    );
  }
  if (id === 'sci') {
    return (
      <div className="folio-visual-box folio-visual--sci" aria-hidden="true">
        <svg viewBox="0 0 260 110" fill="none" className="folio-art-svg">
          <circle cx="90" cy="55" r="34" stroke="rgba(217,166,90,0.55)" strokeWidth="1.1" strokeDasharray="4 4" />
          <ellipse cx="90" cy="55" rx="46" ry="16" transform="rotate(-22 90 55)" stroke="#f5cb78" strokeWidth="1.2" />
          <ellipse cx="90" cy="55" rx="46" ry="16" transform="rotate(24 90 55)" stroke="#c92a3d" strokeWidth="1.2" />
          <circle cx="90" cy="55" r="5.5" fill="#f5cb78" />
          <path d="M162 28 C184 28 184 82 206 82 C228 82 228 28 248 28" stroke="#ede0c4" strokeOpacity="0.7" strokeWidth="1.2" />
          <path d="M162 82 C184 82 184 28 206 28 C228 28 228 82 248 82" stroke="#c92a3d" strokeWidth="1.2" />
        </svg>
        <span className="folio-floating-tag">E = mc² • e^(iπ) + 1 = 0</span>
      </div>
    );
  }
  if (id === 'hist') {
    return (
      <div className="folio-visual-box folio-visual--hist" aria-hidden="true">
        <svg viewBox="0 0 260 110" fill="none" className="folio-art-svg">
          <rect x="24" y="16" width="212" height="78" rx="3" fill="rgba(42,24,18,0.65)" stroke="#d9a65a" strokeWidth="1.2" />
          <path d="M44 74 L68 38 L104 60 L146 32 L188 64 L216 42" stroke="#f5cb78" strokeWidth="1.3" strokeDasharray="4 3" />
          <circle cx="68" cy="38" r="4" fill="#c92a3d" />
          <circle cx="146" cy="32" r="4" fill="#f5cb78" />
          <circle cx="204" cy="72" r="11" fill="rgba(158,28,43,0.7)" stroke="#f5cb78" strokeWidth="1.1" />
        </svg>
        <span className="folio-floating-tag">CHRONICLE ATLAS // SURVIVING RECORDS</span>
      </div>
    );
  }
  if (id === 'art') {
    return (
      <div className="folio-visual-box folio-visual--art" aria-hidden="true">
        <svg viewBox="0 0 260 110" fill="none" className="folio-art-svg">
          <rect x="34" y="14" width="66" height="82" fill="rgba(35,20,14,0.8)" stroke="#f5cb78" strokeWidth="1.4" />
          <polygon points="44,82 67,38 90,82" stroke="#ede0c4" strokeOpacity="0.72" strokeWidth="1.2" />
          <path d="M148 94 V40 C148 24 196 24 196 40 V94" stroke="#d9a65a" strokeWidth="1.4" />
          <path d="M138 94 H206" stroke="#c92a3d" strokeWidth="1.4" />
          <circle cx="222" cy="48" r="14" stroke="#f5cb78" strokeWidth="1.2" />
        </svg>
        <span className="folio-floating-tag">PROPORTION • PIGMENT • SCULPTURE</span>
      </div>
    );
  }
  if (id === 'mus') {
    return (
      <div className="folio-visual-box folio-visual--mus" aria-hidden="true">
        <svg viewBox="0 0 260 110" fill="none" className="folio-art-svg">
          {[32, 44, 56, 68, 80].map((sy) => (
            <line key={sy} x1="22" y1={sy} x2="238" y2={sy} stroke="rgba(237,224,196,0.34)" strokeWidth="0.9" />
          ))}
          <path d="M62 70 V26 L108 20 V64" stroke="#f5cb78" strokeWidth="2" />
          <circle cx="56" cy="72" r="6" fill="#c92a3d" />
          <circle cx="102" cy="66" r="6" fill="#c92a3d" />
          <path d="M150 56 Q168 30 186 56 T222 56" stroke="#f5cb78" strokeWidth="1.8" className="folio-wave-anim" />
        </svg>
        <span className="folio-floating-tag">♪ HARMONY RESTORED IN MEMORY ♫</span>
      </div>
    );
  }
  return (
    <div className="folio-visual-box folio-visual--trad" aria-hidden="true">
      <svg viewBox="0 0 260 110" fill="none" className="folio-art-svg">
        <circle cx="130" cy="55" r="38" stroke="#f5cb78" strokeWidth="1.2" strokeDasharray="5 3" />
        <polygon points="130,17 168,55 130,93 92,55" fill="rgba(158,28,43,0.32)" stroke="#ede0c4" strokeOpacity="0.8" strokeWidth="1.1" />
        <circle cx="130" cy="55" r="12" stroke="#f5cb78" strokeWidth="1.3" />
      </svg>
      <span className="folio-floating-tag">ನಮಸ್ಕಾರ • नमस्ते • வணக்கம் • مرحباً</span>
    </div>
  );
}

export function SanctuaryLanding() {
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const cameraStageRef = useRef(null);
  const fxCanvasRef = useRef(null);
  const headTargetRef = useRef(null);
  const categoryRefs = useRef({});
  const activeStreamRef = useRef(null);
  const restoreTimersRef = useRef([]);
  const haloResetTimerRef = useRef(null);
  const exitLockRef = useRef(true);
  const touchStartYRef = useRef(null);

  const reducedMotion = useReducedMotion();
  const tier = useResponsiveTier();
  const { setStoryStage, playDoorPortal, playLibraryRestore, playLibraryPage } = useCinematicMusic();

  const [exiting, setExiting] = useState(false);
  const [phase, setPhase] = useState('idle'); // 'idle' | 'selecting' | 'streaming' | 'restored'
  const [selectedCat, setSelectedCat] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);
  const [restoredIds, setRestoredIds] = useState([]);
  const [headHaloActive, setHeadHaloActive] = useState(false);
  const [orbitBookOpenId, setOrbitBookOpenId] = useState(null);

  const handleOrbitReadingChange = useCallback((openId) => {
    setOrbitBookOpenId(openId);
    if (openId) {
      if (haloResetTimerRef.current) window.clearTimeout(haloResetTimerRef.current);
      setHeadHaloActive(false);
      setRestoredIds((prev) => (prev.includes(openId) ? prev : [...prev, openId]));
    }
  }, []);

  // Trigger flowing red + white memory light stream into seated scholar's head after closing a book
  const handleOrbitBookClosed = useCallback(() => {
    const stage = cameraStageRef.current;
    const headEl = headTargetRef.current;

    if (haloResetTimerRef.current) window.clearTimeout(haloResetTimerRef.current);
    setHeadHaloActive(false);
    playLibraryRestore();

    if (stage && headEl && !reducedMotion) {
      const sRect = stage.getBoundingClientRect();
      const hRect = headEl.getBoundingClientRect();
      const x1 = sRect.width * 0.5;
      const y1 = sRect.height * (tier === 'mobile' ? 0.42 : 0.44);
      const x2 = hRect.left - sRect.left + hRect.width * 0.5;
      const y2 = hRect.top - sRect.top + hRect.height * 0.45;
      const cx = (x1 + x2) * 0.5 + (tier === 'mobile' ? 32 : 58);
      const cy = Math.min(y1, y2) - (tier === 'mobile' ? 48 : 84);

      activeStreamRef.current = {
        x1,
        y1,
        cx,
        cy,
        x2,
        y2,
        startTime: performance.now(),
        duration: 1200,
        haloBurstDone: false,
      };

      haloResetTimerRef.current = window.setTimeout(() => {
        setHeadHaloActive(true);
        haloResetTimerRef.current = window.setTimeout(() => {
          setHeadHaloActive(false);
        }, 1600);
      }, 920);
    } else {
      setHeadHaloActive(true);
      haloResetTimerRef.current = window.setTimeout(() => {
        setHeadHaloActive(false);
      }, 1200);
    }
  }, [playLibraryRestore, reducedMotion, tier]);

  const clearRestoreTimers = useCallback(() => {
    restoreTimersRef.current.forEach((id) => window.clearTimeout(id));
    restoreTimersRef.current = [];
    if (haloResetTimerRef.current) {
      window.clearTimeout(haloResetTimerRef.current);
      haloResetTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setStoryStage('library-sanctuary');
    exitLockRef.current = true;

    // Absorb residual scroll inertia carried from crossing the Step 7 portal so page stays at library top
    const holdStart = performance.now();
    const keepAtTop = () => {
      if (performance.now() - holdStart < 480 && window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('scroll', keepAtTop, { passive: true });

    const armTimer = window.setTimeout(() => {
      exitLockRef.current = false;
    }, 480);

    return () => {
      window.removeEventListener('scroll', keepAtTop);
      window.clearTimeout(armTimer);
      clearRestoreTimers();
      // Immediately end happy library music when leaving /collections
      setStoryStage('title');
    };
  }, [clearRestoreTimers, setStoryStage]);

  // Backward exit to Step 7 doorway ONLY when folio & orbiting book are closed and scrolled to top
  const handleBackwardExit = useCallback(() => {
    if (exitLockRef.current || exiting || phase !== 'idle' || orbitBookOpenId) return;
    exitLockRef.current = true;
    setExiting(true);
    setStoryStage('discovery-doors');
    playDoorPortal();
    window.setTimeout(() => {
      navigate('/', { state: { fromPortal: true } });
    }, 320);
  }, [exiting, navigate, orbitBookOpenId, phase, playDoorPortal]);

  useEffect(() => {
    let wheelUpAccum = 0;

    const onWheel = (e) => {
      if (phase !== 'idle' || orbitBookOpenId || exitLockRef.current || exiting) return;
      if (window.scrollY > 8) {
        wheelUpAccum = 0;
        return;
      }
      if (e.deltaY < -2) {
        wheelUpAccum += Math.abs(e.deltaY);
        if (wheelUpAccum >= 38) {
          wheelUpAccum = 0;
          handleBackwardExit();
        }
      } else if (e.deltaY > 4) {
        wheelUpAccum = 0;
      }
    };

    let touchStartX = null;

    const onTouchStart = (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e) => {
      if (
        touchStartYRef.current === null ||
        touchStartX === null ||
        !e.touches ||
        e.touches.length !== 1
      ) {
        return;
      }
      if (phase !== 'idle' || orbitBookOpenId || exitLockRef.current || exiting) return;
      const dy = e.touches[0].clientY - touchStartYRef.current;
      const dx = e.touches[0].clientX - touchStartX;
      // Require a deliberate, vertical-dominant downward pull at top of page so book drags/taps never exit accidentally
      if (dy > 95 && Math.abs(dy) > Math.abs(dx) * 1.8 && window.scrollY <= 8) {
        touchStartYRef.current = null;
        touchStartX = null;
        handleBackwardExit();
      }
    };

    const onTouchEnd = () => {
      touchStartYRef.current = null;
      touchStartX = null;
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [exiting, handleBackwardExit, orbitBookOpenId, phase]);

  // Canvas 2D Engine: Golden Sunlight Dust Motes + Memory Light Stream (Book -> Seated Visitor Head)
  useEffect(() => {
    const canvas = fxCanvasRef.current;
    const stage = cameraStageRef.current;
    if (!canvas || !stage) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const dustCount = tier === 'mobile' ? 32 : tier === 'tablet' ? 54 : 80;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const dust = Array.from({ length: dustCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.7,
      vy: -(0.0001 + Math.random() * 0.0002),
      vx: (Math.random() - 0.5) * 0.00012,
      alpha: 0.18 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      isCrimson: i % 5 === 0,
    }));

    const headBurst = [];

    const resize = () => {
      const rect = stage.getBoundingClientRect();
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

      // 1. Warm Sunlight Dust Particles Drifting Across Library
      for (let i = 0; i < dust.length; i += 1) {
        const d = dust[i];
        if (!reducedMotion) {
          d.y += d.vy;
          d.x += d.vx;
          if (d.y < -0.02) d.y = 1.02;
          if (d.x < -0.02) d.x = 1.02;
          if (d.x > 1.02) d.x = -0.02;
        }
        const pulse = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(now * 0.0014 + d.phase);
        const color = d.isCrimson ? '201, 42, 61' : '245, 203, 120';
        ctx.fillStyle = `rgba(${color}, ${(d.alpha * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Step C: Red & White Memory Light Stream Flowing From Closed Book -> Seated Person's Head
      const stream = activeStreamRef.current;
      if (stream) {
        const elapsed = (now - stream.startTime) / stream.duration;
        const progress = Math.min(1, Math.max(0, elapsed));
        const { x1, y1, cx, cy, x2, y2 } = stream;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        const segments = 36;
        const maxSeg = Math.max(1, Math.floor(segments * Math.min(1, progress * 1.15)));
        const fadeOut = progress > 0.85 ? Math.max(0.2, 1 - (progress - 0.85) * 4.5) : 1;

        // Pure white luminous memory core ribbon
        ctx.beginPath();
        for (let s = 0; s <= maxSeg; s += 1) {
          const t = (s / segments) * progress;
          const inv = 1 - t;
          const px = inv * inv * x1 + 2 * inv * t * cx + t * t * x2;
          const py = inv * inv * y1 + 2 * inv * t * cy + t * t * y2;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(255, 255, 255, ${(0.88 * fadeOut).toFixed(3)})`;
        ctx.lineWidth = 3.2;
        if (tier !== 'mobile') {
          ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
          ctx.shadowBlur = 12;
        }
        ctx.stroke();

        // Crimson-red intertwined ribbon spiralling alongside the white light into the man's head
        ctx.beginPath();
        for (let s = 0; s <= maxSeg; s += 1) {
          const t = (s / segments) * progress;
          const inv = 1 - t;
          const sway = Math.sin(t * Math.PI * 4 - now * 0.012) * 8 * (1 - t * 0.45);
          const px = inv * inv * x1 + 2 * inv * t * cx + t * t * x2 + sway;
          const py = inv * inv * y1 + 2 * inv * t * cy + t * t * y2 + sway * 0.35;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = `rgba(224, 32, 53, ${(0.88 * fadeOut).toFixed(3)})`;
        ctx.lineWidth = 3.6;
        if (tier !== 'mobile') {
          ctx.shadowColor = 'rgba(224, 32, 53, 0.95)';
          ctx.shadowBlur = 14;
        }
        ctx.stroke();

        // Traveling luminous alternating white & crimson-red orbs flowing into his head
        for (let p = 0; p < 20; p += 1) {
          const ptT = Math.max(0, Math.min(1, progress - p * 0.028));
          if (ptT <= 0) continue;
          const inv = 1 - ptT;
          const isRed = p % 2 === 1;
          const wave = Math.sin(now * 0.012 + p) * (isRed ? 5.5 : 2.2);
          const px = inv * inv * x1 + 2 * inv * ptT * cx + ptT * ptT * x2 + (isRed ? wave * 0.5 : 0);
          const py = inv * inv * y1 + 2 * inv * ptT * cy + ptT * ptT * y2 + wave;
          const r = p === 0 ? 6.2 : Math.max(1.5, 4.6 - p * 0.18);
          ctx.fillStyle = isRed
            ? `rgba(224, 32, 53, ${((1 - p / 22) * 0.95 * fadeOut).toFixed(3)})`
            : `rgba(255, 255, 255, ${((1 - p / 22) * 0.98 * fadeOut).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Emit radial red + white memory burst when stream reaches seated person's head
        if (progress >= 0.82 && !stream.haloBurstDone) {
          stream.haloBurstDone = true;
          for (let b = 0; b < 28; b += 1) {
            const ang = (Math.PI * 2 * b) / 28;
            const spd = 0.8 + Math.random() * 1.8;
            headBurst.push({
              x: x2,
              y: y2,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 0.35,
              r: 1.6 + Math.random() * 2.4,
              life: 1,
              isCrimson: b % 2 === 0,
            });
          }
        }

        if (elapsed >= 1.35) {
          activeStreamRef.current = null;
        }
        ctx.restore();
      }

      if (headBurst.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = headBurst.length - 1; i >= 0; i -= 1) {
          const hb = headBurst[i];
          hb.x += hb.vx;
          hb.y += hb.vy;
          hb.vx *= 0.97;
          hb.vy *= 0.97;
          hb.life -= 0.016;
          if (hb.life <= 0) {
            headBurst.splice(i, 1);
            continue;
          }
          ctx.fillStyle = hb.isCrimson
            ? `rgba(224, 32, 53, ${(hb.life * 0.92).toFixed(3)})`
            : `rgba(255, 255, 255, ${(hb.life * 0.96).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(hb.x, hb.y, hb.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    if (reducedMotion) {
      render(performance.now());
    } else {
      rafId = window.requestAnimationFrame(render);
    }

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, tier]);

  // Step A -> B -> C -> D: Restoring Human Memory Sequence
  const handleSelectCategory = useCallback(
    (cat) => {
      if (phase !== 'idle') return;

      clearRestoreTimers();
      setSelectedCat(cat);
      setActiveTopic(cat.topics[0]);
      setPhase('selecting');
      setHeadHaloActive(false);
      playLibraryRestore();

      const stage = cameraStageRef.current;
      const catEl = categoryRefs.current[cat.id];
      const headEl = headTargetRef.current;

      // Step B: Subtle cinematic camera focus toward reading table & selected book
      if (stage && !reducedMotion) {
        const originX = tier === 'mobile' ? 50 : cat.pos.x * 0.45 + 27.5;
        const originY = tier === 'mobile' ? 62 : cat.pos.y * 0.35 + 42;
        gsap.set(stage, { transformOrigin: `${originX}% ${originY}%` });
        gsap.to(stage, {
          scale: tier === 'mobile' ? 1.07 : 1.13,
          duration: 0.9,
          ease: 'power2.out',
        });
      }

      // Step C: Launch Memory Light Stream from selected category -> seated person's head
      const tStream = window.setTimeout(() => {
        setPhase('streaming');
        if (stage && catEl && headEl && !reducedMotion) {
          const sRect = stage.getBoundingClientRect();
          const cRect = catEl.getBoundingClientRect();
          const hRect = headEl.getBoundingClientRect();
          const x1 = cRect.left - sRect.left + cRect.width * 0.5;
          const y1 = cRect.top - sRect.top + cRect.height * 0.35;
          const x2 = hRect.left - sRect.left + hRect.width * 0.5;
          const y2 = hRect.top - sRect.top + hRect.height * 0.45;
          const cx = (x1 + x2) * 0.5;
          const cy = Math.min(y1, y2) - (tier === 'mobile' ? 60 : 105);

          activeStreamRef.current = {
            x1,
            y1,
            cx,
            cy,
            x2,
            y2,
            startTime: performance.now(),
            duration: 1250,
            haloBurstDone: false,
          };
        }
      }, reducedMotion ? 20 : 240);

      // Head Halo Glows Warmly as Memory Stream Arrives
      const tHalo = window.setTimeout(() => {
        setHeadHaloActive(true);
      }, reducedMotion ? 50 : 1220);

      // Step D: Reveal Selected Category Knowledge Topics Inside Library Folio
      const tReveal = window.setTimeout(() => {
        setPhase('restored');
        setRestoredIds((prev) => (prev.includes(cat.id) ? prev : [...prev, cat.id]));
      }, reducedMotion ? 120 : 1720);

      restoreTimersRef.current = [tStream, tHalo, tReveal];
    },
    [clearRestoreTimers, phase, playLibraryRestore, reducedMotion, tier]
  );

  // Step E: Return Cleanly to Main Reading Table View
  const handleReturnToLibrary = useCallback(() => {
    clearRestoreTimers();
    activeStreamRef.current = null;
    playLibraryPage();
    setHeadHaloActive(false);
    setPhase('idle');
    setSelectedCat(null);
    setActiveTopic(null);

    const stage = cameraStageRef.current;
    if (stage) {
      gsap.killTweensOf(stage);
      if (!reducedMotion) {
        gsap.to(stage, {
          scale: 1,
          duration: 0.72,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.set(stage, { clearProps: 'transform,transformOrigin' });
          },
        });
      } else {
        gsap.set(stage, { clearProps: 'transform,transformOrigin' });
      }
    }
  }, [clearRestoreTimers, playLibraryPage, reducedMotion]);

  useEffect(() => {
    if (phase === 'idle') return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleReturnToLibrary();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleReturnToLibrary, phase]);

  return (
    <div ref={pageRef} className={`library-page ${exiting ? 'library-page--exiting' : ''}`}>
      {/* Emerging White & Crimson Threshold Crossfade Continuing Step 7 Doorway */}
      <div className="library-arrival-flash" aria-hidden="true" />
      <div className="library-exit-flash" aria-hidden="true" />

      {/* Main Antique Library Stage */}
      <section className="library-hero-stage" aria-labelledby="library-sanctuary-heading">
        <div
          ref={cameraStageRef}
          className={`library-camera-stage ${
            phase !== 'idle' || orbitBookOpenId ? 'library-camera-stage--focused' : ''
          } ${orbitBookOpenId ? 'library-camera-stage--reading' : ''}`}
        >
          {/* Warm Sunlight Windows, Dark Wood Architecture & Antique Shelves SVG */}
          <div className="library-environment" aria-hidden="true">
            <div className="library-sunbeams" />

            <svg
              className="library-room-svg"
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
            >
              <defs>
                <linearGradient id="woodWallGrad" x1="720" y1="0" x2="720" y2="900" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#140d09" />
                  <stop offset="50%" stopColor="#23140e" />
                  <stop offset="100%" stopColor="#100906" />
                </linearGradient>
                <linearGradient id="mahoganyTableGrad" x1="720" y1="640" x2="720" y2="900" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4f1c1c" />
                  <stop offset="45%" stopColor="#351112" />
                  <stop offset="100%" stopColor="#1c0808" />
                </linearGradient>
                <radialGradient id="globeLampGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.96" />
                  <stop offset="42%" stopColor="#f5cb78" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#23140e" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="emeraldShadeGlow" cx="50%" cy="65%" r="55%">
                  <stop offset="0%" stopColor="#ffe7a6" stopOpacity="0.82" />
                  <stop offset="55%" stopColor="#d99a3e" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#1c0808" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="visitorHeadAura" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fff1cc" stopOpacity="0.95" />
                  <stop offset="42%" stopColor="#f5cb78" stopOpacity="0.58" />
                  <stop offset="72%" stopColor="#c92a3d" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#140d09" stopOpacity="0" />
                </radialGradient>
                {/* Realistic Shaded Gradients For Seated Scholar & Carved Oak Chair */}
                <linearGradient id="scholarCoatGrad" x1="-70" y1="-65" x2="75" y2="80" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#13171d" />
                  <stop offset="48%" stopColor="#1d242d" />
                  <stop offset="82%" stopColor="#2c333b" />
                  <stop offset="100%" stopColor="#423526" />
                </linearGradient>
                <linearGradient id="scholarSleeveLeft" x1="-95" y1="-35" x2="-40" y2="25" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#262c35" />
                  <stop offset="65%" stopColor="#14181e" />
                  <stop offset="100%" stopColor="#0f1217" />
                </linearGradient>
                <linearGradient id="scholarSleeveRight" x1="35" y1="-45" x2="96" y2="15" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2a323b" />
                  <stop offset="55%" stopColor="#1d232b" />
                  <stop offset="100%" stopColor="#4f3e29" />
                </linearGradient>
                <radialGradient id="scholarHairGrad" cx="62%" cy="38%" r="58%">
                  <stop offset="0%" stopColor="#694731" />
                  <stop offset="45%" stopColor="#3b2316" />
                  <stop offset="100%" stopColor="#1a0f0a" />
                </radialGradient>
                <linearGradient id="chairCarvedOak" x1="-50" y1="5" x2="50" y2="155" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4e2e1d" />
                  <stop offset="50%" stopColor="#2f190e" />
                  <stop offset="100%" stopColor="#180c06" />
                </linearGradient>
              </defs>

              {/* Base Dark Carved Library Interior */}
              <rect width="1440" height="900" fill="url(#woodWallGrad)" />

              {/* Distant Back Two-Story Bookshelf Wall & Mezzanine Gallery Balcony */}
              <g opacity="0.86">
                <rect x="420" y="90" width="600" height="510" fill="#180f0b" stroke="rgba(217,166,90,0.22)" strokeWidth="1.2" />
                {/* Upper Mezzanine Railing */}
                <rect x="405" y="295" width="630" height="18" fill="#2c1911" stroke="rgba(217,166,90,0.34)" strokeWidth="1" />
                {[425, 465, 505, 545, 585, 625, 665, 705, 745, 785, 825, 865, 905, 945, 985].map((bx) => (
                  <line key={bx} x1={bx} y1="265" x2={bx} y2="295" stroke="rgba(217,166,90,0.28)" strokeWidth="3" />
                ))}
                {/* Horizontal Bookshelf Tiers */}
                {[145, 195, 245, 345, 395, 445, 495].map((sy) => (
                  <g key={sy}>
                    <line x1="430" y1={sy} x2="1010" y2={sy} stroke="#382015" strokeWidth="4" />
                    <line x1="432" y1={sy - 14} x2="1008" y2={sy - 14} stroke="rgba(217,166,90,0.16)" strokeWidth="14" strokeDasharray="7 3 5 4 9 3" />
                  </g>
                ))}
              </g>

              {/* Perspective Left & Right Two-Tier Oak Bookcase Walls + Gilded Solomonic Pillars */}
              <g>
                <polygon points="0,0 420,90 420,620 0,760" fill="#1b100b" stroke="rgba(217,166,90,0.25)" strokeWidth="1.2" />
                <polygon points="1440,0 1020,90 1020,620 1440,760" fill="#1b100b" stroke="rgba(217,166,90,0.25)" strokeWidth="1.2" />

                {/* Upper Right Clerestory Sunlight Windows */}
                <polygon points="1085,40 1205,18 1205,175 1085,185" fill="rgba(255, 236, 184, 0.28)" stroke="rgba(245, 203, 120, 0.48)" strokeWidth="1.3" />
                <polygon points="1240,12 1380,-10 1380,160 1240,172" fill="rgba(255, 236, 184, 0.24)" stroke="rgba(245, 203, 120, 0.42)" strokeWidth="1.3" />

                {/* Left & Right Shelf Bays with Book Spine Texture */}
                {[140, 220, 300, 410, 495, 580].map((y, idx) => (
                  <g key={y}>
                    <line x1="20" y1={y - 30} x2="405" y2={120 + idx * 72} stroke="#3c2116" strokeWidth="5" />
                    <line x1="24" y1={y - 46} x2="402" y2={104 + idx * 72} stroke="rgba(186, 124, 68, 0.25)" strokeWidth="16" strokeDasharray="8 3 6 4" />
                    <line x1="1420" y1={y - 30} x2="1035" y2={120 + idx * 72} stroke="#3c2116" strokeWidth="5" />
                    <line x1="1416" y1={y - 46} x2="1038" y2={104 + idx * 72} stroke="rgba(186, 124, 68, 0.25)" strokeWidth="16" strokeDasharray="8 3 6 4" />
                  </g>
                ))}

                {/* Gilded Solomonic Framing Pillars */}
                {[255, 392, 1024, 1160].map((px) => (
                  <g key={px}>
                    <rect x={px} y="75" width="22" height="545" fill="#2c1911" stroke="rgba(245, 203, 120, 0.42)" strokeWidth="1.1" />
                    <path d={`M${px + 4} 95 Q${px + 18} 145 ${px + 4} 195 T${px + 4} 295 T${px + 4} 395 T${px + 4} 495`} stroke="rgba(245, 203, 120, 0.45)" strokeWidth="1.4" />
                  </g>
                ))}
              </g>

              {/* Hanging Glass Globe Ceiling Chandeliers */}
              {[520, 620, 720, 820, 920].map((lx, idx) => {
                const ly = 165 + (idx % 2) * 38;
                return (
                  <g key={lx}>
                    <line x1={lx} y1="0" x2={lx} y2={ly - 10} stroke="rgba(217, 166, 90, 0.42)" strokeWidth="1.2" />
                    <circle cx={lx} cy={ly} r="28" fill="url(#globeLampGlow)" />
                    <circle cx={lx} cy={ly} r="8" fill="#fff3cf" stroke="#d9a65a" strokeWidth="1" />
                  </g>
                );
              })}

              {/* Distant Center Study Tables & Green Banker Lamps */}
              <g opacity="0.82">
                <polygon points="445,565 995,565 1045,625 395,625" fill="#3a1913" stroke="rgba(217,166,90,0.28)" strokeWidth="1.1" />
                {[495, 615, 735, 855, 955].map((gx) => (
                  <g key={gx} transform={`translate(${gx}, 528)`}>
                    <circle cx="0" cy="24" r="22" fill="url(#emeraldShadeGlow)" />
                    <line x1="0" y1="16" x2="0" y2="34" stroke="#d9a65a" strokeWidth="2.5" />
                    <path d="M-14 18 L14 18 L9 8 L-9 8 Z" fill="#215c45" stroke="#d9a65a" strokeWidth="0.9" />
                  </g>
                ))}
              </g>

              {/* Foreground Grand Polished Crimson-Mahogany Reading Table */}
              <g>
                <polygon
                  points="130,665 1310,665 1410,900 30,900"
                  fill="url(#mahoganyTableGrad)"
                  stroke="rgba(245, 203, 120, 0.42)"
                  strokeWidth="1.5"
                />
                <polygon
                  points="175,682 1265,682 1335,882 105,882"
                  fill="none"
                  stroke="rgba(217, 166, 90, 0.24)"
                  strokeWidth="1"
                />

                {/* Foreground Antique Emerald Banker Lamps Flanking Visitor */}
                <g transform="translate(505, 622)">
                  <ellipse cx="0" cy="70" rx="95" ry="38" fill="url(#emeraldShadeGlow)" />
                  <rect x="-18" y="82" width="36" height="8" rx="2" fill="#8f6831" stroke="#f5cb78" strokeWidth="0.8" />
                  <path d="M-4 82 V24 H12" stroke="#c89a4d" strokeWidth="4" />
                  <path d="M-28 24 L28 24 L18 4 L-18 4 Z" fill="#1e543f" stroke="#f5cb78" strokeWidth="1.2" />
                </g>
                <g transform="translate(970, 624)">
                  <ellipse cx="0" cy="68" rx="90" ry="34" fill="url(#emeraldShadeGlow)" />
                  <rect x="-16" y="78" width="32" height="7" rx="2" fill="#8f6831" stroke="#f5cb78" strokeWidth="0.8" />
                  <path d="M4 78 V24 H-10" stroke="#c89a4d" strokeWidth="4" />
                  <path d="M-26 24 L26 24 L16 5 L-16 5 Z" fill="#1e543f" stroke="#f5cb78" strokeWidth="1.2" />
                </g>

                {/* Open Glowing Ancient Codex Directly On Table In Front of Seated Person */}
                <g className="table-open-codex" transform="translate(835, 725)">
                  <polygon points="-98,38 0,30 98,38 112,72 0,66 -112,72" fill="#32140d" stroke="rgba(217,166,90,0.45)" strokeWidth="1.2" />
                  <path d="M-92,36 C-52,24 -18,24 0,32 C18,24 52,24 92,36 L104,68 C62,56 18,56 0,64 C-18,56 -62,56 -104,68 Z" fill="#efe2c4" stroke="#8a6c44" strokeWidth="1" />
                  <line x1="0" y1="32" x2="0" y2="64" stroke="#7d5c37" strokeWidth="1.6" />
                  {/* Subtle Animated Turning Parchment Leaf */}
                  <path
                    className="codex-turning-page"
                    d="M0,32 C18,22 50,22 86,34 L94,64 C58,54 18,54 0,64 Z"
                    fill="rgba(255, 246, 224, 0.88)"
                    stroke="#b58d52"
                    strokeWidth="0.9"
                  />
                </g>

                {/* Stacked Ancient Leather Tomes & Manuscripts Nearby */}
                <g transform="translate(360, 726)">
                  <polygon points="-45,14 35,8 52,26 -28,34" fill="#6b1d23" stroke="#d9a65a" strokeWidth="1" />
                  <polygon points="-50,4 32,-2 48,14 -34,22" fill="#4f291c" stroke="#d9a65a" strokeWidth="1" />
                </g>
              </g>

              {/* MAIN CHARACTER SEATED AT READING TABLE (Realistic Rear 3/4 Scholar Perspective) */}
              <g className="library-seated-visitor" transform="translate(720, 745)">
                {/* Glowing Memory Halo Around Seated Person's Head (Lights Up on Step C) */}
                <circle
                  ref={headTargetRef}
                  className={`visitor-head-halo ${headHaloActive ? 'visitor-head-halo--active' : ''}`}
                  cx="0"
                  cy="-108"
                  r="64"
                  fill="url(#visitorHeadAura)"
                />

                <g className="visitor-alive-group">
                  {/* Soft Cast Shadow on Mahogany Surface Under Torso & Forearms */}
                  <ellipse cx="-2" cy="18" rx="92" ry="20" fill="rgba(10, 4, 3, 0.56)" />

                  {/* Extended Left Arm & Hand Resting Quietly Beside Open Reading Leaf */}
                  <path
                    d="M-56,-34 C-78,-18 -96,0 -92,16 C-88,26 -72,22 -58,8 L-44,-14 Z"
                    fill="url(#scholarSleeveLeft)"
                    stroke="rgba(245, 203, 120, 0.24)"
                    strokeWidth="0.9"
                  />
                  {/* Left Ivory Cuff & Fingers Touching Table Manuscript */}
                  <ellipse cx="-85" cy="12" rx="8" ry="5" transform="rotate(-24 -85 12)" fill="#e8dbc0" />
                  <path
                    d="M-93,14 C-102,16 -106,24 -97,28 C-90,30 -84,24 -82,18 Z"
                    fill="#c89e7c"
                    stroke="rgba(54, 28, 18, 0.45)"
                    strokeWidth="0.8"
                  />

                  {/* Extended Right Arm & Hand Turning Page of the Open Ancient Codex */}
                  <path
                    d="M54,-38 C76,-22 94,-4 90,14 C86,25 70,22 56,8 L42,-16 Z"
                    fill="url(#scholarSleeveRight)"
                    stroke="rgba(245, 203, 120, 0.44)"
                    strokeWidth="1"
                  />
                  {/* Warm Sunlit Rim Highlight on Right Shoulder & Sleeve */}
                  <path
                    d="M42,-48 C68,-38 88,-16 89,8"
                    stroke="rgba(255, 232, 174, 0.55)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  {/* Right Ivory Cuff & Sunlit Fingers Resting Gently on Codex Margin */}
                  <ellipse cx="83" cy="10" rx="8" ry="5" transform="rotate(24 83 10)" fill="#f2e6cb" />
                  <path
                    d="M84,14 C94,18 98,26 90,30 C82,31 76,24 77,17 Z"
                    fill="#d6ab86"
                    stroke="rgba(78, 42, 22, 0.4)"
                    strokeWidth="0.8"
                  />

                  {/* Tailored Charcoal Period Coat Torso With Natural Drape & Shoulder Slope */}
                  <path
                    d="M-30,-64 C-52,-56 -68,-34 -70,4 C-71,44 -58,76 -48,92 L48,92 C58,76 71,44 70,4 C68,-34 52,-56 30,-64 C14,-70 -14,-70 -30,-64 Z"
                    fill="url(#scholarCoatGrad)"
                    stroke="rgba(245, 203, 120, 0.34)"
                    strokeWidth="1.2"
                  />
                  {/* Coat Back Tailored Panel Seams & Spine Taper */}
                  <path d="M-24,-54 C-22,-12 -20,30 -26,84" stroke="rgba(8, 10, 14, 0.6)" strokeWidth="1.4" />
                  <path d="M24,-54 C22,-12 20,30 26,84" stroke="rgba(245, 203, 120, 0.2)" strokeWidth="1.2" />
                  <line x1="0" y1="-56" x2="0" y2="84" stroke="rgba(217, 166, 90, 0.36)" strokeWidth="1.3" />
                  {/* Antique Brass Period Coat Spine Buttons */}
                  {[-44, -26, -8, 10, 28, 46].map((by) => (
                    <circle
                      key={by}
                      cx="3"
                      cy={by}
                      r="2.2"
                      fill="#f0c874"
                      stroke="#4c3214"
                      strokeWidth="0.6"
                    />
                  ))}

                  {/* Crisp White Pleated Scholar Collar Ruff Encircling Neck */}
                  <path
                    d="M-34,-64 C-22,-54 -10,-50 0,-50 C10,-50 22,-54 34,-64 C30,-74 20,-78 0,-77 C-20,-78 -30,-74 -34,-64 Z"
                    fill="#f3e8d0"
                    stroke="#b79868"
                    strokeWidth="1"
                  />
                  {/* Subtle Pleat Folds On Ruff Collar */}
                  {[-24, -16, -8, 0, 8, 16, 24].map((rx) => (
                    <line
                      key={rx}
                      x1={rx * 0.72}
                      y1="-75"
                      x2={rx}
                      y2="-53"
                      stroke="rgba(130, 96, 54, 0.42)"
                      strokeWidth="0.9"
                    />
                  ))}

                  {/* Neck Nape Skin Subtle Shadow Transition */}
                  <path
                    d="M-12,-76 C-12,-86 -9,-92 0,-92 C9,-92 12,-86 12,-76 C5,-72 -5,-72 -12,-76 Z"
                    fill="#c19471"
                  />
                  {/* Ear Edges Visible Slightly Beyond Locks */}
                  <ellipse cx="-24" cy="-102" rx="4.2" ry="7.5" fill="#b48562" />
                  <ellipse cx="24" cy="-102" rx="4.2" ry="7.5" fill="#cf9f7a" />

                  {/* Head Viewed From Behind — Sculpted Wavy Dark Brown Hair With Warm Sunlit Locks */}
                  <path
                    d="M-24,-100 C-27,-122 -16,-136 0,-136 C16,-136 27,-122 24,-100 C23,-88 15,-79 0,-79 C-15,-79 -23,-88 -24,-100 Z"
                    fill="url(#scholarHairGrad)"
                    stroke="rgba(245, 203, 120, 0.36)"
                    strokeWidth="0.9"
                  />
                  {/* Layered Tousled Hair Locks & Clerestory Sunlight Catchlights */}
                  <path
                    d="M-16,-126 C-8,-116 -12,-102 -6,-90 M-2,-130 C4,-118 0,-102 6,-88 M10,-127 C17,-116 14,-100 18,-90"
                    stroke="rgba(164, 114, 72, 0.58)"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14,-128 C23,-118 25,-102 21,-88"
                    stroke="rgba(255, 224, 166, 0.55)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </g>

                {/* Carved Baroque Dark Oak Chair Finial Rising Behind Lower Torso */}
                <path
                  d="M-46,155 L-40,42 C-40,28 -30,22 -20,27 C-14,30 -10,16 0,14 C10,16 14,30 20,27 C30,22 40,28 40,42 L46,155 Z"
                  fill="url(#chairCarvedOak)"
                  stroke="rgba(245, 203, 120, 0.55)"
                  strokeWidth="1.5"
                />
                <circle cx="0" cy="28" r="7.5" fill="#4f2616" stroke="#f5cb78" strokeWidth="1.1" />
                <circle cx="-24" cy="36" r="4" fill="#3a1c10" stroke="#d9a65a" strokeWidth="0.9" />
                <circle cx="24" cy="36" r="4" fill="#3a1c10" stroke="#d9a65a" strokeWidth="0.9" />
              </g>
            </svg>
          </div>

          {/* Warm Sunlight Dust & Memory Stream Canvas */}
          <canvas ref={fxCanvasRef} className="library-fx-canvas" aria-hidden="true" />

          {/* Hero Library Title Header & Subtle Return Control */}
          <header className="library-stage-header">
            <div className="library-header-copy">
              <p className="library-eyebrow">STEP 08 // THE LIBRARY OF HUMANITY</p>
              <h1 id="library-sanctuary-heading" className="library-title">
                The Last Surviving Sanctuary
              </h1>
              <p className="library-lead">
                Select any illuminated collection in the library to restore a fragment of human memory.
              </p>
            </div>

            <div className="library-header-actions">
              <button
                type="button"
                className="library-exit-btn"
                onClick={handleBackwardExit}
                title="Step back outside the library doors into Step 7"
              >
                ↑ STEP BACK TO DOORS
              </button>
              <Link to="/" onClick={() => window.scrollTo(0, 0)} className="library-exit-btn">
                ← PROLOGUE
              </Link>
            </div>
          </header>

          {/* 360-Degree Antique Forgotten Volumes Orbiting Around the Seated Scholar */}
          <HeroKnowledgeUniverse
            visible
            onReadingChange={handleOrbitReadingChange}
            onBookClosed={handleOrbitBookClosed}
          />

          {/* Subtle Integrated Library Guidance */}
          {phase === 'idle' && !orbitBookOpenId && (
            <p className="library-scroll-note" aria-hidden="true">
              {restoredIds.length > 0
                ? `${restoredIds.length} / 6 forgotten volumes awakened • Scroll up ↑ to exit doors`
                : 'Six forgotten volumes orbit the sanctuary • Drag 360° or click any book'}
            </p>
          )}
        </div>

        {/* STEP D & E: Memory Restoration Parchment Folio Overlay (Integrated Over Library Table) */}
        {selectedCat && phase === 'restored' && (
          <div
            className="library-memory-folio"
            role="dialog"
            aria-modal="false"
            aria-labelledby="restored-category-heading"
          >
            <div className="folio-parchment-shell">
              <div className="folio-top-bar">
                <div className="folio-meta-group">
                  <span className="folio-archive-code">MEMORY RESTORED // {selectedCat.code}</span>
                  <h2 id="restored-category-heading" className="folio-title">
                    {selectedCat.title}
                  </h2>
                </div>
                <button
                  type="button"
                  className="folio-return-btn"
                  onClick={handleReturnToLibrary}
                >
                  ← RETURN TO READING TABLE
                </button>
              </div>

              <p className="folio-description">{selectedCat.description}</p>

              {/* Category-Specific Visual Showcase Inside Folio */}
              <CategoryShowcaseVisual id={selectedCat.id} />

              {/* Interactive Topic Selections Inside Category */}
              <div className="folio-topics-section">
                <p className="folio-topics-label">SELECT A SUBJECT TO EXAMINE PRESERVED RECORDS:</p>
                <div className="folio-topics-grid">
                  {selectedCat.topics.map((topic) => {
                    const isTopicOpen = activeTopic?.name === topic.name;
                    return (
                      <button
                        key={topic.name}
                        type="button"
                        className={`folio-topic-pill ${isTopicOpen ? 'folio-topic-pill--active' : ''}`}
                        onClick={() => {
                          setActiveTopic(topic);
                          playLibraryPage();
                        }}
                      >
                        {topic.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeTopic && (
                <div
                  key={activeTopic.name}
                  className="folio-topic-insight"
                  role="status"
                  aria-live="polite"
                >
                  <div className="topic-insight-layout">
                    <div className="topic-insight-artwork">
                      <TopicIllustrationSVG visual={activeTopic.visual} />
                    </div>
                    <div className="topic-insight-details">
                      <div className="topic-insight-badges">
                        <span className="insight-badge">{activeTopic.era}</span>
                        <span className="insight-badge insight-badge--origin">{activeTopic.origin}</span>
                      </div>
                      <h3 className="insight-topic-name">{activeTopic.name}</h3>
                      <p className="insight-topic-note">{activeTopic.note}</p>
                      <p className="insight-topic-preservation">
                        <strong>ARCHIVAL PRESERVATION:</strong> {activeTopic.preservation}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Antique Wood & Brass Integrated Library Footer */}
      <footer className="library-footer">
        <div className="library-footer-inner">
          <div className="library-footer-brand">
            <p className="library-footer-eyebrow">THE LAST HUMAN LIBRARY // ARCHIVE SANCTUARY</p>
            <h2 className="library-footer-title">Humanity’s Memory Preserved</h2>
            <p className="library-footer-desc">
              The Last Human Library is a dedicated organization preserving all of humanity’s
              knowledge—standing intact even if the world forgets everything.
            </p>
          </div>

          <div className="library-footer-divider" aria-hidden="true">
            <span>◆</span>
          </div>

          <div className="library-footer-credits">
            <div className="library-credit-cell">
              <span className="library-credit-label">TEAM NAME</span>
              <span className="library-credit-val">PIXEL PULSE</span>
            </div>
            <div className="library-credit-cell">
              <span className="library-credit-label">TEAM ID</span>
              <span className="library-credit-val">TEAM-26-0036</span>
            </div>
            <div className="library-credit-cell">
              <span className="library-credit-label">TEAM MEMBERS</span>
              <span className="library-credit-val">
                <span>Vikas K S</span>
                <span>Suhan M B</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
