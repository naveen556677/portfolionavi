'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import clsx from 'clsx';
import styles from './HeaderPet.module.scss';

type HeaderPetMode = 'coding' | 'walk' | 'run' | 'climb' | 'happy';
type EdgeSide = 'logo' | 'bottom' | 'right' | 'top' | 'left';

const CODER_QUIPS = [
  'Coding with Next.js~',
  'Shipping clean UI!',
  'Redux-Saga green!',
  'Pat to deploy boost!',
  'Debugging at 60 FPS~',
  'Double-click to sprint!',
];

interface HeaderPetProps {
  isScrolled: boolean;
}

export function HeaderPet({ isScrolled }: HeaderPetProps) {
  const petWrapRef = useRef<HTMLDivElement | null>(null);
  const rotatorRef = useRef<HTMLDivElement | null>(null);
  const eyeRef = useRef<SVGGElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const rotTweenRef = useRef<gsap.core.Tween | null>(null);

  const [mode, setMode] = useState<HeaderPetMode>('coding');
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [edge, setEdge] = useState<EdgeSide>('logo');
  const [quip, setQuip] = useState<string>('Coding by Naveen~');
  const [showQuip, setShowQuip] = useState<boolean>(false);
  const [burstCount, setBurstCount] = useState<number>(0);

  const isHoveredRef = useRef<boolean>(false);
  const isScrolledRef = useRef<boolean>(isScrolled);
  const facingRef = useRef<'left' | 'right'>('right');
  const quipIdxRef = useRef<number>(0);
  const stepCountRef = useRef<number>(0);

  isScrolledRef.current = isScrolled;
  facingRef.current = facing;

  useEffect(() => {
    const petEl = petWrapRef.current;
    const rotatorEl = rotatorRef.current;
    const frameEl = petEl?.parentElement;
    if (!petEl || !rotatorEl || !frameEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCompactViewport = () => window.innerWidth < 1024;

    const getLogoRestPos = () => {
      const logoEl = frameEl.querySelector<HTMLElement>('a[aria-label="Naveenkumar S - Home"]');
      const navEl = frameEl.querySelector<HTMLElement>('[data-nav-track]');
      const actionsEl = frameEl.querySelector<HTMLElement>('[data-nav-actions]');
      const frameRect = frameEl.getBoundingClientRect();
      if (logoEl && frameRect.width > 0) {
        const logoRect = logoEl.getBoundingClientRect();
        const rightBoundEl = navEl && navEl.getBoundingClientRect().width > 0 ? navEl : actionsEl;
        const rightBoundLeft = rightBoundEl
          ? rightBoundEl.getBoundingClientRect().left - frameRect.left
          : frameRect.width - 56;
        const idealX = logoRect.right - frameRect.left + 6;
        const fitsInline = idealX + 46 < rightBoundLeft;

        if (fitsInline) {
          const y = Math.max(4, frameRect.height * 0.5 - 22);
          return { x: idealX, y, onRim: false };
        }

        // Fall back to clearest gap before right actions so logo text is never overlapped
        const safeRightX = Math.max(10, Math.min(frameRect.width - 54, rightBoundLeft - 48));
        return { x: safeRightX, y: Math.max(4, frameRect.height * 0.5 - 22), onRim: false };
      }
      return { x: 185, y: 13, onRim: false };
    };

    const snapToRest = () => {
      const logoPos = getLogoRestPos();
      gsap.set(petEl, { x: logoPos.x, y: logoPos.y });
      gsap.set(rotatorEl, { rotation: 0 });
      setEdge(logoPos.onRim ? 'bottom' : 'logo');
    };

    snapToRest();

    const ro = new ResizeObserver(() => {
      if (isCompactViewport() || (!isHoveredRef.current && mode === 'coding')) {
        snapToRest();
      }
    });
    ro.observe(frameEl);

    if (prefersReducedMotion || isCompactViewport()) {
      const handleCompactResize = () => snapToRest();
      window.addEventListener('resize', handleCompactResize);
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', handleCompactResize);
      };
    }

    let cancelled = false;
    let loopTimer: ReturnType<typeof setTimeout> | null = null;

    // Eye tracking toward cursor inside header
    const onPointerMove = (e: MouseEvent) => {
      if (!eyeRef.current) return;
      const r = petEl.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const normX = Math.max(-1, Math.min(1, dx / 220)) * (facingRef.current === 'left' ? -1 : 1);
      const normY = Math.max(-1, Math.min(1, dy / 180));
      gsap.to(eyeRef.current, {
        x: normX * 2.3,
        y: normY * 1.6,
        duration: 0.14,
        overwrite: 'auto',
      });
    };

    const moveStep = (
      x: number,
      y: number,
      rotation: number,
      duration: number,
      nextMode: HeaderPetMode,
      nextEdge: EdgeSide,
      ease: string = 'sine.inOut'
    ) => {
      const curX = Number(gsap.getProperty(petEl, 'x')) || 0;
      if (Math.abs(x - curX) > 6) {
        const nextDir = x < curX ? 'left' : 'right';
        facingRef.current = nextDir;
        setFacing(nextDir);
      }
      setMode(nextMode);
      setEdge(nextEdge);

      tweenRef.current?.kill();
      rotTweenRef.current?.kill();
      rotTweenRef.current = gsap.to(rotatorEl, {
        rotation,
        duration: Math.min(0.45, duration * 0.5),
        ease: 'power2.out',
      });
      tweenRef.current = gsap.to(petEl, {
        x,
        y,
        duration,
        ease,
        onComplete: () => {
          if (!cancelled) {
            setMode('coding');
            scheduleNext();
          }
        },
      });
    };

    const scheduleNext = () => {
      if (cancelled) return;
      // Pause long enough between sprints so visitor clearly watches the mascot typing on its laptop!
      const pauseMs = gsap.utils.random(2200, 3800);
      loopTimer = setTimeout(() => {
        if (cancelled) return;
        if (isHoveredRef.current) {
          scheduleNext();
          return;
        }

        const frameRect = frameEl.getBoundingClientRect();
        const fw = Math.max(300, frameRect.width);
        const fh = frameRect.height || 70;
        const logoPos = getLogoRestPos();

        stepCountRef.current += 1;
        const step = stepCountRef.current % 7;

        if (step === 1) {
          // Step onto bottom outside rim under NAVEENKUMAR
          moveStep(Math.max(24, logoPos.x - 16), fh - 14, 0, 0.85, 'walk', 'bottom');
        } else if (step === 2) {
          // Sprint across bottom outside edge with laptop tucked!
          const rightRunX = gsap.utils.clamp(90, fw - 62, fw * 0.82);
          moveStep(rightRunX, fh - 14, 0, 1.3, 'run', 'bottom', 'power2.inOut');
        } else if (step === 3) {
          // Climb right outer edge corner cleanly outside interactive controls
          const rightEdgeX = isScrolledRef.current ? fw - 22 : fw - 44;
          moveStep(rightEdgeX, fh * 0.45, -90, 0.8, 'climb', 'right');
        } else if (step === 4) {
          // Patrol along bottom-mid rim away from top nav track links
          const midLeftX = gsap.utils.clamp(40, fw - 90, fw * 0.25);
          moveStep(midLeftX, fh - 14, 0, 1.35, 'run', 'bottom', 'power1.inOut');
        } else if (step === 5) {
          // Climb left outer edge near NAVEENKUMAR
          const leftX = isScrolledRef.current ? -12 : 8;
          moveStep(leftX, fh * 0.4, 90, 0.85, 'climb', 'left');
        } else if (step === 6) {
          // Walk along bottom edge back toward NAVEENKUMAR
          moveStep(logoPos.x, fh - 14, 0, 1.0, 'walk', 'bottom');
        } else {
          // Hop back onto coding perch beside NAVEENKUMAR name
          moveStep(logoPos.x, logoPos.y, 0, 0.75, 'walk', logoPos.onRim ? 'bottom' : 'logo');
        }
      }, pauseMs);
    };

    scheduleNext();

    const handleResize = () => {
      if (isHoveredRef.current) return;
      const logoPos = getLogoRestPos();
      gsap.to(petEl, { x: logoPos.x, y: logoPos.y, duration: 0.35 });
      gsap.to(rotatorEl, { rotation: 0, duration: 0.35 });
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      ro.disconnect();
      if (loopTimer) clearTimeout(loopTimer);
      tweenRef.current?.kill();
      rotTweenRef.current?.kill();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Re-align cleanly after scrolled pill frame transition finishes (320ms)
  useEffect(() => {
    const petEl = petWrapRef.current;
    const rotatorEl = rotatorRef.current;
    const frameEl = petEl?.parentElement;
    if (!petEl || !rotatorEl || !frameEl) return;

    const timer = setTimeout(() => {
      if (isHoveredRef.current) return;
      const logoEl = frameEl.querySelector<HTMLElement>('a[aria-label="Naveenkumar S - Home"]');
      const navEl = frameEl.querySelector<HTMLElement>('[data-nav-track]');
      const actionsEl = frameEl.querySelector<HTMLElement>('[data-nav-actions]');
      const frameRect = frameEl.getBoundingClientRect();
      if (!logoEl || frameRect.width <= 0) return;

      const logoRect = logoEl.getBoundingClientRect();
      const rightBoundEl = navEl && navEl.getBoundingClientRect().width > 0 ? navEl : actionsEl;
      const rightBoundLeft = rightBoundEl
        ? rightBoundEl.getBoundingClientRect().left - frameRect.left
        : frameRect.width - 56;
      const idealX = logoRect.right - frameRect.left + 6;
      const x = idealX + 46 < rightBoundLeft ? idealX : Math.max(10, Math.min(frameRect.width - 54, rightBoundLeft - 48));
      const y = Math.max(4, frameRect.height * 0.5 - 22);
      gsap.to(petEl, { x, y, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
      gsap.set(rotatorEl, { rotation: 0 });
      setEdge('logo');
    }, 340);

    return () => clearTimeout(timer);
  }, [isScrolled]);

  // Auto-hide quip softly after 3.2s unless hovered
  useEffect(() => {
    if (!showQuip) return;
    const t = setTimeout(() => {
      if (!isHoveredRef.current) setShowQuip(false);
    }, 3200);
    return () => clearTimeout(t);
  }, [showQuip, quip]);

  const handleClick = () => {
    setMode('happy');
    setBurstCount((c) => c + 1);
    const next = CODER_QUIPS[quipIdxRef.current % CODER_QUIPS.length];
    quipIdxRef.current += 1;
    setQuip(next);
    setShowQuip(true);

    setTimeout(() => {
      setMode('coding');
    }, 1150);
  };

  const handleDoubleClick = () => {
    const petEl = petWrapRef.current;
    const frameEl = petEl?.parentElement;
    if (!petEl || !frameEl) return;

    const fw = frameEl.getBoundingClientRect().width;
    const fh = frameEl.getBoundingClientRect().height || 70;
    const curX = Number(gsap.getProperty(petEl, 'x')) || 0;
    const sprintTarget = curX > fw * 0.5 ? 24 : fw - 56;

    const nextDir = sprintTarget < curX ? 'left' : 'right';
    facingRef.current = nextDir;
    setFacing(nextDir);
    setMode('run');
    setEdge('bottom');
    setBurstCount((c) => c + 1);
    setQuip('Turbo sprint!!');
    setShowQuip(true);

    tweenRef.current?.kill();
    rotTweenRef.current?.kill();
    if (rotatorRef.current) {
      gsap.to(rotatorRef.current, { rotation: 0, duration: 0.25 });
    }
    tweenRef.current = gsap.to(petEl, {
      x: sprintTarget,
      y: fh - 11,
      duration: 0.95,
      ease: 'power2.inOut',
      onComplete: () => setMode('coding'),
    });
  };

  const isCoding = mode === 'coding';

  return (
    <div
      ref={petWrapRef}
      className={clsx(styles.headerPet, {
        [styles['headerPet--coding']]: isCoding,
        [styles['headerPet--walk']]: mode === 'walk',
        [styles['headerPet--run']]: mode === 'run',
        [styles['headerPet--climb']]: mode === 'climb',
        [styles['headerPet--happy']]: mode === 'happy',
        [styles['headerPet--left']]: facing === 'left',
      })}
      data-edge={edge}
      onMouseEnter={() => {
        isHoveredRef.current = true;
        tweenRef.current?.pause();
        setShowQuip(true);
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        tweenRef.current?.play();
      }}
    >
      {/* Floating Tiny < /> Badge while Coding */}
      {isCoding && (
        <span className={styles.headerPet__codeTag} aria-hidden="true">
          &lt;/&gt;
        </span>
      )}

      {/* Sparkle / Heart Burst */}
      <AnimatePresence>
        {burstCount > 0 && (mode === 'happy' || mode === 'run') && (
          <motion.div
            key={burstCount}
            initial={{ opacity: 1, y: 0, scale: 0.6 }}
            animate={{ opacity: 0, y: 18, scale: 1.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className={styles.headerPet__burst}
            aria-hidden="true"
          >
            <Heart size={10} />
            <Sparkles size={10} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speed Dust Puffs during Turbo Run */}
      {mode === 'run' && (
        <span className={styles.headerPet__dust} aria-hidden="true">
          <span className={styles.headerPet__dustDot} />
          <span className={styles.headerPet__dustDot} />
        </span>
      )}

      {/* Cute Coder Chibi Mascot with Headphones, Glasses & Open Laptop */}
      <div ref={rotatorRef} className={styles.headerPet__rotator}>
        <motion.button
          type="button"
          onClick={handleClick}
          onDoubleClick={handleDoubleClick}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.88 }}
          animate={mode === 'happy' ? { y: [0, -7, 0, -4, 0] } : { y: 0 }}
          transition={{ duration: 0.42 }}
          className={styles.headerPet__btn}
          aria-label="Cute interactive coder companion pet using laptop — click to pat or double click to sprint"
          data-cursor="pill"
          data-cursor-label="CODER PET"
        >
          <svg viewBox="0 0 52 50" className={styles.petSprite} aria-hidden="true">
            {/* Headphones Band */}
            <path d="M10 21 C 10 8, 38 8, 38 21" className={styles.petSprite__headband} />

            {/* Cute Sprout / Antenna Ears peeking above */}
            <rect x="14" y="6" width="5" height="6" rx="2.5" className={styles.petSprite__earLeft} />
            <rect x="29" y="6" width="5" height="6" rx="2.5" className={styles.petSprite__earRight} />

            {/* Rounded Chibi Body */}
            <rect x="10" y="12" width="28" height="24" rx="8" className={styles.petSprite__body} />

            {/* Headphone Earcups */}
            <rect x="6" y="19" width="5" height="10" rx="2.5" className={styles.petSprite__earcup} />
            <rect x="37" y="19" width="5" height="10" rx="2.5" className={styles.petSprite__earcup} />

            {/* Soft Cheek Blush */}
            <circle cx="15.5" cy="26.5" r="2.3" className={styles.petSprite__blush} />
            <circle cx="32.5" cy="26.5" r="2.3" className={styles.petSprite__blush} />

            {/* Expressive Kawaii Eyes */}
            <g ref={eyeRef} className={styles.petSprite__eyes}>
              {mode === 'happy' ? (
                <>
                  <path d="M16 22 Q 18.5 18.5, 21 22" className={styles.petSprite__happyEye} />
                  <path d="M27 22 Q 29.5 18.5, 32 22" className={styles.petSprite__happyEye} />
                </>
              ) : (
                <g className={styles.petSprite__blink}>
                  <circle cx="18.5" cy="21.5" r="2.6" className={styles.petSprite__eye} />
                  <circle cx="29.5" cy="21.5" r="2.6" className={styles.petSprite__eye} />
                  <circle cx="17.7" cy="20.6" r="0.9" className={styles.petSprite__eyeSpark} />
                  <circle cx="28.7" cy="20.6" r="0.9" className={styles.petSprite__eyeSpark} />
                </g>
              )}
            </g>

            {/* Cute Coder Glasses Frames + Bridge */}
            <rect x="14.5" y="18" width="8" height="7" rx="2.5" className={styles.petSprite__glasses} />
            <rect x="25.5" y="18" width="8" height="7" rx="2.5" className={styles.petSprite__glasses} />
            <line x1="22.5" y1="21.5" x2="25.5" y2="21.5" className={styles.petSprite__glassesBridge} />

            {/* Cute Smile */}
            <path d="M21.5 28 Q 24 30, 26.5 28" className={styles.petSprite__mouth} />

            {/* Typing Paws when Coding vs Side Paws when Walking */}
            <circle
              cx={isCoding ? 23 : 9}
              cy={isCoding ? 33 : 27}
              r="3"
              className={styles.petSprite__pawA}
            />
            <circle
              cx={isCoding ? 31 : 39}
              cy={isCoding ? 33 : 27}
              r="3"
              className={styles.petSprite__pawB}
            />

            {/* 4 Stubby Stepping Legs */}
            <rect x="13" y="36" width="5" height="6" rx="2.5" className={styles.petSprite__legA} />
            <rect x="19" y="36" width="5" height="6" rx="2.5" className={styles.petSprite__legB} />
            <rect x="25" y="36" width="5" height="6" rx="2.5" className={styles.petSprite__legA} />
            <rect x="31" y="36" width="5" height="6" rx="2.5" className={styles.petSprite__legB} />

            {/* Open Miniature Glowing Coding Laptop (Appears actively when Coding!) */}
            {isCoding && (
              <g className={styles.petSprite__laptopGroup}>
                {/* Laptop Screen Angled Toward Coder */}
                <polygon points="27,27 48,25 46,38 25,38" className={styles.petSprite__laptopScreen} />
                {/* Animated Code Lines Inside Mini Screen */}
                <line x1="29" y1="29.5" x2="42" y2="28.5" className={styles.petSprite__codeLineA} />
                <line x1="29" y1="32.5" x2="39" y2="31.5" className={styles.petSprite__codeLineB} />
                <line x1="28.5" y1="35.5" x2="43" y2="34.5" className={styles.petSprite__codeLineA} />
                {/* Laptop Base Keyboard */}
                <rect x="19" y="38" width="27" height="3.5" rx="1.5" className={styles.petSprite__laptopBase} />
              </g>
            )}
          </svg>
        </motion.button>
      </div>

      {/* Downward-facing Speech Bubble */}
      <AnimatePresence>
        {showQuip && (
          <motion.span
            key={quip}
            initial={{ opacity: 0, y: -4, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className={styles.headerPet__bubble}
          >
            {quip}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
