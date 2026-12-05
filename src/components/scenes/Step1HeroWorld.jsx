import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './Step1HeroWorld.css';

export function Step1HeroWorld({ onReplaySequence }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const figureBoxRef = useRef(null);
  const timelineRef = useRef(null);

  const reducedMotion = useReducedMotion();
  const tier = useResponsiveTier();
  const { setStoryStage, isPlaying } = useCinematicMusic();

  // Shared animation progress read by the Canvas 2D loop at 60fps
  const animStateRef = useRef({
    flowProgress: reducedMotion ? 1 : 0, // 0 (feet) -> 1 (head)
    flowActive: false,
    burstProgress: reducedMotion ? 1 : 0, // 0 -> 1 after reaching head
  });

  const [sequenceComplete, setSequenceComplete] = useState(reducedMotion);
  const [activeBeatLabel, setActiveBeatLabel] = useState('');
  const [replayKey, setReplayKey] = useState(0);

  // Canvas 2D Engine: Atmospheric Dust, Slower Flowing Stream (Feet -> Head), and Crimson Mind Burst
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const ambientCount = tier === 'mobile' ? 42 : tier === 'tablet' ? 75 : 115;
    const burstCount = tier === 'mobile' ? 72 : tier === 'tablet' ? 120 : 175;
    const trailMax = tier === 'mobile' ? 50 : 105;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = true;

    const ambientMotes = Array.from({ length: ambientCount }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.6,
      vy: -(0.00016 + Math.random() * 0.00032),
      vx: (Math.random() - 0.5) * 0.00012,
      alpha: 0.16 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
      isSilver: i % 5 === 0,
    }));

    const trailParticles = [];
    const burstParticles = Array.from({ length: burstCount }, (_, i) => {
      const angle = (i / burstCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
      const speed = 0.28 + Math.random() * 0.95;
      const isSilver = i % 6 === 0;
      const isSoftWhite = i % 4 === 0;
      const isBloodRed = i % 2 === 0;
      return {
        angle,
        speed,
        size: 1.0 + Math.random() * 2.4,
        color: isSilver
          ? '191, 195, 201'
          : isSoftWhite
            ? '242, 240, 237'
            : isBloodRed
              ? '224, 32, 53'
              : '181, 18, 38',
        driftOffset: Math.random() * Math.PI * 2,
        maxRadiusFactor: 0.35 + Math.random() * 0.75,
      };
    });

    let cachedMetrics = {
      cx: 0,
      feetY: 0,
      headY: 0,
      figHeight: 200,
    };

    const updateFigureMetrics = () => {
      const figEl = figureBoxRef.current;
      const secEl = sectionRef.current;
      if (!figEl || !secEl) {
        cachedMetrics = {
          cx: width * 0.5,
          feetY: height * 0.78,
          headY: height * 0.24,
          figHeight: height * 0.54,
        };
        return;
      }
      const secRect = secEl.getBoundingClientRect();
      const figRect = figEl.getBoundingClientRect();
      const cx = figRect.left - secRect.left + figRect.width * 0.5;
      const topY = figRect.top - secRect.top;
      const figHeight = Math.max(120, figRect.height);
      cachedMetrics = {
        cx,
        feetY: topY + figHeight * 0.94,
        headY: topY + figHeight * 0.085,
        figHeight,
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
      updateFigureMetrics();
    };

    const drawFlowingStream = (now, metrics, progress) => {
      if (progress <= 0.002) return;

      const { cx, feetY, headY, figHeight } = metrics;
      const currentTopY = feetY - (feetY - headY) * progress;
      const spreadScale = tier === 'mobile' ? 0.72 : 1;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Multi-strand sinusoidal organic ribbons rising deliberately from feet to head
      const strands = [
        { freq: 3.1, amp: 13 * spreadScale, phase: 0, width: 3.2, color: '242, 240, 237', alpha: 0.86 },
        { freq: 4.5, amp: 18 * spreadScale, phase: 1.9, width: 2.3, color: '224, 32, 53', alpha: 0.76 },
        { freq: 2.4, amp: 23 * spreadScale, phase: 3.8, width: 1.7, color: '181, 18, 38', alpha: 0.62 },
      ];

      const fadeTrail = progress > 0.96 ? Math.max(0.24, 1 - (progress - 0.96) * 14) : 1;

      strands.forEach((strand) => {
        ctx.beginPath();
        const steps = 46;
        for (let s = 0; s <= steps; s += 1) {
          const t = s / steps;
          const y = feetY - (feetY - currentTopY) * t;
          const bodyWidthMod = Math.sin(t * progress * Math.PI);
          const wave =
            Math.sin(t * progress * Math.PI * strand.freq - now * 0.0038 + strand.phase) *
            strand.amp *
            (0.3 + 0.7 * bodyWidthMod);
          const x = cx + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${strand.color}, ${(strand.alpha * fadeTrail).toFixed(3)})`;
        ctx.lineWidth = strand.width;
        ctx.lineCap = 'round';
        if (tier !== 'mobile') {
          ctx.shadowColor = 'rgba(224, 32, 53, 0.85)';
          ctx.shadowBlur = 14;
        }
        ctx.stroke();
      });

      // Luminous leading energy orb travelling upward through legs, chest, neck, and head
      const leadWaveX =
        cx + Math.sin(progress * Math.PI * 3.1 - now * 0.0038) * 9 * spreadScale * (1 - progress * 0.65);
      const orbRadius = figHeight * 0.12 * (progress < 0.08 ? progress / 0.08 : 1);
      const orbGrad = ctx.createRadialGradient(leadWaveX, currentTopY, 0, leadWaveX, currentTopY, orbRadius);
      orbGrad.addColorStop(0, `rgba(242, 240, 237, ${(0.96 * fadeTrail).toFixed(3)})`);
      orbGrad.addColorStop(0.28, `rgba(224, 32, 53, ${(0.72 * fadeTrail).toFixed(3)})`);
      orbGrad.addColorStop(0.65, `rgba(181, 18, 38, ${(0.24 * fadeTrail).toFixed(3)})`);
      orbGrad.addColorStop(1, 'rgba(181, 18, 38, 0)');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(leadWaveX, currentTopY, orbRadius, 0, Math.PI * 2);
      ctx.fill();

      // Delicate glowing sparks following the upward surge
      if (progress < 0.99 && trailParticles.length < trailMax && Math.random() < 0.85) {
        trailParticles.push({
          x: leadWaveX + (Math.random() - 0.5) * 20 * spreadScale,
          y: currentTopY + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 0.55,
          vy: -(0.55 + Math.random() * 1.15),
          life: 1,
          decay: 0.01 + Math.random() * 0.013,
          size: 0.9 + Math.random() * 1.8,
          isRed: Math.random() < 0.55,
        });
      }

      ctx.restore();
    };

    const drawBurst = (now, metrics, burstProgress) => {
      if (burstProgress <= 0.001) return;

      const { cx, headY } = metrics;
      const maxDim = Math.hypot(width, height) * 0.58;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Dramatic Blood Red & Soft White crown ignition flash
      if (burstProgress < 0.48) {
        const flashAlpha = Math.sin((burstProgress / 0.48) * Math.PI) * 0.92;
        const flashRadius = 38 + burstProgress * 310;
        const flashGrad = ctx.createRadialGradient(cx, headY, 0, cx, headY, flashRadius);
        flashGrad.addColorStop(0, `rgba(242, 240, 237, ${flashAlpha.toFixed(3)})`);
        flashGrad.addColorStop(0.28, `rgba(224, 32, 53, ${(flashAlpha * 0.72).toFixed(3)})`);
        flashGrad.addColorStop(0.62, `rgba(181, 18, 38, ${(flashAlpha * 0.34).toFixed(3)})`);
        flashGrad.addColorStop(1, 'rgba(181, 18, 38, 0)');
        ctx.fillStyle = flashGrad;
        ctx.beginPath();
        ctx.arc(cx, headY, flashRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Radial particle expansion from head across the full screen
      const easeOut = 1 - Math.pow(1 - Math.min(1, burstProgress * 1.12), 3);
      for (let i = 0; i < burstParticles.length; i += 1) {
        const bp = burstParticles[i];
        const dist = easeOut * maxDim * bp.maxRadiusFactor * bp.speed;
        const floatAngle =
          bp.angle + (reducedMotion ? 0 : Math.sin(now * 0.0005 + bp.driftOffset) * 0.06);
        const px = cx + Math.cos(floatAngle) * dist;
        const py = headY + Math.sin(floatAngle) * dist;

        const settleAlpha = burstProgress > 0.7 ? Math.max(0.24, 1 - (burstProgress - 0.7) * 2.1) : 0.92;
        const twinkle = reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(now * 0.003 + bp.driftOffset);
        const alpha = settleAlpha * twinkle;

        ctx.fillStyle = `rgba(${bp.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, bp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Deep Crimson & Silver Grey atmospheric dust motes
      for (let i = 0; i < ambientMotes.length; i += 1) {
        const m = ambientMotes[i];
        if (!reducedMotion) {
          m.y += m.vy;
          m.x += m.vx;
          if (m.y < -0.02) m.y = 1.02;
          if (m.x < -0.02) m.x = 1.02;
          if (m.x > 1.02) m.x = -0.02;
        }
        const mx = m.x * width;
        const my = m.y * height;
        const pulse = reducedMotion ? 1 : 0.7 + 0.3 * Math.sin(now * 0.0018 + m.phase);
        const color = m.isSilver ? '191, 195, 201' : '181, 18, 38';
        ctx.fillStyle = `rgba(${color}, ${(m.alpha * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const metrics = cachedMetrics;
      const { flowProgress, flowActive, burstProgress } = animStateRef.current;

      // 2. Slower flowing energy stream from feet -> head
      if (flowActive && !reducedMotion) {
        drawFlowingStream(now, metrics, flowProgress);
      }

      // 3. Trailing light sparks
      for (let i = trailParticles.length - 1; i >= 0; i -= 1) {
        const tp = trailParticles[i];
        tp.x += tp.vx;
        tp.y += tp.vy;
        tp.life -= tp.decay;
        if (tp.life <= 0) {
          trailParticles.splice(i, 1);
          continue;
        }
        const tpColor = tp.isRed ? '224, 32, 53' : '242, 240, 237';
        ctx.fillStyle = `rgba(${tpColor}, ${(tp.life * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, tp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Radial burst from head
      if (burstProgress > 0) {
        drawBurst(now, metrics, burstProgress);
      }

      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    resize();
    if (reducedMotion) {
      render(performance.now());
    } else {
      rafId = window.requestAnimationFrame(render);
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
      { threshold: 0.05 }
    );
    observer.observe(section);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, tier, replayKey]);

  // Master 10-Step GSAP Cinematic Movie Timeline (Slower bottom-to-top stream + Intense Frustration)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (reducedMotion) {
      animStateRef.current.flowProgress = 1;
      animStateRef.current.burstProgress = 1;
      gsap.set('.hero-figure-svg--lit', { clipPath: 'inset(0% 0 0 0)' });
      setStoryStage('title');
      gsap.set('.hero-standing-group', { opacity: 0 });
      gsap.set('.hero-seated-group', { opacity: 1, y: 0 });
      setSequenceComplete(true);
      return undefined;
    }

    setSequenceComplete(false);
    setActiveBeatLabel('');
    setStoryStage('opening');
    animStateRef.current.flowProgress = 0;
    animStateRef.current.flowActive = false;
    animStateRef.current.burstProgress = 0;

    const ctx = gsap.context(() => {
      const flowProxy = { p: 0 };
      const burstProxy = { p: 0 };

      const tl = gsap.timeline({
        defaults: { ease: 'power2.inOut' },
        onComplete: () => {
          setSequenceComplete(true);
          setActiveBeatLabel('');
        },
      });
      timelineRef.current = tl;

      gsap.set('.hero-fog', { opacity: 0 });
      gsap.set('.hero-audio-tip', { opacity: 0, y: 6 });
      gsap.set('.hero-figure-wrap', { opacity: 0, scale: 0.96 });
      gsap.set('.hero-figure-aura', { opacity: 0 });
      gsap.set('.hero-figure-svg--lit', { clipPath: 'inset(100% 0 0 0)' });
      gsap.set('.hero-crown-halo', { opacity: 0, scale: 0.35 });
      gsap.set('.hero-standing-group', { opacity: 1, y: 0, scaleY: 1, svgOrigin: '120 514' });
      gsap.set('.hero-seated-group', { opacity: 0, y: -28, scale: 0.96, svgOrigin: '125 514' });
      gsap.set('.hero-seated-hunch', { x: 0, y: 0, rotation: 0, svgOrigin: '95 495' });
      gsap.set('.hero-upper-body', { x: 0, y: 0, rotation: 0, svgOrigin: '120 274' });
      gsap.set('.hero-arm-left-upper', { rotation: 0, svgOrigin: '88 114' });
      gsap.set('.hero-arm-left-fore', { rotation: 0, svgOrigin: '77 183' });
      gsap.set('.hero-arm-right-upper', { rotation: 0, svgOrigin: '152 114' });
      gsap.set('.hero-arm-right-fore', { rotation: 0, svgOrigin: '163 183' });
      gsap.set('.hero-head-group', { x: 0, y: 0, rotation: 0, svgOrigin: '120 88' });
      gsap.set('.theme-layer', { opacity: 0, scale: 0.94 });
      gsap.set('.hero-title-scrim', { opacity: 0 });
      gsap.set('.hero-title-stage', { opacity: 0, y: 24 });
      gsap.set('.hero-cta-wrap', { opacity: 0, y: 14 });
      gsap.set('.hero-skip-btn', { opacity: 0.78 });

      // 1-2. Dark screen -> Suggest music -> fog & silhouette emerge -> clear prompt before feet light
      tl.to('.hero-audio-tip', { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.12)
        .to('.hero-fog', { opacity: 1, duration: 1.2 }, 0.25)
        .call(() => setStoryStage('silhouette'), null, 0.8)
        .to('.hero-figure-wrap', { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0.8)
        .to('.hero-audio-tip', { opacity: 0, y: -6, duration: 0.35, ease: 'power2.in' }, 1.62)

        // 3-5. Slower, deliberate upward energy flow from feet to head (4.1s travel)
        .call(() => {
          animStateRef.current.flowActive = true;
          setStoryStage('flowing');
        }, null, 1.95)
        .to(
          flowProxy,
          {
            p: 1,
            duration: 4.1,
            ease: 'power1.inOut',
            onUpdate: () => {
              animStateRef.current.flowProgress = flowProxy.p;
            },
          },
          1.95
        )
        .to(
          '.hero-figure-svg--lit',
          {
            clipPath: 'inset(0% 0 0 0)',
            duration: 4.1,
            ease: 'power1.inOut',
          },
          1.95
        )
        .to('.hero-figure-aura', { opacity: 0.92, duration: 3.4, ease: 'power1.out' }, 2.15)

        // 6. Intense burst + hands tightly clutch head in severe frustration & memory loss
        .call(() => setStoryStage('burst'), null, 6.0)
        .to('.hero-crown-halo', { opacity: 1, scale: 1.65, duration: 0.7, ease: 'power3.out' }, 6.0)
        .to('.hero-arm-left-upper', { rotation: 122, duration: 0.58, ease: 'power3.out' }, 5.85)
        .to('.hero-arm-left-fore', { rotation: 132, duration: 0.58, ease: 'power3.out' }, 5.85)
        .to('.hero-arm-right-upper', { rotation: -122, duration: 0.58, ease: 'power3.out' }, 5.85)
        .to('.hero-arm-right-fore', { rotation: -132, duration: 0.58, ease: 'power3.out' }, 5.85)
        .to('.hero-head-group', { y: 6, rotation: 9, duration: 0.55, ease: 'power2.out' }, 5.95)
        // Intense frustrated shudder of head & upper torso
        .to(
          '.hero-head-group',
          { x: 2.8, duration: 0.065, yoyo: true, repeat: 9, ease: 'sine.inOut' },
          6.42
        )
        .to(
          '.hero-upper-body',
          { x: -1.6, duration: 0.065, yoyo: true, repeat: 9, ease: 'sine.inOut' },
          6.42
        )
        .set('.hero-head-group', { x: 0 }, 7.05)
        .set('.hero-upper-body', { x: 0 }, 7.05)
        .to(
          burstProxy,
          {
            p: 1,
            duration: 2.3,
            ease: 'power2.out',
            onUpdate: () => {
              animStateRef.current.burstProgress = burstProxy.p;
            },
          },
          6.0
        )
        .to('.hero-crown-halo', { opacity: 0.3, scale: 1.15, duration: 1.3 }, 6.7)

        // Collapsing down into side-view seated frustration pose (hugging knees, clutching bowed head)
        .to('.hero-standing-group', { y: 82, scaleY: 0.72, opacity: 0, duration: 0.85, ease: 'power2.in' }, 6.85)
        .to('.hero-seated-group', { opacity: 1, y: 0, scale: 1, duration: 0.95, ease: 'power3.out' }, 7.05)
        // Intense frustrated hunched rocking & trembling while seated in side view
        .to(
          '.hero-seated-hunch',
          { rotation: 4.5, y: 3, duration: 0.55, ease: 'power2.inOut' },
          7.75
        )
        .to(
          '.hero-seated-hunch',
          { x: 1.8, duration: 0.08, yoyo: true, repeat: 9, ease: 'sine.inOut' },
          8.1
        )
        .set('.hero-seated-hunch', { x: 0 }, 8.95)
        .to(
          '.hero-seated-hunch',
          { rotation: 6.2, y: 4.2, duration: 1.35, yoyo: true, repeat: 1, ease: 'sine.inOut' },
          9.05
        )

        // 7-8. Full-screen atmospheric emergence of the 4 themes (no cards)
        .call(() => {
          setActiveBeatLabel('01 // BOOKS & LITERATURE');
          setStoryStage('themes');
        }, null, 6.55)
        .to('.theme-layer--books', { opacity: 1, scale: 1, duration: 0.95, ease: 'power2.out' }, 6.55)
        .to('.theme-layer--books', { opacity: 0.22, duration: 0.9 }, 7.85)

        .call(() => setActiveBeatLabel('02 // HISTORY'), null, 7.6)
        .to('.theme-layer--history', { opacity: 1, scale: 1, duration: 0.95, ease: 'power2.out' }, 7.6)
        .to('.theme-layer--history', { opacity: 0.2, duration: 0.9 }, 8.9)

        .call(() => setActiveBeatLabel('03 // LANGUAGES'), null, 8.65)
        .to('.theme-layer--languages', { opacity: 1, scale: 1, duration: 0.95, ease: 'power2.out' }, 8.65)
        .to('.theme-layer--languages', { opacity: 0.24, duration: 0.9 }, 9.95)

        .call(() => setActiveBeatLabel('04 // SCIENCE & TECHNOLOGY'), null, 9.7)
        .to('.theme-layer--science', { opacity: 1, scale: 1, duration: 0.95, ease: 'power2.out' }, 9.7)
        .to('.theme-layer--science', { opacity: 0.22, duration: 0.95 }, 11.0)

        // 9-10. Soft cosmic harmony & main title, subtitle, CTA reveal
        .call(() => {
          setActiveBeatLabel('');
          gsap.set('.hero-figure-svg--lit', { clipPath: 'inset(0% 0 0 0)' });
      setStoryStage('title');
        }, null, 11.15)
        .to('.hero-figure-wrap', { opacity: 0.54, duration: 1.1 }, 11.15)
        .to('.hero-title-scrim', { opacity: 1, duration: 1.0 }, 11.15)
        .to('.hero-skip-btn', { opacity: 0, duration: 0.4 }, 11.15)
        .to('.hero-title-stage', { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 11.4)
        .to('.hero-cta-wrap', { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' }, 11.95);
    }, section);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
  }, [reducedMotion, replayKey, setStoryStage]);

  const handleSkipIntro = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    }
    animStateRef.current.flowProgress = 1;
    animStateRef.current.flowActive = true;
    animStateRef.current.burstProgress = 1;
    setStoryStage('title');
    setSequenceComplete(true);
    setActiveBeatLabel('');
  }, [setStoryStage]);

  const handleReplay = useCallback(() => {
    if (window.scrollY > 10) {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
    if (onReplaySequence) {
      onReplaySequence();
    }
    setReplayKey((k) => k + 1);
  }, [onReplaySequence, reducedMotion]);

  const handleExploreStory = () => {
    const nextAnchor = document.getElementById('step-2-anchor');
    if (nextAnchor) {
      const targetTop = Math.max(0, Math.round(nextAnchor.getBoundingClientRect().top + window.scrollY));
      window.scrollTo({ top: targetTop, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="step-1-hero"
      ref={sectionRef}
      className="cinematic-hero"
      aria-labelledby="hero-main-title"
    >
      <div className="hero-fog" aria-hidden="true" />
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      {/* Full-Screen Organic Knowledge Themes */}
      <div className="themes-cosmos" aria-hidden="true">
        {/* THEME 01: BOOKS & LITERATURE */}
        <div className="theme-layer theme-layer--books">
          <svg className="theme-svg theme-books-folio-left" viewBox="0 0 220 150" fill="none">
            <path
              d="M110 38 C82 22, 34 24, 14 38 L14 128 C38 114, 82 114, 110 130 C138 114, 182 114, 206 128 L206 38 C186 24, 138 22, 110 38 Z"
              stroke="rgba(181, 18, 38, 0.72)"
              strokeWidth="1.2"
              fill="rgba(27, 27, 31, 0.45)"
            />
            <line x1="110" y1="38" x2="110" y2="130" stroke="rgba(224, 32, 53, 0.6)" strokeWidth="1" />
            <path d="M32 58 Q68 50 94 58 M32 76 Q68 68 94 76 M32 94 Q68 86 90 94" stroke="rgba(191, 195, 201, 0.42)" strokeWidth="0.9" />
            <path d="M126 58 Q154 50 188 58 M126 76 Q154 68 188 76 M126 94 Q154 86 182 94" stroke="rgba(191, 195, 201, 0.42)" strokeWidth="0.9" />
          </svg>

          <svg className="theme-svg theme-books-page-right" viewBox="0 0 180 220" fill="none">
            <path
              d="M34 22 C74 14, 122 28, 152 44 L132 196 C100 180, 56 172, 18 182 Z"
              stroke="rgba(242, 240, 237, 0.35)"
              strokeWidth="1"
              fill="rgba(27, 27, 31, 0.35)"
            />
            <path d="M46 64 H126 M43 84 H122 M40 104 H116 M37 124 H104" stroke="rgba(181, 18, 38, 0.55)" strokeWidth="0.9" />
          </svg>

          <span className="floating-fragment fragment-lit-1">“In bound pages, centuries breathed.”</span>
          <span className="floating-fragment fragment-lit-2">FOLIO // IV — VERSE &amp; PROSE</span>
          <span className="floating-fragment fragment-lit-3">Manuscripts of Thought</span>
        </div>

        {/* THEME 02: HISTORY */}
        <div className="theme-layer theme-layer--history">
          <svg className="theme-svg theme-history-map" viewBox="0 0 360 360" fill="none">
            <circle cx="180" cy="180" r="146" stroke="rgba(181, 18, 38, 0.45)" strokeWidth="0.9" strokeDasharray="4 6" />
            <circle cx="180" cy="180" r="102" stroke="rgba(191, 195, 201, 0.28)" strokeWidth="0.8" />
            <ellipse cx="180" cy="180" rx="146" ry="52" stroke="rgba(181, 18, 38, 0.28)" strokeWidth="0.8" />
            <ellipse cx="180" cy="180" rx="52" ry="146" stroke="rgba(181, 18, 38, 0.28)" strokeWidth="0.8" />
            <path d="M180 20 V340 M20 180 H340" stroke="rgba(191, 195, 201, 0.22)" strokeWidth="0.8" />
          </svg>

          <svg className="theme-svg theme-history-columns" viewBox="0 0 260 180" fill="none">
            <polygon points="30,48 130,14 230,48" stroke="rgba(191, 195, 201, 0.4)" strokeWidth="1" />
            <line x1="22" y1="54" x2="238" y2="54" stroke="rgba(181, 18, 38, 0.5)" strokeWidth="1" />
            <rect x="46" y="60" width="14" height="96" stroke="rgba(191, 195, 201, 0.32)" strokeWidth="0.9" />
            <rect x="96" y="60" width="14" height="96" stroke="rgba(191, 195, 201, 0.32)" strokeWidth="0.9" />
            <rect x="150" y="60" width="14" height="96" stroke="rgba(191, 195, 201, 0.32)" strokeWidth="0.9" />
            <rect x="200" y="60" width="14" height="96" stroke="rgba(191, 195, 201, 0.32)" strokeWidth="0.9" />
            <line x1="16" y1="162" x2="244" y2="162" stroke="rgba(181, 18, 38, 0.45)" strokeWidth="1" />
          </svg>

          <div className="archival-plate archival-plate--1">
            <span>ARCHIVE // 1894</span>
          </div>
          <div className="archival-plate archival-plate--2">
            <span>CHRONICLE // ANCIENT MAPS</span>
          </div>
        </div>

        {/* THEME 03: LANGUAGES */}
        <div className="theme-layer theme-layer--languages">
          <span className="lang-glyph lang-glyph--kn-lg">ಕನ್ನಡ</span>
          <span className="lang-glyph lang-glyph--hi-lg">हिन्दी</span>
          <span className="lang-glyph lang-glyph--en-lg">Memory</span>
          <span className="lang-glyph lang-glyph--sym-1">Ω</span>
          <span className="lang-glyph lang-glyph--sym-2">ಜ್ಞಾನ</span>
          <span className="lang-glyph lang-glyph--sym-3">अक्षर</span>
          <span className="lang-glyph lang-glyph--sym-4">Voice</span>
          <span className="lang-glyph lang-glyph--sym-5">Δ · Σ · Φ</span>
          <span className="lang-glyph lang-glyph--sym-6">अ · ಕ · A</span>
        </div>

        {/* THEME 04: SCIENCE & TECHNOLOGY */}
        <div className="theme-layer theme-layer--science">
          <svg className="theme-svg theme-science-orbit" viewBox="0 0 320 320" fill="none">
            <ellipse cx="160" cy="160" rx="132" ry="44" transform="rotate(28 160 160)" stroke="rgba(191, 195, 201, 0.45)" strokeWidth="1" />
            <ellipse cx="160" cy="160" rx="132" ry="44" transform="rotate(-28 160 160)" stroke="rgba(181, 18, 38, 0.5)" strokeWidth="1" />
            <ellipse cx="160" cy="160" rx="132" ry="44" transform="rotate(90 160 160)" stroke="rgba(191, 195, 201, 0.32)" strokeWidth="1" />
            <circle cx="160" cy="160" r="8" fill="rgba(224, 32, 53, 0.85)" />
          </svg>

          <svg className="theme-svg theme-science-network" viewBox="0 0 320 200" fill="none">
            <polyline points="24,148 92,84 168,118 242,46 296,88" stroke="rgba(191, 195, 201, 0.48)" strokeWidth="1" />
            <polyline points="92,84 134,32 242,46" stroke="rgba(181, 18, 38, 0.45)" strokeWidth="0.9" strokeDasharray="3 4" />
            <circle cx="24" cy="148" r="3.5" fill="#BFC3C9" />
            <circle cx="92" cy="84" r="4" fill="#F2F0ED" />
            <circle cx="168" cy="118" r="3.5" fill="#B51226" />
            <circle cx="242" cy="46" r="4.5" fill="#E02035" />
            <circle cx="296" cy="88" r="3" fill="#BFC3C9" />
          </svg>

          <span className="sci-formula sci-formula--1">E = mc²</span>
          <span className="sci-formula sci-formula--2">iℏ ∂ψ/∂t = Ĥψ</span>
          <span className="sci-formula sci-formula--3">∇ × B = μ₀J</span>
          <span className="sci-formula sci-formula--4">S = k · ln W</span>
        </div>
      </div>

      {!reducedMotion && !isPlaying && (
        <div className="hero-audio-tip" aria-live="polite">
          <span className="hero-audio-tip-dot" aria-hidden="true">♪</span>
          <span>Enable Music above for a better experience</span>
          <span className="hero-audio-tip-arrow" aria-hidden="true">↑</span>
        </div>
      )}

      {activeBeatLabel && (
        <div className="hero-beat-indicator" aria-hidden="true">
          <span>{activeBeatLabel}</span>
        </div>
      )}

      {/* Full-Body Standing -> Frustrated Seated Human Silhouette */}
      <div ref={figureBoxRef} className="hero-figure-wrap" aria-hidden="true">
        <div className="hero-figure-aura" />
        <div className="hero-crown-halo" />

        <svg
          className="hero-figure-svg"
          viewBox="0 0 240 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Standing Torso, Pelvis & Legs */}
            <path
              id="humanTorsoPath"
              d="M120 88
                 C136 90 156 100 163 114
                 C164 128 158 148 151 162
                 L145 232
                 L149 276
                 C149 286 138 294 120 294
                 C102 294 91 286 91 276
                 L95 232
                 L89 162
                 C82 148 76 128 77 114
                 C84 100 104 90 120 88 Z"
            />
            <path
              id="standingLegsPath"
              d="M105 266
                 C114 266 119 274 118 286
                 L112 384
                 L110 496
                 C110 508 105 514 94 514
                 C86 514 82 511 84 508
                 C88 504 95 496 95 486
                 L94 392
                 L91 282
                 C91 271 96 266 105 266 Z
                 M135 266
                 C144 266 149 271 149 282
                 L146 392
                 L145 486
                 C145 496 152 504 156 508
                 C158 511 154 514 146 514
                 C135 514 130 508 130 496
                 L128 384
                 L122 286
                 C121 274 126 266 135 266 Z"
            />
            <path
              id="humanHeadPath"
              d="M120 26
                 C132 26 141 36 141 50
                 C141 64 133 74 127 78
                 L128 94
                 L112 94
                 L113 78
                 C107 74 99 64 99 50
                 C99 36 108 26 120 26 Z"
            />
            <path
              id="leftUpperArmPath"
              d="M88 104
                 C97 104 100 113 98 124
                 L86 184
                 C84 193 70 193 68 182
                 L76 118
                 C78 108 82 104 88 104 Z"
            />
            <path
              id="leftForearmHandPath"
              d="M77 175
                 C84 175 87 183 86 192
                 L81 246
                 C80 256 77 268 72 268
                 C66 268 63 257 64 246
                 L68 189
                 C69 180 72 175 77 175 Z"
            />
            <path
              id="rightUpperArmPath"
              d="M152 104
                 C158 104 162 108 164 118
                 L172 182
                 C170 193 156 193 154 184
                 L142 124
                 C140 113 143 104 152 104 Z"
            />
            <path
              id="rightForearmHandPath"
              d="M163 175
                 C168 175 171 180 172 189
                 L176 246
                 C177 257 174 268 168 268
                 C163 268 160 256 159 246
                 L154 192
                 C153 183 156 175 163 175 Z"
            />

            {/* Side-View Seated Frustrated Silhouette: Lower Legs & Hips on Floor */}
            <path
              id="seatedSideLowerPath"
              d="M62 496
                 C66 482 82 474 98 474
                 L130 434
                 C140 420 156 410 166 418
                 C176 426 175 446 173 466
                 L173 496
                 C181 502 194 507 196 512
                 C197 515 186 516 168 516
                 L153 516
                 C150 506 151 478 150 456
                 L134 486
                 C132 500 132 511 124 515
                 L76 515
                 C64 515 59 508 62 496 Z"
            />

            {/* Side-View Seated Frustrated Silhouette: Hunched Back, Bowed Head & Hands Clutching Head */}
            <path
              id="seatedSideHunchPath"
              fillRule="evenodd"
              d="M65 492
                 C64 452 74 402 98 370
                 C110 354 124 348 136 348
                 C141 336 155 332 167 342
                 C176 350 176 367 167 377
                 L165 408
                 C166 418 158 424 148 418
                 L138 408
                 C135 426 124 462 110 492
                 C96 502 74 502 65 492 Z
                 M143 374
                 C152 375 157 386 152 398
                 C145 406 130 400 128 386
                 C128 377 134 373 143 374 Z"
            />

          </defs>

          {/* Base Mysterious Unlit Articulated Silhouette */}
          <g fill="#0D0D10" stroke="rgba(181, 18, 38, 0.34)" strokeWidth="1.25">
            <g className="hero-standing-group">
              <use href="#standingLegsPath" />
              <g className="hero-upper-body">
                <use href="#humanTorsoPath" />
                <g className="hero-head-group">
                  <use href="#humanHeadPath" />
                </g>
                <g className="hero-arm-left-upper">
                  <use href="#leftUpperArmPath" />
                  <g className="hero-arm-left-fore">
                    <use href="#leftForearmHandPath" />
                  </g>
                </g>
                <g className="hero-arm-right-upper">
                  <use href="#rightUpperArmPath" />
                  <g className="hero-arm-right-fore">
                    <use href="#rightForearmHandPath" />
                  </g>
                </g>
              </g>
            </g>

            <g className="hero-seated-group">
              <use href="#seatedSideLowerPath" />
              <g className="hero-seated-hunch">
                <use href="#seatedSideHunchPath" />
              </g>
            </g>
          </g>
        </svg>

        {/* Progressively Illuminated Articulated Silhouette (CSS clip-path works reliably across iOS & Android) */}
        <svg
          className="hero-figure-svg hero-figure-svg--lit"
          viewBox="0 0 240 540"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="awakenedBodyGrad" x1="120" y1="520" x2="120" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1B1B1F" stopOpacity="0.9" />
              <stop offset="45%" stopColor="#B51226" stopOpacity="0.68" />
              <stop offset="82%" stopColor="#E02035" stopOpacity="0.84" />
              <stop offset="100%" stopColor="#F2F0ED" stopOpacity="0.95" />
            </linearGradient>

            <linearGradient id="rimStrokeGrad" x1="120" y1="520" x2="120" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#B51226" stopOpacity="0.72" />
              <stop offset="60%" stopColor="#E02035" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F2F0ED" stopOpacity="1" />
            </linearGradient>
          </defs>
          <g fill="url(#awakenedBodyGrad)" stroke="url(#rimStrokeGrad)" strokeWidth="1.5">
            <g className="hero-standing-group">
              <use href="#standingLegsPath" />
              <g className="hero-upper-body">
                <use href="#humanTorsoPath" />
                <path
                  d="M120 272 C119 220, 121 160, 120 96"
                  stroke="rgba(242, 240, 237, 0.58)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  fill="none"
                />
                <g className="hero-head-group">
                  <use href="#humanHeadPath" />
                </g>
                <g className="hero-arm-left-upper">
                  <use href="#leftUpperArmPath" />
                  <g className="hero-arm-left-fore">
                    <use href="#leftForearmHandPath" />
                  </g>
                </g>
                <g className="hero-arm-right-upper">
                  <use href="#rightUpperArmPath" />
                  <g className="hero-arm-right-fore">
                    <use href="#rightForearmHandPath" />
                  </g>
                </g>
              </g>
            </g>

            <g className="hero-seated-group">
              <use href="#seatedSideLowerPath" />
              <g className="hero-seated-hunch">
                <use href="#seatedSideHunchPath" />
                {/* Subtle rim line defining arm clutching bowed head over bent knee */}
                <path
                  d="M114 374 C122 396 144 414 162 408 L156 346"
                  stroke="rgba(242, 240, 237, 0.65)"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </g>
          </g>
        </svg>
      </div>

      <div className="hero-title-scrim" aria-hidden="true" />

      <div className="hero-title-overlay">
        <div className="hero-title-stage">
          <p className="hero-eyebrow">THE AWAKENING // PROLOGUE</p>
          <h1 id="hero-main-title" className="hero-title">
            THE LAST HUMAN LIBRARY
          </h1>
          <p className="hero-subtitle">
            “What remains when humanity forgets everything?”
          </p>
        </div>

        <div className="hero-cta-wrap">
          <button
            type="button"
            className="btn-sanctuary hero-explore-btn"
            onClick={handleExploreStory}
          >
            <span className="hero-explore-sheen" aria-hidden="true" />
            <span className="hero-explore-orbit" aria-hidden="true" />
            <span className="hero-explore-label">EXPLORE THE STORY</span>
            <span className="hero-explore-arrow" aria-hidden="true">↓</span>
          </button>
        </div>
      </div>

      {!reducedMotion && (
        <div className="hero-controls-cluster">
          {!sequenceComplete && (
            <button
              type="button"
              className="hero-skip-btn"
              onClick={handleSkipIntro}
            >
              SKIP SEQUENCE →
            </button>
          )}
          <button
            type="button"
            className="hero-replay-btn"
            onClick={handleReplay}
          >
            ↺ REPLAY OPENING
          </button>
        </div>
      )}
    </section>
  );
}
