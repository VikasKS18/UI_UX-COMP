import { memo, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './Step5Science.css';

gsap.registerPlugin(ScrollTrigger);

const SCIENCE_COLLECTIONS = [
  {
    id: 'math',
    code: 'SCI // 01',
    title: 'MATHEMATICS',
    formula: 'e^{iπ} + 1 = 0',
    detail: 'Logic. Numbers. Infinite possibilities.',
    archiveSummary: 'From Euclid and Aryabhata to Euler—humanity translated nature’s symmetries into timeless symbolic proofs.',
    x: 54,
    y: 34,
    mx: 28,
    my: 52,
    collapseAt: 0.3,
  },
  {
    id: 'physics',
    code: 'SCI // 02',
    title: 'PHYSICS',
    formula: 'E = mc² • ∇×E = -∂B/∂t',
    detail: 'Understand the laws of the universe.',
    archiveSummary: 'Laws of motion, electromagnetism, and relativity once unified matter, light, and spacetime under human reason.',
    x: 70,
    y: 34,
    mx: 72,
    my: 52,
    collapseAt: 0.39,
  },
  {
    id: 'astronomy',
    code: 'SCI // 03',
    title: 'SPACE & ASTRONOMY',
    formula: 'H₀ ≈ 70 km/s/Mpc',
    detail: 'Explore beyond limits.',
    archiveSummary: 'Celestial charts, telescopes, and orbital mechanics carried human sight across distant galaxies.',
    x: 86,
    y: 34,
    mx: 28,
    my: 65,
    collapseAt: 0.48,
  },
  {
    id: 'engineering',
    code: 'SCI // 04',
    title: 'ENGINEERING & INVENTIONS',
    formula: 'η = W_out / Q_in',
    detail: 'Turn ideas into reality.',
    archiveSummary: 'Precision engines, optical instruments, and distributed computation transformed raw theory into working machines.',
    x: 54,
    y: 62,
    mx: 72,
    my: 65,
    collapseAt: 0.57,
  },
  {
    id: 'medicine',
    code: 'SCI // 05',
    title: 'MEDICINE & BIOLOGY',
    formula: 'ATCG // 3.2×10⁹ BP',
    detail: 'Life. Science. Hope.',
    archiveSummary: 'Microscopy, anatomical atlases, and genetic sequences traced the fragile architecture of living cells.',
    x: 70,
    y: 62,
    mx: 28,
    my: 78,
    collapseAt: 0.66,
  },
  {
    id: 'chemistry',
    code: 'SCI // 06',
    title: 'CHEMISTRY',
    formula: 'PV = nRT • ΔG = ΔH - TΔS',
    detail: 'Discover the building blocks of matter.',
    archiveSummary: 'From ancient alchemy to the periodic table—chemistry decoded how atoms bond into stars, oceans, and life.',
    x: 86,
    y: 62,
    mx: 72,
    my: 78,
    collapseAt: 0.75,
  },
];

const FLOATING_EQUATIONS = [
  'E = mc²',
  'e^(iπ) + 1 = 0',
  'F = G(m₁m₂)/r²',
  'iℏ ∂ψ/∂t = Ĥψ',
  '∇·B = 0',
  '∑ 1/n² = π²/6',
  'PV = nRT',
  'ΔS ≥ 0',
  'a² + b² = c²',
  'λ = h / p',
  'φ = 1.61803...',
  'c = 299,792,458 m/s',
];

const HologramDiagram = memo(function HologramDiagram({ id }) {
  if (id === 'math') {
    return (
      <svg className="holo-diagram-svg" viewBox="0 0 120 84" fill="none" aria-hidden="true">
        {/* Precision Draftsman Set-Square Triangle & Geometry Cutout */}
        <polygon
          points="24,68 92,68 92,16"
          stroke="#F2F0ED"
          strokeOpacity="0.88"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <polygon
          points="45,58 80,58 80,31"
          stroke="#E02035"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Fine Ruler Graduations Along Hypotenuse */}
        <path
          d="M36 59 L40 63 M47 50 L51 54 M58 42 L62 46 M69 33 L73 37 M80 25 L84 29"
          stroke="#E02035"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M92 42 C102 42 106 54 96 68" stroke="rgba(224,32,53,0.65)" strokeWidth="1.15" />
      </svg>
    );
  }
  if (id === 'physics') {
    return (
      <svg className="holo-diagram-svg" viewBox="0 0 120 84" fill="none" aria-hidden="true">
        <ellipse cx="60" cy="42" rx="34" ry="12.5" transform="rotate(-30 60 42)" stroke="#E02035" strokeWidth="1.4" />
        <ellipse cx="60" cy="42" rx="34" ry="12.5" transform="rotate(30 60 42)" stroke="#F2F0ED" strokeOpacity="0.82" strokeWidth="1.25" />
        <ellipse cx="60" cy="42" rx="34" ry="12.5" transform="rotate(90 60 42)" stroke="rgba(224,32,53,0.72)" strokeWidth="1.2" />
        <circle cx="60" cy="42" r="4.5" fill="#E02035" />
        <circle cx="88" cy="26" r="2.3" fill="#F2F0ED" />
        <circle cx="32" cy="58" r="2.3" fill="#E02035" />
      </svg>
    );
  }
  if (id === 'medicine') {
    return (
      <svg className="holo-diagram-svg" viewBox="0 0 120 84" fill="none" aria-hidden="true">
        {/* Vertical / Tilted DNA Double Helix */}
        <g transform="rotate(34 60 42)">
          <path d="M36 16 C36 30 84 30 84 42 C84 54 36 54 36 68" stroke="#E02035" strokeWidth="1.65" strokeLinecap="round" />
          <path d="M84 16 C84 30 36 30 36 42 C36 54 84 54 84 68" stroke="#F2F0ED" strokeOpacity="0.82" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="42" y1="22" x2="78" y2="22" stroke="rgba(242,240,237,0.65)" strokeWidth="1.1" />
          <line x1="46" y1="30" x2="74" y2="30" stroke="rgba(224,32,53,0.75)" strokeWidth="1.1" />
          <line x1="46" y1="54" x2="74" y2="54" stroke="rgba(224,32,53,0.75)" strokeWidth="1.1" />
          <line x1="42" y1="62" x2="78" y2="62" stroke="rgba(242,240,237,0.65)" strokeWidth="1.1" />
        </g>
      </svg>
    );
  }
  if (id === 'engineering') {
    return (
      <svg className="holo-diagram-svg" viewBox="0 0 120 84" fill="none" aria-hidden="true">
        {/* Large Precision Spur Gear */}
        <g transform="translate(46, 48)">
          <circle cx="0" cy="0" r="19" stroke="#E02035" strokeWidth="3.8" strokeDasharray="4.6 3.9" />
          <circle cx="0" cy="0" r="14.5" stroke="#F2F0ED" strokeOpacity="0.86" strokeWidth="1.35" />
          <circle cx="0" cy="0" r="6" stroke="#E02035" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="2" fill="#F2F0ED" />
        </g>
        {/* Meshed Secondary Pinion Gear */}
        <g transform="translate(76, 26)">
          <circle cx="0" cy="0" r="12" stroke="#F2F0ED" strokeOpacity="0.84" strokeWidth="3" strokeDasharray="3.6 3.2" />
          <circle cx="0" cy="0" r="8.5" stroke="#E02035" strokeWidth="1.25" />
          <circle cx="0" cy="0" r="3" fill="#E02035" />
        </g>
      </svg>
    );
  }
  if (id === 'chemistry') {
    return (
      <svg className="holo-diagram-svg" viewBox="0 0 120 84" fill="none" aria-hidden="true">
        {/* Erlenmeyer Lab Flask + Bubbling Solution */}
        <path
          d="M52 14 H68 M54 14 V32 L36 66 C34.5 69 36.8 72 40 72 H80 C83.2 72 85.5 69 84 66 L66 32 V14"
          stroke="#F2F0ED"
          strokeOpacity="0.88"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path d="M41 56 Q52 51 60 55 T79 56 L82.5 66 C83 68 81.5 70 79 70 H41 C38.5 70 37 68 37.5 66 Z" fill="rgba(224,32,53,0.22)" stroke="#E02035" strokeWidth="1.25" />
        <circle cx="52" cy="61" r="2.2" fill="#E02035" />
        <circle cx="64" cy="63" r="1.8" fill="#F2F0ED" />
        <circle cx="60" cy="45" r="2" stroke="#E02035" strokeWidth="1.1" />
        <circle cx="56" cy="24" r="1.5" fill="#E02035" />
      </svg>
    );
  }
  return (
    <svg className="holo-diagram-svg" viewBox="0 0 120 84" fill="none" aria-hidden="true">
      {/* Space & Astronomy Ringed Planet + Starry Horizon */}
      <circle cx="60" cy="42" r="18" fill="rgba(181,18,38,0.16)" stroke="#F2F0ED" strokeOpacity="0.88" strokeWidth="1.4" />
      <ellipse cx="60" cy="43" rx="38" ry="10.5" transform="rotate(-18 60 43)" stroke="#E02035" strokeWidth="1.5" />
      <path d="M46 37 C54 31 66 31 73 37" stroke="rgba(224,32,53,0.68)" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="24" cy="24" r="1.6" fill="#F2F0ED" />
      <circle cx="95" cy="22" r="2" fill="#E02035" />
      <circle cx="92" cy="64" r="1.5" fill="#F2F0ED" />
    </svg>
  );
});

export function Step5Science({ isActiveChapter = false, resetSignal = 0 }) {
  const sectionRef = useRef(null);
  const zoomWorldRef = useRef(null);
  const inspectOverlayRef = useRef(null);
  const canvasRef = useRef(null);
  const holoRefs = useRef({});
  const particlesRef = useRef([]);
  const progressRef = useRef(0);
  const isActiveRef = useRef(isActiveChapter);
  const scrollCollapsedRef = useRef(new Set());
  const collapseSfxCountRef = useRef(0);
  const inspectTimersRef = useRef([]);

  const reducedMotion = useReducedMotion();
  const tier = useResponsiveTier();
  const { setStoryStage, playScienceCollapse, playScienceError } = useCinematicMusic();

  const [collapsedIds, setCollapsedIds] = useState([]);
  const [inspectedIds, setInspectedIds] = useState([]);
  const [activeSubject, setActiveSubject] = useState(null);
  const [inspectPhase, setInspectPhase] = useState('idle'); // 'idle' | 'zooming' | 'error' | 'returning'
  const [storyBeat, setStoryBeat] = useState(1);

  useEffect(() => {
    isActiveRef.current = isActiveChapter;
  }, [isActiveChapter]);

  const spawnHoloParticles = useCallback(
    (id, intensity = 1) => {
      const secEl = sectionRef.current;
      const el = holoRefs.current[id];
      if (!secEl || !el) return;

      const sRect = secEl.getBoundingClientRect();
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) return;

      const cx = rect.left - sRect.left + rect.width * 0.5;
      const cy = rect.top - sRect.top + rect.height * 0.5;
      const count = Math.round((tier === 'mobile' ? 18 : 30) * intensity);

      for (let i = 0; i < count; i += 1) {
        const isSilver = i % 3 === 0;
        const isSoftWhite = i % 7 === 0;
        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * rect.width * 0.85,
          y: cy + (Math.random() - 0.5) * rect.height * 0.85,
          vx: (Math.random() - 0.5) * 1.15,
          vy: -(0.35 + Math.random() * 1.35),
          size: 1.0 + Math.random() * 2.2,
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
    },
    [tier]
  );

  const clearInspectTimers = useCallback(() => {
    inspectTimersRef.current.forEach((tid) => window.clearTimeout(tid));
    inspectTimersRef.current = [];
  }, []);

  const exitInspectImmediate = useCallback(() => {
    clearInspectTimers();
    const world = zoomWorldRef.current;
    if (world) {
      gsap.killTweensOf(world);
      gsap.to(world, {
        scale: 1,
        duration: 0.65,
        ease: 'power3.inOut',
        onComplete: () => {
          gsap.set(world, { clearProps: 'transform,transformOrigin' });
        },
      });
    }
    setInspectPhase('idle');
    setActiveSubject(null);
  }, [clearInspectTimers]);

  const resetAllScience = useCallback(() => {
    clearInspectTimers();
    scrollCollapsedRef.current.clear();
    setCollapsedIds([]);
    setInspectedIds([]);
    setActiveSubject(null);
    setInspectPhase('idle');
    setStoryBeat(1);

    const world = zoomWorldRef.current;
    if (world) {
      gsap.killTweensOf(world);
      gsap.set(world, { clearProps: 'transform,transformOrigin' });
    }

    SCIENCE_COLLECTIONS.forEach((col) => {
      const el = holoRefs.current[col.id];
      if (el) {
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: 'opacity,transform,filter' });
      }
    });
  }, [clearInspectTimers]);

  useEffect(() => {
    return () => clearInspectTimers();
  }, [clearInspectTimers]);

  // Directional side crimson shadow ONLY while moving pointer toward an option; turns off when idle/left/clicked
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || tier === 'mobile' || reducedMotion) return undefined;

    let rafId = null;
    let idleTimer = null;
    let lastEvent = null;

    const resetCards = () => {
      SCIENCE_COLLECTIONS.forEach((col) => {
        const el = holoRefs.current[col.id];
        if (!el) return;
        el.style.setProperty('--holo-prox', '0');
        el.style.setProperty('--holo-side-x', '0px');
        el.style.setProperty('--holo-side-left', '0');
        el.style.setProperty('--holo-side-right', '0');
      });
    };

    const updateProximity = () => {
      rafId = null;
      const ev = lastEvent;
      if (!ev || inspectPhase !== 'idle') {
        resetCards();
        return;
      }

      const mx = ev.clientX;
      const my = ev.clientY;
      const maxDist = 145;

      SCIENCE_COLLECTIONS.forEach((col) => {
        const el = holoRefs.current[col.id];
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width === 0) return;

        const dxEdge = Math.max(rect.left - mx, 0, mx - rect.right);
        const dyEdge = Math.max(rect.top - my, 0, my - rect.bottom);
        const dist = Math.hypot(dxEdge, dyEdge);

        if (dist >= maxDist) {
          el.style.setProperty('--holo-prox', '0');
          el.style.setProperty('--holo-side-x', '0px');
          el.style.setProperty('--holo-side-left', '0');
          el.style.setProperty('--holo-side-right', '0');
          return;
        }

        const prox = 1 - dist / maxDist;
        const centerX = rect.left + rect.width * 0.5;
        const sideDir = Math.max(-1, Math.min(1, (mx - centerX) / (rect.width * 0.55)));
        const sideX = sideDir * 18 * prox;
        const leftStrength = sideDir <= 0 ? prox : prox * 0.42;
        const rightStrength = sideDir >= 0 ? prox : prox * 0.42;

        el.style.setProperty('--holo-prox', prox.toFixed(3));
        el.style.setProperty('--holo-side-x', `${sideX.toFixed(1)}px`);
        el.style.setProperty('--holo-side-left', leftStrength.toFixed(3));
        el.style.setProperty('--holo-side-right', rightStrength.toFixed(3));
      });
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch' || inspectPhase !== 'idle') return;
      lastEvent = { clientX: e.clientX, clientY: e.clientY };
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProximity);
      }
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        resetCards();
      }, 420);
    };

    const onPointerLeave = () => {
      lastEvent = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }
      resetCards();
    };

    if (inspectPhase !== 'idle') {
      resetCards();
    }

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave, { passive: true });
    return () => {
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
    };
  }, [inspectPhase, reducedMotion, tier]);

  useEffect(() => {
    if (resetSignal > 0) {
      resetAllScience();
    }
  }, [resetSignal, resetAllScience]);

  // Canvas 2D Engine: Floating Equations + Dust/Smoke + Knowledge Collapse Particles + Last Signal Stream
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const eqCount = tier === 'mobile' ? 10 : tier === 'tablet' ? 18 : 24;
    const dustCount = tier === 'mobile' ? 30 : tier === 'tablet' ? 54 : 84;
    const docFragCount = tier === 'mobile' ? 6 : 12;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = false;

    const equations = Array.from({ length: eqCount }, (_, i) => ({
      text: FLOATING_EQUATIONS[i % FLOATING_EQUATIONS.length],
      x: 0.25 + Math.random() * 0.68,
      y: 0.14 + Math.random() * 0.72,
      vy: -(0.00012 + Math.random() * 0.0002),
      vx: (Math.random() - 0.5) * 0.0001,
      size: 10 + Math.random() * 4,
      phase: Math.random() * Math.PI * 2,
    }));

    const dust = Array.from({ length: dustCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.65 + Math.random() * 1.5,
      vy: -(0.00014 + Math.random() * 0.00026),
      vx: (Math.random() - 0.5) * 0.00012,
      alpha: 0.14 + Math.random() * 0.34,
      phase: Math.random() * Math.PI * 2,
      isSilver: i % 3 === 0,
    }));

    const detachedDocs = Array.from({ length: docFragCount }, (_, i) => ({
      x: 0.2 + Math.random() * 0.65,
      y: 0.28 + Math.random() * 0.55,
      w: 14 + Math.random() * 16,
      h: 18 + Math.random() * 18,
      rot: (Math.random() - 0.5) * 0.9,
      vRot: (Math.random() - 0.5) * 0.004,
      vy: -(0.00022 + Math.random() * 0.00028),
      phase: Math.random() * Math.PI * 2,
      isBlueprint: i % 2 === 0,
    }));

    const signalStream = Array.from({ length: tier === 'mobile' ? 10 : 18 }, (_, i) => ({
      t: i / (tier === 'mobile' ? 10 : 18),
      speed: 0.0022 + Math.random() * 0.0018,
      offset: (Math.random() - 0.5) * 26,
      r: 1.2 + Math.random() * 1.6,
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
      const p = progressRef.current;

      // Darkness & shutdown fade after 0.72
      const systemStrength = Math.max(0.06, 1 - Math.max(0, (p - 0.66) * 2.9));
      const crimsonShift = Math.min(1, p * 2.2);

      // 1. Dust & faint smoke particles
      for (let i = 0; i < dust.length; i += 1) {
        const d = dust[i];
        if (!reducedMotion) {
          d.y += d.vy;
          d.x += d.vx;
          if (d.y < -0.02) d.y = 1.02;
          if (d.x < -0.02) d.x = 1.02;
          if (d.x > 1.02) d.x = -0.02;
        }
        const pulse = reducedMotion ? 1 : 0.65 + 0.35 * Math.sin(now * 0.0015 + d.phase);
        const alpha = d.alpha * pulse * Math.max(0.2, systemStrength);
        const color = d.isSilver ? '191, 195, 201' : '181, 18, 38';
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x * width, d.y * height, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Floating mathematical equations & physics formulas (turn crimson before fading out)
      if (systemStrength > 0.1) {
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let i = 0; i < equations.length; i += 1) {
          const eq = equations[i];
          if (!reducedMotion) {
            eq.y += eq.vy;
            eq.x += eq.vx + Math.sin(now * 0.0008 + eq.phase) * 0.00004;
            if (eq.y < 0.08) eq.y = 0.92;
          }
          const shimmer = 0.7 + 0.3 * Math.sin(now * 0.002 + eq.phase);
          const alpha = 0.38 * shimmer * systemStrength;
          ctx.font = `500 ${eq.size}px 'JetBrains Mono', monospace`;
          ctx.fillStyle =
            crimsonShift > 0.35 || i % 3 === 0
              ? `rgba(224, 32, 53, ${(alpha * 1.15).toFixed(3)})`
              : `rgba(191, 195, 201, ${alpha.toFixed(3)})`;
          ctx.fillText(eq.text, eq.x * width, eq.y * height);
        }
        ctx.restore();
      }

      // 3. Detached research documents & blueprints floating up as collapse progresses (0.30..0.82)
      if (p > 0.25 && systemStrength > 0.12) {
        const docVis = Math.min(1, (p - 0.25) / 0.16) * systemStrength;
        ctx.save();
        for (let i = 0; i < detachedDocs.length; i += 1) {
          const doc = detachedDocs[i];
          if (!reducedMotion) {
            doc.y += doc.vy;
            doc.rot += doc.vRot;
            if (doc.y < 0.06) doc.y = 0.88;
          }
          ctx.save();
          ctx.translate(doc.x * width, doc.y * height);
          ctx.rotate(doc.rot + Math.sin(now * 0.001 + doc.phase) * 0.08);
          ctx.fillStyle = doc.isBlueprint
            ? `rgba(27, 27, 31, ${(0.55 * docVis).toFixed(3)})`
            : `rgba(242, 240, 237, ${(0.08 * docVis).toFixed(3)})`;
          ctx.strokeStyle = doc.isBlueprint
            ? `rgba(224, 32, 53, ${(0.45 * docVis).toFixed(3)})`
            : `rgba(191, 195, 201, ${(0.35 * docVis).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.fillRect(-doc.w * 0.5, -doc.h * 0.5, doc.w, doc.h);
          ctx.strokeRect(-doc.w * 0.5, -doc.h * 0.5, doc.w, doc.h);
          ctx.restore();
        }
        ctx.restore();
      }

      // 4. Hologram disintegration particles
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const embers = particlesRef.current;
      for (let i = embers.length - 1; i >= 0; i -= 1) {
        const pt = embers[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.99;
        pt.life -= pt.decay;
        if (pt.life <= 0) {
          embers.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${pt.color}, ${(pt.life * 0.92).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 5. Special Cinematic Moment (The Last Signal): few red particles drift toward faint library silhouette
      if (p >= 0.84) {
        const sigFactor = Math.min(1, (p - 0.84) / 0.12);
        const startX = width * 0.5;
        const startY = height * 0.56;
        const targetX = width * 0.5;
        const targetY = height * 0.2;

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < signalStream.length; i += 1) {
          const sp = signalStream[i];
          if (!reducedMotion) {
            sp.t += sp.speed;
            if (sp.t > 1) sp.t = 0;
          }
          const px = startX + (targetX - startX) * sp.t + sp.offset * Math.sin(sp.t * Math.PI);
          const py = startY + (targetY - startY) * sp.t;
          const alpha = Math.sin(sp.t * Math.PI) * 0.78 * sigFactor;
          ctx.fillStyle = `rgba(224, 32, 53, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, sp.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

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

  // Interactive In-Page Full-Screen Cinematic Zoom-In -> Error + SFX -> Smooth Zoom Back to Lab
  const handleHoloInspect = useCallback(
    (col, idx) => {
      if (scrollCollapsedRef.current.has(col.id) || inspectPhase !== 'idle') {
        return;
      }

      clearInspectTimers();
      setActiveSubject(col);
      setInspectPhase('zooming');
      playScienceCollapse(collapseSfxCountRef.current || idx);
      collapseSfxCountRef.current += 1;

      const world = zoomWorldRef.current;
      const originX = tier === 'mobile' ? col.mx : col.x;
      const originY = tier === 'mobile' ? col.my : col.y;
      const zoomScale = tier === 'mobile' ? 1.55 : 2.18;

      if (world) {
        gsap.killTweensOf(world);
        gsap.set(world, { transformOrigin: `${originX}% ${originY}%` });
        if (!reducedMotion) {
          gsap.to(world, {
            scale: zoomScale,
            duration: 0.78,
            ease: 'power3.out',
          });
        }
      }

      // Trigger Error Phase + Descending Error SFX + Hologram Data Particle Fracture
      const tError = window.setTimeout(() => {
        setInspectPhase('error');
        playScienceError();
        spawnHoloParticles(col.id, 1.5);
        setInspectedIds((prev) => (prev.includes(col.id) ? prev : [...prev, col.id]));
      }, 980);

      // Begin Smooth Return Zoom Out Back to Exact Same Laboratory View
      const tReturn = window.setTimeout(() => {
        setInspectPhase('returning');
        const overlay = inspectOverlayRef.current;
        if (overlay && !reducedMotion) {
          gsap.to(overlay, {
            opacity: 0,
            scale: 0.95,
            duration: 0.52,
            ease: 'power2.in',
          });
        }
        if (world && !reducedMotion) {
          gsap.to(world, {
            scale: 1,
            duration: 0.78,
            ease: 'power3.inOut',
            onComplete: () => {
              gsap.set(world, { clearProps: 'transform,transformOrigin' });
            },
          });
        }
      }, 3050);

      // Clear Inspection State so Visitor Can Select Another Subject Immediately
      const tDone = window.setTimeout(() => {
        setInspectPhase('idle');
        setActiveSubject(null);
      }, 3850);

      inspectTimersRef.current = [tError, tReturn, tDone];
    },
    [clearInspectTimers, inspectPhase, playScienceCollapse, playScienceError, reducedMotion, spawnHoloParticles, tier]
  );

  useEffect(() => {
    const overlay = inspectOverlayRef.current;
    if (!activeSubject || !overlay || reducedMotion) return;
    gsap.fromTo(
      overlay,
      { opacity: 0, scale: 0.94 },
      { opacity: 1, scale: 1, duration: 0.55, delay: 0.12, ease: 'power2.out' }
    );
  }, [activeSubject, reducedMotion]);

  useEffect(() => {
    if (inspectPhase === 'idle') return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        exitInspectImmediate();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exitInspectImmediate, inspectPhase]);

  // Scroll-Driven Knowledge Collapse + Laboratory Blackout + The Last Signal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const setupScroll = (scrollLen) => {
        resetAllScience();
        const links = section.querySelectorAll('.sci-network-link');
        const lights = section.querySelectorAll('.lab-light-bay');
        const labProps = section.querySelector('.science-lab-architecture');
        const headingEl = section.querySelector('.sci-heading-wrap');
        const b1 = section.querySelector('.sci-beat--1');
        const b2 = section.querySelector('.sci-beat--2');
        const b3 = section.querySelector('.sci-beat--3');
        const b4 = section.querySelector('.sci-beat--4');
        const finalStmt = section.querySelector('.sci-final-statement');
        const lastSignal = section.querySelector('.sci-last-signal');
        const signalBridge = section.querySelector('.sci-signal-bridge');

        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: `+=${scrollLen}`,
          pin: '.science-pinned-stage',
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 2,
          invalidateOnRefresh: true,
          onLeaveBack: () => {
            resetAllScience();
          },
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;

            let beat = 1;
            if (p >= 0.86) beat = 6;
            else if (p >= 0.76) beat = 5;
            else if (p >= 0.6) beat = 4;
            else if (p >= 0.4) beat = 3;
            else if (p >= 0.22) beat = 2;

            setStoryBeat((prev) => (prev === beat ? prev : beat));
            if (isActiveRef.current) {
              if (beat <= 2) setStoryStage('science-active');
              else if (beat <= 4) setStoryStage('science-collapse');
              else setStoryStage('science-signal');
            }

            // 1. Progressive destabilization & collapse of the 5 scientific holograms (GPU transform/opacity only)
            const newlyCollapsed = [];
            const newlyRestored = [];
            SCIENCE_COLLECTIONS.forEach((col, idx) => {
              const el = holoRefs.current[col.id];
              if (!el) return;

              const warnStart = col.collapseAt - 0.11;
              if (p >= col.collapseAt) {
                const span = Math.min(1, (p - col.collapseAt) / 0.08);
                if (!scrollCollapsedRef.current.has(col.id)) {
                  scrollCollapsedRef.current.add(col.id);
                  spawnHoloParticles(col.id, 1.15);
                  newlyCollapsed.push(col.id);
                }
                el.dataset.unstable = 'true';
                gsap.set(el, {
                  opacity: Math.max(0, 1 - span),
                  y: -span * 22,
                  scale: 1 - span * 0.06,
                });
              } else {
                if (scrollCollapsedRef.current.has(col.id)) {
                  scrollCollapsedRef.current.delete(col.id);
                  newlyRestored.push(col.id);
                }
                const isUnstable = p >= warnStart;
                el.dataset.unstable = isUnstable ? 'true' : 'false';
                const jitterX = isUnstable ? Math.sin(p * 180 + idx * 2.1) * 3.5 : 0;
                gsap.set(el, { opacity: 1, x: jitterX, y: 0, scale: 1 });
              }
            });

            if (newlyCollapsed.length > 0 || newlyRestored.length > 0) {
              setCollapsedIds((prev) => {
                let next = prev;
                if (newlyRestored.length > 0) {
                  next = next.filter((id) => !newlyRestored.includes(id));
                }
                if (newlyCollapsed.length > 0) {
                  const missing = newlyCollapsed.filter((id) => !next.includes(id));
                  if (missing.length > 0) next = [...next, ...missing];
                }
                return next;
              });
            }

            // 2. Digital network links disconnecting progressively
            links.forEach((link, idx) => {
              const cutAt = 0.28 + idx * 0.09;
              const fade = p >= cutAt ? Math.max(0, 1 - (p - cutAt) / 0.1) : 1;
              gsap.set(link, {
                opacity: fade * 0.68,
                strokeDashoffset: p >= cutAt ? (p - cutAt) * 180 : 0,
              });
            });

            // 3. Laboratory overhead lights & server bays shut down one by one
            lights.forEach((bay, idx) => {
              const shutAt = 0.54 + idx * 0.075;
              const opacity = p >= shutAt ? Math.max(0.05, 1 - (p - shutAt) / 0.08) : 1;
              gsap.set(bay, { opacity });
            });

            // Subtle blackout of physical lab environment in final phase (0.74 -> 0.90)
            const blackout = p >= 0.74 ? Math.min(0.84, ((p - 0.74) / 0.16) * 0.84) : 0;
            if (labProps) {
              gsap.set(labProps, { opacity: 1 - blackout * 0.75 });
            }

            if (headingEl) {
              const ho = p < 0.72 ? 1 : Math.max(0, 1 - (p - 0.72) / 0.07);
              gsap.set(headingEl, { opacity: ho });
            }

            if (b1) {
              const o1 = p < 0.2 ? 1 : p < 0.26 ? Math.max(0, 1 - (p - 0.2) / 0.06) : 0;
              gsap.set(b1, { opacity: o1, y: (1 - o1) * -10 });
            }
            if (b2) {
              let o2 = 0;
              if (p >= 0.22 && p < 0.28) o2 = (p - 0.22) / 0.06;
              else if (p >= 0.28 && p < 0.39) o2 = 1;
              else if (p >= 0.39 && p < 0.45) o2 = Math.max(0, 1 - (p - 0.39) / 0.06);
              gsap.set(b2, { opacity: o2, y: (1 - o2) * 10 });
            }
            if (b3) {
              let o3 = 0;
              if (p >= 0.41 && p < 0.47) o3 = (p - 0.41) / 0.06;
              else if (p >= 0.47 && p < 0.58) o3 = 1;
              else if (p >= 0.58 && p < 0.64) o3 = Math.max(0, 1 - (p - 0.58) / 0.06);
              gsap.set(b3, { opacity: o3, y: (1 - o3) * 10 });
            }
            if (b4) {
              let o4 = 0;
              if (p >= 0.6 && p < 0.66) o4 = (p - 0.6) / 0.06;
              else if (p >= 0.66 && p < 0.74) o4 = 1;
              else if (p >= 0.74 && p < 0.79) o4 = Math.max(0, 1 - (p - 0.74) / 0.05);
              gsap.set(b4, { opacity: o4, y: (1 - o4) * 10 });
            }

            // Final Statement before The Last Signal
            if (finalStmt) {
              let of = 0;
              if (p >= 0.76 && p < 0.81) of = (p - 0.76) / 0.05;
              else if (p >= 0.81 && p < 0.86) of = 1;
              else if (p >= 0.86 && p < 0.9) of = Math.max(0, 1 - (p - 0.86) / 0.04);
              gsap.set(finalStmt, { opacity: of, y: (1 - of) * 14 });
            }

            // 5. Special Cinematic Moment — THE LAST SIGNAL
            if (lastSignal) {
              const os = p >= 0.87 ? Math.min(1, (p - 0.87) / 0.06) : 0;
              gsap.set(lastSignal, { opacity: os, scale: 0.96 + os * 0.04 });
            }
            if (signalBridge) {
              const ob = p >= 0.93 ? Math.min(1, (p - 0.93) / 0.05) : 0;
              gsap.set(signalBridge, { opacity: ob, y: (1 - ob) * 10 });
            }
          },
        });

        return () => st.kill();
      };

      mm.add('(min-width: 1024px)', () => setupScroll(2250));
      mm.add('(min-width: 768px) and (max-width: 1023px)', () => setupScroll(1900));
      mm.add('(max-width: 767px)', () => setupScroll(1100));

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, resetAllScience, setStoryStage, spawnHoloParticles]);

  const activeCollections = SCIENCE_COLLECTIONS.length - collapsedIds.length;

  return (
    <section
      id="step-5-anchor"
      ref={sectionRef}
      className={`science-chapter ${reducedMotion ? 'science-chapter--reduced' : ''} ${
        inspectPhase !== 'idle' ? 'science-chapter--inspecting' : ''
      }`}
      aria-labelledby="science-chapter-heading"
    >
      <div className="science-pinned-stage">
        <div ref={zoomWorldRef} className="science-zoom-world">
          <div className="science-lab-fog" aria-hidden="true" />
          <canvas ref={canvasRef} className="science-canvas" aria-hidden="true" />

          {/* Abandoned Laboratory + Shattered Observatory + Server Racks Architecture */}
          <div className="science-lab-architecture" aria-hidden="true">
          {/* Overhead Shut-Down Lighting Bays */}
          <div className="lab-light-bays">
            <span className="lab-light-bay lab-light-bay--1" />
            <span className="lab-light-bay lab-light-bay--2" />
            <span className="lab-light-bay lab-light-bay--3" />
            <span className="lab-light-bay lab-light-bay--4" />
          </div>

          <svg
            className="science-room-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Shattered Observatory Dome Arch Framing Distant Library */}
            <path
              d="M210 860 C235 320 430 92 720 92 C1010 92 1205 320 1230 860"
              stroke="rgba(191, 195, 201, 0.16)"
              strokeWidth="2.4"
            />
            <path
              d="M285 860 C310 385 470 165 720 165 C970 165 1130 385 1155 860"
              stroke="rgba(181, 18, 38, 0.24)"
              strokeWidth="1.4"
              strokeDasharray="16 10"
            />
            {/* Cracked dome ribs */}
            <path
              d="M440 165 L520 350 M995 165 L915 350 M720 92 L720 220"
              stroke="rgba(191, 195, 201, 0.1)"
              strokeWidth="1.2"
            />

            {/* Back Blackboard Wall With Faint Formulas */}
            <rect
              x="310"
              y="265"
              width="420"
              height="185"
              rx="2"
              fill="rgba(27, 27, 31, 0.42)"
              stroke="rgba(191, 195, 201, 0.14)"
              strokeWidth="1.2"
            />
            <path
              d="M342 325 C382 292 435 356 495 318 C545 292 595 355 660 320"
              stroke="rgba(242, 240, 237, 0.14)"
              strokeWidth="1.1"
              strokeDasharray="6 4"
            />
            <circle cx="595" cy="365" r="28" stroke="rgba(224, 32, 53, 0.22)" strokeWidth="1" />

            {/* Lower Horizon Telescope Silhouette (from Ruined Observatory Reference) */}
            <g opacity="0.62">
              <path d="M510 860 L542 745 L568 745 L600 860 Z" fill="#080808" stroke="rgba(191,195,201,0.22)" strokeWidth="1.2" />
              <path d="M495 752 L645 642 L666 670 L516 780 Z" fill="#1B1B1F" stroke="rgba(224, 32, 53, 0.35)" strokeWidth="1.3" />
              <ellipse cx="655" cy="656" rx="10" ry="18" transform="rotate(-36 655 656)" stroke="#E02035" strokeWidth="1.3" />
            </g>

            {/* Left Abandoned Research Bench: Microscope, Flasks & Manuscript Stacks */}
            <g opacity="0.88">
              <rect x="30" y="758" width="430" height="14" fill="#1B1B1F" stroke="rgba(181,18,38,0.45)" strokeWidth="1.2" />
              <path d="M62 772 L70 900 M412 772 L404 900" stroke="#080808" strokeWidth="12" />
              {/* Stacked Books & Loose Manuscripts */}
              <rect x="65" y="728" width="95" height="30" fill="#080808" stroke="rgba(191,195,201,0.26)" strokeWidth="1" />
              <rect x="74" y="710" width="76" height="18" fill="#1B1B1F" stroke="rgba(191,195,201,0.22)" strokeWidth="1" />
              {/* Microscope Silhouette */}
              <path
                d="M94 710 L132 710 L132 698 L120 698 C128 672 126 644 108 625 L124 585 L108 578 L92 622 C84 644 86 675 94 698 Z"
                fill="#1B1B1F"
                stroke="rgba(242, 240, 237, 0.36)"
                strokeWidth="1.2"
              />
              {/* Flask & Test Tube Rack */}
              <path d="M244 758 L266 710 L266 686 L280 686 L280 710 L302 758 Z" fill="rgba(181,18,38,0.2)" stroke="rgba(224,32,53,0.48)" strokeWidth="1.2" />
              <rect x="330" y="704" width="66" height="54" stroke="rgba(191,195,201,0.24)" strokeWidth="1" />
              <line x1="344" y1="690" x2="344" y2="754" stroke="rgba(242,240,237,0.35)" strokeWidth="3" />
              <line x1="362" y1="690" x2="362" y2="754" stroke="rgba(224,32,53,0.5)" strokeWidth="3" />
              <line x1="380" y1="690" x2="380" y2="754" stroke="rgba(242,240,237,0.3)" strokeWidth="3" />
            </g>

            {/* Right Futuristic Server Racks & Glowing Crimson CRT Monitors + Detached Cables */}
            <g opacity="0.92">
              <rect x="1080" y="255" width="118" height="585" fill="#080808" stroke="rgba(191,195,201,0.24)" strokeWidth="1.2" />
              <rect x="1212" y="220" width="145" height="630" fill="#080808" stroke="rgba(181,18,38,0.42)" strokeWidth="1.3" />
              {/* Server Terminal Screens & Crimson LEDs */}
              <rect x="1098" y="310" width="82" height="66" fill="#1B1B1F" stroke="#E02035" strokeWidth="1.2" />
              <rect x="1232" y="275" width="104" height="78" fill="#1B1B1F" stroke="rgba(224,32,53,0.75)" strokeWidth="1.3" />
              <line x1="1108" y1="328" x2="1166" y2="328" stroke="#E02035" strokeWidth="1.2" />
              <line x1="1108" y1="342" x2="1150" y2="342" stroke="rgba(242,240,237,0.5)" strokeWidth="1" />
              <circle cx="1250" cy="410" r="3" fill="#E02035" />
              <circle cx="1264" cy="410" r="3" fill="#E02035" />
              <circle cx="1250" cy="445" r="3" fill="#B51226" />
              {/* Detached Hanging Network Cables */}
              <path
                d="M1085 520 C1020 630 1015 780 945 865 M1212 560 C1120 675 1135 815 1045 875 M1120 640 C1065 730 1030 820 980 880"
                stroke="rgba(181, 18, 38, 0.52)"
                strokeWidth="2.1"
              />
              {/* Detached Drive Units on Lab Floor */}
              <polygon points="890,855 945,846 968,864 912,874" fill="#1B1B1F" stroke="rgba(191,195,201,0.35)" strokeWidth="1" />
              <polygon points="995,866 1045,858 1068,874 1016,884" fill="#1B1B1F" stroke="rgba(224,32,53,0.45)" strokeWidth="1" />
            </g>

            {/* Disconnecting Digital Network Graph Lines Across Room */}
            <g className="sci-network-lines">
              <path className="sci-network-link" d="M705 220 L1098 340" stroke="#E02035" strokeWidth="1.15" strokeDasharray="10 6" />
              <path className="sci-network-link" d="M648 510 L1085 480" stroke="#BFC3C9" strokeWidth="1" strokeDasharray="8 6" />
              <path className="sci-network-link" d="M920 340 L1180 515" stroke="#E02035" strokeWidth="1.1" strokeDasharray="10 7" />
              <path className="sci-network-link" d="M645 656 L920 340" stroke="#E02035" strokeWidth="1" strokeDasharray="7 7" />
              <path className="sci-network-link" d="M1120 205 L920 340" stroke="#BFC3C9" strokeWidth="1" strokeDasharray="8 6" />
            </g>
          </svg>
        </div>

        {/* Six Rectangular Archival Subject Cards (3-column x 2-row grid on right) */}
        <div className="holo-collections-field">
          {SCIENCE_COLLECTIONS.map((col, idx) => {
            const isCollapsed = collapsedIds.includes(col.id);
            const isInspected = inspectedIds.includes(col.id);
            const isZoomTarget = activeSubject?.id === col.id;

            return (
              <button
                key={col.id}
                ref={(el) => {
                  if (el) holoRefs.current[col.id] = el;
                }}
                type="button"
                className={`science-holo ${isZoomTarget ? 'science-holo--selected' : ''} ${
                  isInspected ? 'science-holo--inspected' : ''
                } ${isCollapsed ? 'science-holo--collapsed' : ''}`}
                style={{
                  '--holo-delay': `${(idx * 0.45).toFixed(2)}s`,
                }}
                onClick={() => handleHoloInspect(col, idx)}
                disabled={isCollapsed || inspectPhase !== 'idle'}
                aria-label={`Inspect ${col.title} scientific record in laboratory`}
              >
                <span className="holo-reticle" aria-hidden="true" />
                <div className="holo-icon-wrap">
                  <HologramDiagram id={col.id} />
                </div>
                <span className="holo-title">{col.title}</span>
                <span className="holo-detail">{col.detail}</span>
                {isInspected && <span className="holo-inspected-tag">SIGNAL LOST</span>}
              </button>
            );
          })}
        </div>
        </div>

        {/* Full-Screen In-Page Laboratory Zoom Inspection & Error Overlay */}
        {activeSubject && (
          <div
            ref={inspectOverlayRef}
            className={`sci-zoom-inspect sci-zoom-inspect--${inspectPhase}`}
            role="dialog"
            aria-modal="false"
            aria-label={`${activeSubject.title} laboratory inspection`}
          >
            <div className="sci-zoom-scanlines" aria-hidden="true" />
            <div className="sci-zoom-frame">
              <div className="sci-zoom-topbar">
                <span className="sci-zoom-tag">
                  {activeSubject.code} // OPTICAL LAB SCAN
                </span>
                <button
                  type="button"
                  className="sci-zoom-exit"
                  onClick={exitInspectImmediate}
                  aria-label="Return to laboratory view"
                >
                  ✕ RETURN TO LAB
                </button>
              </div>

              <div className="sci-zoom-visual">
                <HologramDiagram id={activeSubject.id} />
              </div>

              <h3 className="sci-zoom-title">{activeSubject.title}</h3>
              <p className="sci-zoom-formula">{activeSubject.formula}</p>

              {inspectPhase === 'error' || inspectPhase === 'returning' ? (
                <div className="sci-zoom-error-panel" role="alert">
                  <p className="sci-error-kicker">SYSTEM SIGNAL FAILURE</p>
                  <p className="sci-error-headline">SCIENTIFIC KNOWLEDGE CORRUPTED</p>
                  <p className="sci-error-sub">
                    {activeSubject.title} archive records cannot be reconstructed. Returning to
                    laboratory…
                  </p>
                </div>
              ) : (
                <p className="sci-zoom-summary">{activeSubject.archiveSummary}</p>
              )}
            </div>
          </div>
        )}

        {/* Progressive Scroll Storytelling Column */}
        <div className="sci-narrative-layer">
          <div className="sci-heading-wrap">
            <h2 id="science-chapter-heading" className="sci-heading">
              WHEN HUMANITY FORGOT HOW TO DISCOVER
            </h2>
            <p className="sci-interact-cue">
              <span className="sci-cue-dot" aria-hidden="true">◆</span>
              <span className="sci-cue-highlight">Click any scientific subject</span>
              <span className="sci-cue-sub"> — zoom in to inspect its lost archive</span>
            </p>
          </div>

          <div className="sci-copy-stack">
            <p className="sci-beat sci-beat--1">
              Humanity once looked beyond the stars, explored the mysteries of nature and
              transformed the world through science.
            </p>
            <p className="sci-beat sci-beat--2">
              Generations of scientists, inventors and thinkers built knowledge through curiosity,
              experiments and discoveries.
            </p>
            <p className="sci-beat sci-beat--3">
              Mathematics, medicine, engineering and technology once shaped the future of
              civilization.
            </p>
            <p className="sci-beat sci-beat--4">
              But as human knowledge disappeared, discoveries were forgotten. Research became
              unreadable. Machines fell silent. The foundations of scientific progress began to
              collapse.
            </p>
          </div>
        </div>

        {/* Final Narrative Statement */}
        <div className="sci-final-statement">
          <p className="sci-final-quote">
            “THE FUTURE HAD ADVANCED. BUT HUMANITY HAD FORGOTTEN HOW IT GOT THERE.”
          </p>
        </div>

        {/* Special Cinematic Moment — THE LAST SIGNAL */}
        <div className="sci-last-signal" aria-live="polite">
          <div className="last-signal-monitor">
            <div className="last-signal-scanlines" aria-hidden="true" />
            <p className="last-signal-tag">TERMINAL // LAST_ACTIVE_NODE</p>
            <p className="last-signal-alert">KNOWLEDGE ARCHIVE: CRITICAL LOSS</p>
            <div className="last-signal-wave" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
          <p className="sci-signal-bridge">BUT ONE PLACE STILL REMAINED...</p>
        </div>

        {/* Footer Controls */}
        <div className="sci-hud-footer">
          <div className="sci-footer-left">
            {(collapsedIds.length > 0 || inspectedIds.length > 0) && (
              <button type="button" className="sci-restore-btn" onClick={resetAllScience}>
                ↺ RESTORE SIGNALS
              </button>
            )}
          </div>
          <p className="sci-scroll-hint sci-scroll-hint--highlight">
            {storyBeat < 6 ? (
              <>
                Scroll up <span className="sci-scroll-arrow" aria-hidden="true">↑</span> to continue &bull; Tap any subject
              </>
            ) : (
              <>
                Scroll up <span className="sci-scroll-arrow" aria-hidden="true">↑</span> to The Library Discovery
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
