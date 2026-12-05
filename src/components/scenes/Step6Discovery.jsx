import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCinematicMusic } from '../../audio/MusicContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useResponsiveTier } from '../../hooks/useResponsiveTier';
import './Step6Discovery.css';

gsap.registerPlugin(ScrollTrigger);

function generateBoltPath(startX, startY, endY) {
  const segments = [];
  let x = startX;
  let y = startY;
  const steps = 9;
  const stepY = (endY - startY) / steps;

  for (let i = 0; i < steps; i += 1) {
    const nx = x + (Math.random() - 0.5) * 68;
    const ny = y + stepY;
    segments.push({ x1: x, y1: y, x2: nx, y2: ny, main: true });

    if (i >= 2 && i <= 6 && Math.random() > 0.45) {
      const bx = nx + (Math.random() > 0.5 ? 1 : -1) * (25 + Math.random() * 45);
      const by = ny + stepY * (0.9 + Math.random() * 0.7);
      segments.push({ x1: nx, y1: ny, x2: bx, y2: by, main: false });
    }
    x = nx;
    y = ny;
  }
  return segments;
}

export function Step6Discovery({ isActiveChapter = false }) {
  const location = useLocation();
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const skyCanvasRef = useRef(null);
  const weatherCanvasRef = useRef(null);
  const progressRef = useRef(0);
  const isActiveRef = useRef(isActiveChapter);
  const lightningFlashRef = useRef(0);
  const lastFlashCssRef = useRef(0);
  const thunderCooldownRef = useRef(0);
  const splashParticlesRef = useRef([]);
  const leftCollapsedRef = useRef(false);
  const rightCollapsedRef = useRef(false);
  const portalPlayedRef = useRef(false);
  const navigatedRef = useRef(false);
  const stRef = useRef(null);
  const cameraRefsRef = useRef({});

  const reducedMotion = useReducedMotion();
  const tier = useResponsiveTier();
  const { setStoryStage, playThunder, playBuildingCollapse, playDoorPortal } = useCinematicMusic();

  useEffect(() => {
    isActiveRef.current = isActiveChapter;
  }, [isActiveChapter]);

  const spawnCollapseSplash = useCallback((side) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const rect = sec.getBoundingClientRect();
    const cx = rect.width * (side === 'left' ? 0.2 : 0.8);
    const cy = rect.height * 0.68;
    const count = tier === 'mobile' ? 18 : 34;

    for (let i = 0; i < count; i += 1) {
      splashParticlesRef.current.push({
        x: cx + (Math.random() - 0.5) * (rect.width * 0.18),
        y: cy + (Math.random() - 0.5) * 26,
        vx: (Math.random() - 0.5) * 2.8,
        vy: -(1.4 + Math.random() * 3.6),
        size: 1.5 + Math.random() * 3.4,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        isMist: i % 2 === 0,
      });
    }
  }, [tier]);

  // Dual Canvas Storm Simulation:
  // 1) skyCanvasRef: Moving clouds + branching lightning
  // 2) weatherCanvasRef: Floodwater reflections, ripples, floating debris, pouring rain & step runoff
  useEffect(() => {
    const section = sectionRef.current;
    const skyCanvas = skyCanvasRef.current;
    const weatherCanvas = weatherCanvasRef.current;
    if (!section || !skyCanvas || !weatherCanvas) return undefined;

    const skyCtx = skyCanvas.getContext('2d');
    const wCtx = weatherCanvas.getContext('2d');
    if (!skyCtx || !wCtx) return undefined;

    const rainCount = tier === 'mobile' ? 110 : tier === 'tablet' ? 190 : 280;
    const cloudCount = tier === 'mobile' ? 7 : 12;
    const rippleCount = tier === 'mobile' ? 14 : 26;
    const debrisCount = tier === 'mobile' ? 7 : 12;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;
    let isVisible = false;
    let activeBolt = null;
    let nextBoltAt = 2400;

    const clouds = Array.from({ length: cloudCount }, (_, i) => ({
      x: Math.random(),
      y: 0.05 + (i % 4) * 0.085,
      rx: 0.16 + Math.random() * 0.18,
      ry: 0.055 + Math.random() * 0.05,
      speed: 0.000018 + Math.random() * 0.000028,
      shade: 0.24 + (i % 3) * 0.12,
    }));

    const raindrops = Array.from({ length: rainCount }, (_, i) => {
      const depth = i % 3; // 0: far fine mist, 1: mid steady, 2: near heavy streak
      return {
        x: Math.random(),
        y: Math.random(),
        depth,
        len: depth === 0 ? 12 : depth === 1 ? 22 : 34,
        vy: depth === 0 ? 0.0075 : depth === 1 ? 0.013 : 0.02,
        vx: depth === 0 ? -0.0014 : depth === 1 ? -0.0024 : -0.0038,
        alpha: depth === 0 ? 0.16 : depth === 1 ? 0.3 : 0.46,
      };
    });

    const ripples = Array.from({ length: rippleCount }, () => ({
      x: 0.06 + Math.random() * 0.88,
      y: 0.62 + Math.random() * 0.35,
      r: Math.random() * 18,
      maxR: 10 + Math.random() * 24,
      speed: 0.18 + Math.random() * 0.24,
    }));

    const debris = Array.from({ length: debrisCount }, (_, i) => ({
      x: 0.08 + Math.random() * 0.84,
      y: 0.67 + Math.random() * 0.27,
      w: 14 + Math.random() * 26,
      h: 3 + Math.random() * 4,
      rot: (Math.random() - 0.5) * 0.32,
      phase: Math.random() * Math.PI * 2,
      vx: (i % 2 === 0 ? 1 : -1) * (0.00004 + Math.random() * 0.00008),
    }));

    const reflectionColumns = [
      { x: 0.38, w: 0.014, color: '244, 178, 82', amp: 0.28 }, // Left building amber window
      { x: 0.41, w: 0.018, color: '224, 52, 62', amp: 0.22 }, // Ruined red sign reflection
      { x: 0.5, w: 0.036, color: '255, 206, 122', amp: 0.34 }, // Library warm sanctuary glow
      { x: 0.67, w: 0.016, color: '188, 224, 240', amp: 0.24 }, // Streetlight/truck headlight reflection
      { x: 0.78, w: 0.012, color: '244, 178, 82', amp: 0.2 }, // Right window amber
    ];

    const resize = () => {
      const rect = section.getBoundingClientRect();
      dpr = tier === 'mobile' ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      [skyCanvas, weatherCanvas].forEach((c) => {
        c.width = Math.floor(width * dpr);
        c.height = Math.floor(height * dpr);
        c.style.width = `${width}px`;
        c.style.height = `${height}px`;
      });
      skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (now) => {
      const p = progressRef.current;

      // Occasional branching lightning strike across upper storm clouds
      if (!reducedMotion && now >= nextBoltAt) {
        const boltX = width * (0.28 + Math.random() * 0.48);
        activeBolt = generateBoltPath(boltX, height * 0.02, height * (0.34 + Math.random() * 0.14));
        lightningFlashRef.current = 0.85;
        nextBoltAt = now + 4400 + Math.random() * 5200;

        if (isActiveRef.current && now - thunderCooldownRef.current > 3600) {
          thunderCooldownRef.current = now;
          playThunder(0.7 + p * 0.3);
        }
      }

      if (lightningFlashRef.current > 0) {
        lightningFlashRef.current = Math.max(0, lightningFlashRef.current - 0.045);
      }
      const flash = lightningFlashRef.current;

      // Only mutate --storm-flash CSS variable when flash is nonzero or resetting to 0 cleanly
      if (flash > 0.005 || lastFlashCssRef.current !== 0) {
        lastFlashCssRef.current = flash;
        section.style.setProperty('--storm-flash', flash.toFixed(3));
      }

      // ---- 1. SKY CANVAS: STORM CLOUDS + LIGHTNING BOLT ----
      skyCtx.clearRect(0, 0, width, height);

      if (flash > 0.02) {
        const flashGrad = skyCtx.createRadialGradient(
          width * 0.56,
          height * 0.18,
          10,
          width * 0.56,
          height * 0.25,
          width * 0.65
        );
        flashGrad.addColorStop(0, `rgba(220, 238, 250, ${(flash * 0.34).toFixed(3)})`);
        flashGrad.addColorStop(0.5, `rgba(116, 152, 174, ${(flash * 0.18).toFixed(3)})`);
        flashGrad.addColorStop(1, 'rgba(20, 30, 38, 0)');
        skyCtx.fillStyle = flashGrad;
        skyCtx.fillRect(0, 0, width, height);
      }

      // Drifting dark storm clouds
      for (let i = 0; i < clouds.length; i += 1) {
        const cl = clouds[i];
        if (!reducedMotion) {
          cl.x += cl.speed;
          if (cl.x - cl.rx > 1.05) cl.x = -cl.rx;
        }
        const cx = cl.x * width;
        const cy = cl.y * height;
        const grad = skyCtx.createRadialGradient(cx, cy, cl.rx * width * 0.15, cx, cy, cl.rx * width);
        const lit = Math.min(1, cl.shade + flash * 0.45);
        grad.addColorStop(0, `rgba(${Math.round(32 + lit * 55)}, ${Math.round(48 + lit * 65)}, ${Math.round(58 + lit * 72)}, 0.62)`);
        grad.addColorStop(1, 'rgba(18, 28, 35, 0)');
        skyCtx.fillStyle = grad;
        skyCtx.beginPath();
        skyCtx.ellipse(cx, cy, cl.rx * width, cl.ry * height, 0, 0, Math.PI * 2);
        skyCtx.fill();
      }

      // Branching lightning bolt stroke while bright
      if (activeBolt && flash > 0.28) {
        skyCtx.save();
        skyCtx.strokeStyle = `rgba(232, 244, 252, ${Math.min(1, flash * 1.15).toFixed(3)})`;
        if (tier !== 'mobile') {
          skyCtx.shadowColor = 'rgba(190, 226, 248, 0.9)';
          skyCtx.shadowBlur = 14;
        }
        for (let i = 0; i < activeBolt.length; i += 1) {
          const seg = activeBolt[i];
          skyCtx.lineWidth = seg.main ? 2.2 : 1.05;
          skyCtx.beginPath();
          skyCtx.moveTo(seg.x1, seg.y1);
          skyCtx.lineTo(seg.x2, seg.y2);
          skyCtx.stroke();
        }
        skyCtx.restore();
      } else if (flash <= 0.05) {
        activeBolt = null;
      }

      // ---- 2. WEATHER CANVAS: FLOODWATER REFLECTIONS, RIPPLES, DEBRIS, RAIN ----
      wCtx.clearRect(0, 0, width, height);

      // Floodwater horizon glides slightly lower as camera approaches library doors
      const waterTop = height * (0.61 + p * 0.14);

      // Vertical water reflection streaks (amber windows, crimson sign, cyan stormlight)
      const reflectFade = Math.max(0.18, 1 - Math.max(0, (p - 0.72) * 2.2));
      for (let i = 0; i < reflectionColumns.length; i += 1) {
        const rc = reflectionColumns[i];
        const rx = rc.x * width;
        const rw = rc.w * width;
        for (let b = 0; b < 14; b += 1) {
          const by = waterTop + (b / 14) * (height - waterTop);
          const waveX = Math.sin(now * 0.0028 + b * 0.9 + i) * (4 + b * 0.65);
          const bandAlpha = (0.34 - b * 0.02) * rc.amp * reflectFade * 2.2;
          if (bandAlpha <= 0.01) continue;
          wCtx.fillStyle = `rgba(${rc.color}, ${Math.max(0.02, bandAlpha).toFixed(3)})`;
          wCtx.fillRect(rx - rw * 0.5 + waveX, by, rw + b * 1.1, 3.2);
        }
      }

      // Expanding rain ripples across floodwater surface
      wCtx.save();
      for (let i = 0; i < ripples.length; i += 1) {
        const rp = ripples[i];
        if (!reducedMotion) {
          rp.r += rp.speed;
          if (rp.r > rp.maxR) {
            rp.r = 1;
            rp.x = 0.06 + Math.random() * 0.88;
            rp.y = 0.63 + Math.random() * 0.34;
          }
        }
        const ry = Math.max(waterTop + 8, rp.y * height);
        const alpha = (1 - rp.r / rp.maxR) * (0.28 + flash * 0.2);
        wCtx.strokeStyle = `rgba(182, 212, 226, ${alpha.toFixed(3)})`;
        wCtx.lineWidth = 0.9;
        wCtx.beginPath();
        wCtx.ellipse(rp.x * width, ry, rp.r * 1.4, rp.r * 0.35, 0, 0, Math.PI * 2);
        wCtx.stroke();
      }
      wCtx.restore();

      // Floating flood debris drifting slowly with water currents
      if (p < 0.82) {
        const debVis = Math.max(0, 1 - Math.max(0, (p - 0.64) * 5.2));
        wCtx.save();
        for (let i = 0; i < debris.length; i += 1) {
          const db = debris[i];
          if (!reducedMotion) {
            db.x += db.vx;
            if (db.x < 0.02) db.x = 0.98;
            if (db.x > 0.98) db.x = 0.02;
          }
          const bob = reducedMotion ? 0 : Math.sin(now * 0.0018 + db.phase) * 2.5;
          const dy = Math.max(waterTop + 14, db.y * height) + bob;
          wCtx.save();
          wCtx.translate(db.x * width, dy);
          wCtx.rotate(db.rot + Math.sin(now * 0.0012 + db.phase) * 0.06);
          wCtx.fillStyle = `rgba(24, 34, 42, ${(0.82 * debVis).toFixed(3)})`;
          wCtx.strokeStyle = `rgba(138, 166, 182, ${(0.28 * debVis).toFixed(3)})`;
          wCtx.lineWidth = 0.8;
          wCtx.fillRect(-db.w * 0.5, -db.h * 0.5, db.w, db.h);
          wCtx.strokeRect(-db.w * 0.5, -db.h * 0.5, db.w, db.h);
          wCtx.restore();
        }
        wCtx.restore();
      }

      // Building collapse splash spray & rubble water plumes
      const splashes = splashParticlesRef.current;
      if (splashes.length > 0) {
        wCtx.save();
        for (let i = splashes.length - 1; i >= 0; i -= 1) {
          const sp = splashes[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.09; // gravity arc back into floodwater
          sp.life -= sp.decay;
          if (sp.life <= 0) {
            splashes.splice(i, 1);
            continue;
          }
          wCtx.fillStyle = sp.isMist
            ? `rgba(196, 224, 238, ${(sp.life * 0.65).toFixed(3)})`
            : `rgba(28, 42, 52, ${(sp.life * 0.85).toFixed(3)})`;
          wCtx.beginPath();
          wCtx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
          wCtx.fill();
        }
        wCtx.restore();
      }

      // Multi-depth diagonal rainfall across the entire viewport
      wCtx.save();
      for (let i = 0; i < raindrops.length; i += 1) {
        const rd = raindrops[i];
        if (!reducedMotion) {
          rd.y += rd.vy;
          rd.x += rd.vx;
          if (rd.y > 1.05) {
            rd.y = -0.05;
            rd.x = Math.random() * 1.15;
          }
          if (rd.x < -0.05) rd.x = 1.05;
        }
        const rx = rd.x * width;
        const ry = rd.y * height;
        const flashBoost = 1 + flash * 0.75;
        wCtx.strokeStyle = `rgba(202, 224, 236, ${Math.min(0.75, rd.alpha * flashBoost).toFixed(3)})`;
        wCtx.lineWidth = rd.depth === 2 ? 1.35 : rd.depth === 1 ? 0.95 : 0.65;
        wCtx.beginPath();
        wCtx.moveTo(rx, ry);
        wCtx.lineTo(rx + rd.vx * height * 2.1, ry + rd.len);
        wCtx.stroke();
      }
      wCtx.restore();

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
  }, [playThunder, reducedMotion, tier]);

  // Continuous Cinematic Scroll-Driven Camera Sequence (Cached DOM refs + GPU transforms)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const setupCamera = (scrollLen) => {
        cameraRefsRef.current = {
          entryDark: section.querySelector('.discovery-entry-dark'),
          bgHorizon: section.querySelector('.discovery-horizon-layer'),
          hLeft: section.querySelector('.discovery-horizon-left'),
          hRight: section.querySelector('.discovery-horizon-right'),
          libraryWrap: section.querySelector('.discovery-library-wrap'),
          ruinsSides: section.querySelector('.discovery-ruins-layer'),
          ruinLeft: section.querySelector('.discovery-ruin-left'),
          ruinRight: section.querySelector('.discovery-ruin-right'),
          cablesLayer: section.querySelector('.discovery-cables-layer'),
          foregroundBoat: section.querySelector('.discovery-foreground-layer'),
          floodWater: section.querySelector('.discovery-flood-water'),
          soleText: section.querySelector('.discovery-sole-text'),
          doorFocusGlow: section.querySelector('.discovery-door-approach-glow'),
          doorLeft: section.querySelector('.discovery-door-left'),
          doorRight: section.querySelector('.discovery-door-right'),
          portalCore: section.querySelector('.discovery-portal-core'),
          portalFlash: section.querySelector('.discovery-portal-flash'),
          scrollHint: section.querySelector('.discovery-scroll-hint'),
        };

        const st = ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: `+=${scrollLen}`,
          pin: '.discovery-pinned-stage',
          scrub: 0.25,
          anticipatePin: 1,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          onLeave: () => {
            if (!navigatedRef.current) {
              navigatedRef.current = true;
              navigate('/collections');
            }
          },
          onUpdate: (self) => {
            const p = self.progress;
            progressRef.current = p;

            if (isActiveRef.current) {
              if (p < 0.36) setStoryStage('discovery-flood');
              else if (p < 0.46) setStoryStage('discovery-reveal');
              else if (p < 0.68) setStoryStage('discovery-text');
              else setStoryStage('discovery-doors');
            }

            const {
              entryDark,
              bgHorizon,
              hLeft,
              hRight,
              libraryWrap,
              ruinsSides,
              ruinLeft,
              ruinRight,
              cablesLayer,
              foregroundBoat,
              floodWater,
              soleText,
              doorFocusGlow,
              doorLeft,
              doorRight,
              portalCore,
              portalFlash,
              scrollHint,
            } = cameraRefsRef.current;

            // 1. Opening blackout veil fading smoothly from Science Lab into Aerial Storm
            if (entryDark) {
              const darkOp = p < 0.12 ? Math.max(0, 1 - p / 0.12) : 0;
              gsap.set(entryDark, { opacity: darkOp });
            }

            // 2. Smooth Continuous Multi-Plane Camera Travel:
            // Aerial (0..0.40) -> Descent & Library Reveal (0.40..0.68) -> Approach (0.68..0.84)
            // -> Doors Open + Zoom Straight Through Into Red/White Flashing Light (0.84..1.00)
            let camScale = 1;
            let camY = 0;

            if (p < 0.4) {
              const t = p / 0.4;
              camScale = 0.94 + t * 0.3;
              camY = 6 - t * 6;
            } else if (p < 0.68) {
              const t = (p - 0.4) / 0.28;
              camScale = 1.24 + t * 0.16;
              camY = t * 1.8;
            } else if (p < 0.82) {
              const t = (p - 0.68) / 0.14;
              const eased = t * t * (3 - 2 * t);
              camScale = 1.4 + eased * 0.78;
              camY = 1.8 + eased * 11.4;
            } else {
              const t = Math.min(1, (p - 0.82) / 0.12);
              const rush = t * t;
              camScale = 2.18 + rush * 2.45; // rushes straight into the open doorway!
              camY = 13.2 + rush * 3.5;
            }

            if (bgHorizon) {
              gsap.set(bgHorizon, {
                scale: 0.96 + (camScale - 0.94) * 0.22,
                yPercent: camY * 0.35,
              });
            }

            if (libraryWrap) {
              gsap.set(libraryWrap, {
                scale: camScale,
                yPercent: camY,
                transformOrigin: '50% 56%',
              });
            }

            // Other City Buildings Collapse/Fall Into the Floodwater While Library Stands Intact
            if (hLeft) {
              const fallL = p >= 0.28 ? Math.min(1, (p - 0.28) / 0.32) : 0;
              gsap.set(hLeft, {
                rotation: -14 * fallL,
                y: 135 * fallL,
                opacity: 1 - fallL * 0.75,
                svgOrigin: '260 550',
              });
            }
            if (hRight) {
              const fallR = p >= 0.34 ? Math.min(1, (p - 0.34) / 0.32) : 0;
              gsap.set(hRight, {
                rotation: 13 * fallR,
                y: 145 * fallR,
                opacity: 1 - fallR * 0.75,
                svgOrigin: '1160 550',
              });
            }

            if (ruinLeft) {
              if (p >= 0.3 && !leftCollapsedRef.current) {
                leftCollapsedRef.current = true;
                playBuildingCollapse();
                spawnCollapseSplash('left');
              } else if (p < 0.26) {
                leftCollapsedRef.current = false;
              }
              const shakeL = p >= 0.26 && p < 0.35 ? Math.sin(p * 170) * 5 : 0;
              const dropL = p >= 0.3 ? Math.min(1, (p - 0.3) / 0.34) : 0;
              const baseShiftL = tier === 'mobile' ? 115 : 0;
              gsap.set(ruinLeft, {
                x: baseShiftL + shakeL,
                rotation: -24 * dropL,
                y: 270 * dropL,
                opacity: 1 - dropL * 0.88,
                svgOrigin: '210 660',
              });
            }

            if (ruinRight) {
              if (p >= 0.42 && !rightCollapsedRef.current) {
                rightCollapsedRef.current = true;
                playBuildingCollapse();
                spawnCollapseSplash('right');
              } else if (p < 0.38) {
                rightCollapsedRef.current = false;
              }
              const shakeR = p >= 0.38 && p < 0.46 ? Math.sin(p * 170) * 5 : 0;
              const dropR = p >= 0.42 ? Math.min(1, (p - 0.42) / 0.32) : 0;
              const baseShiftR = tier === 'mobile' ? -115 : 0;
              gsap.set(ruinRight, {
                x: baseShiftR + shakeR,
                rotation: 22 * dropR,
                y: 280 * dropR,
                opacity: 1 - dropR * 0.88,
                svgOrigin: '1220 660',
              });
            }

            if (ruinsSides) {
              gsap.set(ruinsSides, {
                scale: 1 + (camScale - 0.94) * 0.75,
                yPercent: camY * 0.65,
                transformOrigin: '50% 62%',
              });
            }

            if (cablesLayer) {
              gsap.set(cablesLayer, {
                scale: 1 + p * 0.75,
                yPercent: -p * 26,
                opacity: Math.max(0, 1 - Math.max(0, (p - 0.35) * 3.4)),
              });
            }

            if (foregroundBoat) {
              const passT = Math.min(1, p / 0.56);
              gsap.set(foregroundBoat, {
                scale: 1 + passT * 0.45,
                xPercent: -passT * 28,
                yPercent: passT * 36,
                opacity: p < 0.4 ? 1 : Math.max(0, 1 - (p - 0.4) / 0.16),
              });
            }

            if (floodWater) {
              gsap.set(floodWater, {
                yPercent: p * 12,
              });
            }

            if (doorFocusGlow) {
              const doorStrength = p >= 0.65 ? Math.min(1, (p - 0.65) / 0.25) : 0;
              gsap.set(doorFocusGlow, { opacity: doorStrength });
            }

            // 3. The ONLY Permitted Text: "BUT ONE PLACE REMAINED"
            if (soleText) {
              let textOp = 0;
              let textY = 12;
              if (p >= 0.45 && p < 0.51) {
                textOp = (p - 0.45) / 0.06;
                textY = (1 - textOp) * 12;
              } else if (p >= 0.51 && p < 0.58) {
                textOp = 1;
                textY = 0;
              } else if (p >= 0.58 && p < 0.65) {
                textOp = Math.max(0, 1 - (p - 0.58) / 0.07);
                textY = -(1 - textOp) * 8;
              }
              gsap.set(soleText, { opacity: textOp, y: textY });
            }

            // 4. Door Opening + Full-Screen Flashing Red & White Light + Navigate Before Un-pinning
            const openT = p >= 0.78 ? Math.min(1, (p - 0.78) / 0.11) : 0;
            if (p >= 0.78 && !portalPlayedRef.current) {
              portalPlayedRef.current = true;
              playDoorPortal();
            } else if (p < 0.75) {
              portalPlayedRef.current = false;
            }

            if (doorLeft) {
              gsap.set(doorLeft, { scaleX: Math.max(0.12, 1 - openT * 0.88), svgOrigin: '668 460' });
            }
            if (doorRight) {
              gsap.set(doorRight, { scaleX: Math.max(0.12, 1 - openT * 0.88), svgOrigin: '772 460' });
            }
            if (portalCore) {
              gsap.set(portalCore, { opacity: openT });
            }

            if (portalFlash) {
              const flashT = p >= 0.83 ? Math.min(1, (p - 0.83) / 0.11) : 0;
              gsap.set(portalFlash, { opacity: flashT });
            }

            if (scrollHint) {
              const hintOp = p < 0.78 ? 1 : Math.max(0, 1 - (p - 0.78) / 0.06);
              gsap.set(scrollHint, { opacity: hintOp });
            }

            // Advance into /collections cleanly while pinned portal fills screen (prevents Footer jump)
            if (self.direction > 0 && p >= 0.94 && !navigatedRef.current) {
              navigatedRef.current = true;
              navigate('/collections');
            } else if (p < 0.86) {
              navigatedRef.current = false;
            }
          },
        });

        stRef.current = st;

        return () => {
          stRef.current = null;
          st.kill();
        };
      };

      mm.add('(min-width: 1024px)', () => setupCamera(3550));
      mm.add('(min-width: 768px) and (max-width: 1023px)', () => setupCamera(2900));
      mm.add('(max-width: 767px)', () => setupCamera(1450));

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, [navigate, playBuildingCollapse, playDoorPortal, reducedMotion, setStoryStage, spawnCollapseSplash, tier]);

  // When returning backward from Step 8 (/collections), place visitor right at the open doorway (p = 0.90)
  useEffect(() => {
    if (!location.state?.fromPortal) return undefined;

    const timer = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      const st = stRef.current;
      if (st) {
        const returnY = st.start + (st.end - st.start) * 0.77;
        navigatedRef.current = false;
        window.scrollTo(0, returnY);
      }
      navigate('.', { replace: true, state: null });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [location.state, navigate]);

  return (
    <section
      id="step-6-anchor"
      ref={sectionRef}
      className={`discovery-chapter ${reducedMotion ? 'discovery-chapter--reduced' : ''}`}
      aria-label="The Last Place That Remained"
    >
      <div className="discovery-pinned-stage">
        {/* Storm Sky Gradient & Cloud Canvas */}
        <div className="discovery-storm-sky" aria-hidden="true" />
        <canvas ref={skyCanvasRef} className="discovery-sky-canvas" aria-hidden="true" />

        {/* Layer 1: Distant Flooded Skyline Horizon (Left & Right Halves Collapse During Scroll) */}
        <div className="discovery-horizon-layer" aria-hidden="true">
          <svg
            className="discovery-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <g className="discovery-horizon-left">
              <path
                d="M0 595 L0 480 L55 462 L55 415 L84 415 L84 452 L145 452 L145 505 L230 505 L230 432 L265 405 L298 432 L298 518 L410 518 L410 470 L465 470 L465 555 L0 595 Z"
                fill="rgba(22, 34, 42, 0.72)"
              />
              <path
                d="M270 405 L270 375 M290 405 L290 375 M262 375 L298 375 L292 348 L268 348 Z"
                stroke="rgba(42, 60, 72, 0.8)"
                strokeWidth="2"
              />
            </g>
            <g className="discovery-horizon-right">
              <path
                d="M975 555 L975 455 L1035 455 L1035 510 L1110 510 L1110 422 L1175 422 L1175 495 L1265 495 L1265 445 L1340 445 L1340 502 L1440 502 L1440 595 Z"
                fill="rgba(22, 34, 42, 0.72)"
              />
              <path
                d="M1125 422 L1125 385 M1152 422 L1152 385 M1116 385 L1162 385 L1154 358 L1124 358 Z"
                stroke="rgba(42, 60, 72, 0.8)"
                strokeWidth="2"
              />
            </g>
          </svg>
        </div>

        {/* Layer 2: Floodwater Body Surface */}
        <div className="discovery-flood-water" aria-hidden="true" />

        {/* Layer 3: THE SURVIVING LIBRARY (Identical Architectural Silhouette in Full Monumental Detail) */}
        <div className="discovery-library-wrap" aria-hidden="true">
          <svg
            className="discovery-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <defs>
              <linearGradient id="libStoneFacade" x1="720" y1="210" x2="720" y2="670" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#354855" />
                <stop offset="50%" stopColor="#24333d" />
                <stop offset="100%" stopColor="#162129" />
              </linearGradient>
              <linearGradient id="libPedimentGrad" x1="720" y1="165" x2="720" y2="270" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#496272" />
                <stop offset="100%" stopColor="#22303a" />
              </linearGradient>
              <linearGradient id="oakDoorGrad" x1="720" y1="356" x2="720" y2="578" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3a281d" />
                <stop offset="55%" stopColor="#271a13" />
                <stop offset="100%" stopColor="#18100c" />
              </linearGradient>
              <radialGradient id="amberDoorHalo" cx="50%" cy="60%" r="48%">
                <stop offset="0%" stopColor="#ffd27d" stopOpacity="0.65" />
                <stop offset="52%" stopColor="#d97f2b" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#162129" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffe7a6" stopOpacity="0.96" />
                <stop offset="40%" stopColor="#f09a38" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#d97f2b" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Elevated Stone Plinth & Flooded Stone Entrance Steps */}
            <g>
              <polygon points="480,582 960,582 982,606 458,606" fill="#283842" stroke="rgba(166,196,214,0.22)" strokeWidth="1" />
              <polygon points="458,606 982,606 1006,632 434,632" fill="#1e2b33" stroke="rgba(166,196,214,0.16)" strokeWidth="1" />
              <polygon points="434,632 1006,632 1030,662 410,662" fill="#152128" stroke="rgba(128,166,188,0.18)" strokeWidth="1" />
              {/* Rainwater Flowing Streams & Shimmering Puddles Across the Steps */}
              <path
                d="M570 584 L562 630 M642 584 L636 655 M718 584 L718 662 M796 584 L802 655 M865 584 L874 630"
                stroke="rgba(196, 224, 238, 0.28)"
                strokeWidth="1.5"
                strokeDasharray="10 8"
              />
              <ellipse cx="720" cy="608" rx="145" ry="6" fill="rgba(255, 206, 120, 0.16)" />
            </g>

            {/* Classical Pediment (Exact Match to Persistent Library Silhouette) */}
            <polygon
              points="496,274 720,174 944,274"
              fill="url(#libPedimentGrad)"
              stroke="rgba(198, 222, 236, 0.34)"
              strokeWidth="1.6"
            />
            <polygon
              points="526,267 720,188 914,267"
              fill="#1b262f"
              stroke="rgba(164, 194, 212, 0.25)"
              strokeWidth="1.2"
            />
            {/* Sculptural Pediment Relief Ornamentation */}
            <circle cx="720" cy="236" r="18" stroke="rgba(240, 204, 146, 0.42)" strokeWidth="1.3" />
            <circle cx="720" cy="236" r="7" fill="rgba(244, 186, 102, 0.36)" />
            <path d="M615 256 L685 232 M825 256 L755 232" stroke="rgba(198,222,236,0.22)" strokeWidth="1.4" />

            {/* Entablature / Carved Architrave Frieze + Architectural Signboard */}
            <rect x="484" y="274" width="472" height="24" fill="#2c3c47" stroke="rgba(182,210,226,0.28)" strokeWidth="1.3" />
            <g className="library-facade-board">
              <rect
                x="548"
                y="272"
                width="344"
                height="26"
                rx="1.5"
                fill="#152028"
                stroke="rgba(222, 178, 118, 0.58)"
                strokeWidth="1.25"
              />
              <rect
                x="553"
                y="275.5"
                width="334"
                height="19"
                fill="none"
                stroke="rgba(222, 178, 118, 0.26)"
                strokeWidth="0.75"
              />
              <text
                x="720"
                y="289"
                textAnchor="middle"
                fill="#efe2c4"
                fillOpacity="0.94"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontSize="13.5"
                fontWeight="600"
                letterSpacing="3.4"
              >
                THE LAST HUMAN LIBRARY
              </text>
            </g>

            {/* Library Facade Walls & Wing Reliefs */}
            <rect x="506" y="296" width="428" height="286" fill="url(#libStoneFacade)" stroke="rgba(164,196,214,0.24)" strokeWidth="1.2" />

            {/* Side Sanctuary Arched Windows with Subtle Warm Interior Ember Hint */}
            <path d="M598 446 V374 C598 358 622 358 622 374 V446 Z" fill="#131c22" stroke="rgba(176,204,220,0.28)" strokeWidth="1.1" />
            <path d="M818 446 V374 C818 358 842 358 842 374 V446 Z" fill="#131c22" stroke="rgba(176,204,220,0.28)" strokeWidth="1.1" />
            <path d="M602 444 V377 C602 365 618 365 618 377 V444 Z" fill="rgba(244, 178, 82, 0.16)" />
            <path d="M822 444 V377 C822 365 838 365 838 377 V444 Z" fill="rgba(244, 178, 82, 0.16)" />

            {/* Recessed Portico Portal Core (Glowing Red & White Light Behind Opening Doors) */}
            <g className="discovery-portal-core" opacity="0">
              <path d="M668 582 V380 C668 340 772 340 772 380 V582 Z" fill="#FFFFFF" />
              <ellipse cx="720" cy="465" rx="46" ry="95" fill="#E02035" opacity="0.72" />
              <ellipse cx="720" cy="465" rx="22" ry="68" fill="#FFFFFF" opacity="0.98" />
            </g>

            {/* Massive Carved Twin Wooden Entrance Doors — Split Left & Right Wings That Swing Open */}
            <g className="discovery-door-left">
              <path
                d="M668 582 V380 C668 340 720 340 720 348 V582 Z"
                fill="url(#oakDoorGrad)"
                stroke="rgba(222, 178, 118, 0.45)"
                strokeWidth="1.6"
              />
              <rect x="680" y="405" width="30" height="72" rx="2" fill="none" stroke="rgba(218, 172, 112, 0.28)" strokeWidth="1.2" />
              <rect x="680" y="492" width="30" height="68" rx="2" fill="none" stroke="rgba(218, 172, 112, 0.24)" strokeWidth="1.2" />
              <circle cx="711" cy="486" r="4.5" stroke="#dfb06a" strokeWidth="1.4" />
            </g>
            <g className="discovery-door-right">
              <path
                d="M720 582 V348 C720 340 772 340 772 380 V582 Z"
                fill="url(#oakDoorGrad)"
                stroke="rgba(222, 178, 118, 0.45)"
                strokeWidth="1.6"
              />
              <rect x="730" y="405" width="30" height="72" rx="2" fill="none" stroke="rgba(218, 172, 112, 0.28)" strokeWidth="1.2" />
              <rect x="730" y="492" width="30" height="68" rx="2" fill="none" stroke="rgba(218, 172, 112, 0.24)" strokeWidth="1.2" />
              <circle cx="729" cy="486" r="4.5" stroke="#dfb06a" strokeWidth="1.4" />
            </g>
            {/* Warm Golden Sanctuary Lantern Sconces Flanking the Doors */}
            <circle cx="642" cy="412" r="24" fill="url(#lanternGlow)" />
            <circle cx="642" cy="412" r="4.5" fill="#ffe9ad" />
            <circle cx="798" cy="412" r="24" fill="url(#lanternGlow)" />
            <circle cx="798" cy="412" r="4.5" fill="#ffe9ad" />

            {/* Four Monumental Classical Fluted Pillars Framing Entrance */}
            {[524, 566, 850, 892].map((px) => (
              <g key={px}>
                <rect x={px - 4} y="296" width="30" height="10" fill="#3a4e5b" stroke="rgba(186,214,230,0.3)" strokeWidth="1" />
                <rect x={px} y="306" width="22" height="266" fill="#2a3a45" stroke="rgba(164,196,214,0.28)" strokeWidth="1.1" />
                <line x1={px + 7} y1="308" x2={px + 7} y2="570" stroke="rgba(18,26,32,0.72)" strokeWidth="1.4" />
                <line x1={px + 15} y1="308" x2={px + 15} y2="570" stroke="rgba(182,210,226,0.18)" strokeWidth="1" />
                <rect x={px - 4} y="572" width="30" height="10" fill="#32434f" stroke="rgba(186,214,230,0.28)" strokeWidth="1" />
              </g>
            ))}
          </svg>
        </div>

        {/* Layer 4: Flooded City Ruins on Left & Right (Faithful to Reference Architecture & Lighting) */}
        <div className="discovery-ruins-layer" aria-hidden="true">
          <svg
            className="discovery-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <defs>
              <radialGradient id="amberWindowGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffe5a3" stopOpacity="0.92" />
                <stop offset="45%" stopColor="#e88d32" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1b262e" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="crimsonSignGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ff5e68" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#d92434" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#1b262e" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="headlightCone" x1="0" y1="0" x2="1" y2="0.4">
                <stop offset="0%" stopColor="#e8f5fb" stopOpacity="0.42" />
                <stop offset="100%" stopColor="#e8f5fb" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Left Flooded Stone Hotel/Building + Shattered Rooftop Sign (Falls Into Floodwater) */}
            <g className="discovery-ruin-left">
              <polygon points="0,245 365,285 365,675 0,695" fill="#18232b" stroke="rgba(146,178,196,0.2)" strokeWidth="1.2" />
              <polygon points="365,285 452,320 452,658 365,675" fill="#121c22" stroke="rgba(146,178,196,0.16)" strokeWidth="1" />
              {/* Rooftop Iron Truss + Flickering Red Broken Neon Sign */}
              <path d="M165 262 L165 162 L320 178 L320 280 M165 210 L320 226 M240 170 L240 272" stroke="rgba(22,32,38,0.9)" strokeWidth="2.4" />
              <ellipse cx="242" cy="212" rx="95" ry="48" fill="url(#crimsonSignGlow)" />
              <path d="M192 204 C215 190 250 224 295 202" stroke="#ff5e68" strokeWidth="3.2" strokeLinecap="round" />

              {/* Amber Candle/Fire Lit Windows on Partially Submerged Building */}
              <rect x="255" y="395" width="28" height="44" fill="rgba(255,212,126,0.75)" />
              <rect x="304" y="400" width="26" height="44" fill="rgba(240,152,58,0.62)" />
              <circle cx="290" cy="422" r="56" fill="url(#amberWindowGlow)" opacity="0.55" />
              <rect x="255" y="472" width="28" height="46" fill="rgba(240,152,58,0.48)" />
              <rect x="304" y="476" width="26" height="44" fill="#0f171c" />
              {/* Broken Dark Upper Windows */}
              <rect x="195" y="330" width="24" height="36" fill="#0c1216" />
              <rect x="255" y="334" width="26" height="38" fill="#0c1216" />
              <rect x="304" y="338" width="26" height="38" fill="#0c1216" />
            </g>

            {/* Right Flooded Industrial Arcade + Wooden Catwalk Bridge + Vehicle (Falls Into Floodwater) */}
            <g className="discovery-ruin-right">
              <polygon points="1035,280 1440,185 1440,680 1035,642" fill="#162129" stroke="rgba(146,178,196,0.22)" strokeWidth="1.2" />
              {/* Arched Upper Windows on Right Facade */}
              {[1075, 1145, 1220, 1300].map((wx, idx) => (
                <path
                  key={wx}
                  d={`M${wx} ${410 - idx * 14} V345 C${wx} ${325 - idx * 14} ${wx + 42} ${325 - idx * 14} ${wx + 42} ${345 - idx * 14} V${410 - idx * 14} Z`}
                  fill="#0e161b"
                  stroke="rgba(146,178,196,0.16)"
                  strokeWidth="1"
                />
              ))}

              {/* Tilted Wooden Catwalk Bridge on Flooded Pilings (Reference Motif) */}
              <path
                d="M895 490 L1320 518 L1320 532 L895 504 Z"
                fill="#121a20"
              />
              <path
                d="M925 504 L918 650 M985 508 L978 655 M1055 512 L1048 660 M1135 517 L1128 666 M1225 522 L1218 672"
                stroke="#0f161b"
                strokeWidth="7"
              />
              {/* Silhouetted Sentinel Watchman on Broken Pier */}
              <g transform="translate(1078, 434)">
                <circle cx="10" cy="10" r="5" fill="#0a1014" />
                <path d="M5 17 L15 17 L18 44 L14 66 L10 46 L6 66 L2 44 Z" fill="#0a1014" />
              </g>

              {/* Streetlamp Beam + Half-Submerged Vintage Truck With Glowing Headlights */}
              <polygon points="1185,365 980,625 1080,635" fill="url(#headlightCone)" opacity="0.55" />
              <g transform="translate(1020, 560)">
                <path d="M18 36 L44 12 L105 10 L134 32 L148 74 L12 74 Z" fill="#111a20" stroke="rgba(156,190,210,0.22)" strokeWidth="1" />
                <circle cx="24" cy="48" r="9" fill="#fff2c8" />
                <circle cx="24" cy="48" r="28" fill="url(#amberWindowGlow)" />
              </g>
            </g>
          </svg>
        </div>

        {/* Layer 5: Overhead Swaying Power & Telegraph Wires (Reference Framing) */}
        <div className="discovery-cables-layer" aria-hidden="true">
          <svg
            className="discovery-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <path d="M0 180 Q460 295 1440 145" stroke="rgba(16, 24, 30, 0.85)" strokeWidth="2.2" />
            <path d="M0 212 Q520 338 1440 205" stroke="rgba(16, 24, 30, 0.72)" strokeWidth="1.6" />
            <path d="M0 142 Q640 245 1440 95" stroke="rgba(22, 32, 40, 0.68)" strokeWidth="1.3" />
          </svg>
        </div>

        {/* Layer 6: Pouring Rain, Reflections, Ripples & Debris Canvas */}
        <canvas ref={weatherCanvasRef} className="discovery-weather-canvas" aria-hidden="true" />

        {/* Layer 7: Drifting Mist Clouds Across Lower Flood & Steps */}
        <div className="discovery-mist-band" aria-hidden="true" />

        {/* Layer 8: Foreground Lone Traveler in Wooden Rowboat Gliding Past Left Frame */}
        <div className="discovery-foreground-layer" aria-hidden="true">
          <svg
            className="discovery-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            {/* Wooden Rowboat Prow & Seated Cloaked Figure from Reference Composition */}
            <path
              d="M95 815 L520 715 C595 700 622 722 572 780 L470 895 L70 900 Z"
              fill="#11171b"
              stroke="rgba(164, 192, 208, 0.22)"
              strokeWidth="1.6"
            />
            <path d="M165 820 L542 732 M220 848 L515 768" stroke="rgba(42, 54, 62, 0.65)" strokeWidth="2.2" />
            {/* Seated Traveler Silhouette Looking Across Flood Toward Surviving Library */}
            <path
              d="M210 825 C208 750 226 675 268 648 C295 632 332 645 344 690 L372 795 Z"
              fill="#0c1216"
              stroke="rgba(170, 200, 218, 0.2)"
              strokeWidth="1.3"
            />
            <circle cx="294" cy="608" r="28" fill="#0d1419" stroke="rgba(182, 212, 228, 0.25)" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Warm Final Threshold Glow Around Wooden Entrance Doors */}
        <div className="discovery-door-approach-glow" aria-hidden="true" />

        {/* Layer 9: Dramatic Message & Highlighted Scroll Up Cue Through Door Opening */}
        <div className="discovery-text-stage">
          <p className="discovery-sole-text">BUT ONE PLACE REMAINED</p>
          {reducedMotion && (
            <button
              type="button"
              className="btn-sanctuary discovery-reduced-enter-btn"
              onClick={() => {
                playDoorPortal();
                navigate('/collections');
              }}
            >
              OPEN THE LIBRARY DOORS →
            </button>
          )}
        </div>
        <p className="discovery-scroll-hint">
          Scroll up <span className="scroll-arrow-up" aria-hidden="true">↑</span>
        </p>

        {/* Full-Screen Flashing Red & White Light Strobe/Portal Over Door Opening & Zoom-In */}
        <div className="discovery-portal-flash" aria-hidden="true" />

        {/* Opening Transition Darkness Veil From Step 6 */}
        <div className="discovery-entry-dark" aria-hidden="true" />
      </div>
    </section>
  );
}
