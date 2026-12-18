'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, X, Heart, Navigation } from 'lucide-react';
import clsx from 'clsx';
import { PetId, useAppearance } from '@/app/providers';
import styles from './DevPet.module.scss';

gsap.registerPlugin(ScrollTrigger);

type PetMood = 'idle' | 'walk' | 'happy' | 'purr' | 'flip' | 'drag' | 'sleep' | 'scroll' | 'curious';

const PET_QUIPS: Record<Exclude<PetId, 'off'>, string[]> = {
  codex: [
    'Redux-Saga synced!',
    'Next.js build green!',
    'Double-click for a flip!',
    'Zero inline styles!',
    'Drag me along the bar!',
  ],
  cat: [
    'Purrfect 60 FPS!',
    'Razorpay state tested!',
    'Catching cursor sparks~',
    'Rub my head to purr!',
    'Nap time after deploy!',
  ],
  orbit: [
    'Maps API telemetry locked!',
    'Following your pointer!',
    'PDF CV ready above!',
    'SVG packets streaming!',
    'Double-tap for orbital spin!',
  ],
};

const SECTION_LINES: Record<string, string> = {
  home: 'Ready to build together?',
  projects: 'Venba & EM Agri live!',
  skills: 'Hover cards for 3D tilt!',
  about: 'Watch live telemetry packets!',
  experience: '1.5+ yrs shipping code',
  contact: 'Let us talk engineering!',
};

function getContextHint(el: Element | null): string | null {
  if (!el) return null;
  if (el.closest('a[download], [data-cursor-label="PDF CV"]')) return 'Grab the PDF resume!';
  if (el.closest('[data-cursor-label="CASE STUDY"]')) return 'Click to inspect architecture!';
  if (el.closest('[data-cursor-label="3D ORBIT"]')) return 'Try hovering the 3D orbit!';
  if (el.closest('[data-cursor-label="ARCHITECTURE"]')) return 'Live SVG data packets!';
  if (el.closest('#contact form')) return 'Say hello to Naveen!';
  if (el.closest('[aria-label*="Theme"], [aria-controls]')) return 'Switch 5 editorial themes!';
  return null;
}

interface SpriteProps {
  mood: PetMood;
  eyeRef: React.RefObject<SVGGElement | null>;
}

function CodexBotSprite({ mood, eyeRef }: SpriteProps) {
  return (
    <svg viewBox="0 0 64 64" className={styles.petSvg} aria-hidden="true">
      {/* Antenna */}
      <line x1="32" y1="7" x2="32" y2="15" className={styles.petSvg__stroke} />
      <circle
        cx="32"
        cy="6"
        r="3.5"
        className={clsx(styles.petSvg__accentFill, {
          [styles['petSvg__antennaActive']]: mood === 'curious' || mood === 'happy' || mood === 'purr',
        })}
      />

      {/* Ears / Side Sensors */}
      <rect x="7" y="26" width="5" height="12" rx="2.5" className={styles.petSvg__accentFill} />
      <rect x="52" y="26" width="5" height="12" rx="2.5" className={styles.petSvg__accentFill} />

      {/* Chassis Body */}
      <rect x="12" y="15" width="40" height="34" rx="10" className={styles.petSvg__body} />
      {/* Visor Screen */}
      <rect x="17" y="21" width="30" height="17" rx="5" className={styles.petSvg__screen} />

      {/* Live Tracking Eyes */}
      <g ref={eyeRef} className={styles.petSvg__eyeTracker}>
        {mood === 'sleep' ? (
          <>
            <line x1="21" y1="30" x2="27" y2="30" className={styles.petSvg__eyeLine} />
            <line x1="37" y1="30" x2="43" y2="30" className={styles.petSvg__eyeLine} />
          </>
        ) : mood === 'happy' || mood === 'purr' || mood === 'flip' ? (
          <>
            <polyline points="21,31 24,27 27,31" className={styles.petSvg__eyeLine} />
            <polyline points="37,31 40,27 43,31" className={styles.petSvg__eyeLine} />
          </>
        ) : mood === 'drag' ? (
          <>
            <circle cx="24" cy="29.5" r="3.2" className={styles.petSvg__eyeAccent} />
            <circle cx="40" cy="29.5" r="3.2" className={styles.petSvg__eyeAccent} />
          </>
        ) : (
          <g className={styles.petSvg__blink}>
            <rect x="22" y="26" width="4.5" height="7" rx="2" className={styles.petSvg__eyeAccent} />
            <rect x="37.5" y="26" width="4.5" height="7" rx="2" className={styles.petSvg__eyeAccent} />
          </g>
        )}
      </g>

      {/* Mouth / Status Bar */}
      <line x1="27" y1="43" x2="37" y2="43" className={styles.petSvg__strokeMuted} />

      {/* Feet Treads */}
      <rect
        x="19"
        y="50"
        width="9"
        height="6"
        rx="3"
        className={clsx(styles.petSvg__limbLeft, {
          [styles['petSvg__limbDangle']]: mood === 'drag',
        })}
      />
      <rect
        x="36"
        y="50"
        width="9"
        height="6"
        rx="3"
        className={clsx(styles.petSvg__limbRight, {
          [styles['petSvg__limbDangleAlt']]: mood === 'drag',
        })}
      />
    </svg>
  );
}

function CodeCatSprite({ mood, eyeRef }: SpriteProps) {
  return (
    <svg viewBox="0 0 64 64" className={styles.petSvg} aria-hidden="true">
      {/* Curved Animated Tail */}
      <path
        d="M15 47 Q 4 42, 8 30 Q 10 24, 15 26"
        className={clsx(styles.petSvg__tail, {
          [styles['petSvg__tail--excited']]: mood === 'happy' || mood === 'purr' || mood === 'curious',
        })}
      />

      {/* Ears */}
      <polygon points="16,22 20,9 29,18" className={styles.petSvg__body} />
      <polygon points="48,22 44,9 35,18" className={styles.petSvg__body} />
      <polygon points="19,19 21,13 26,18" className={styles.petSvg__accentFill} />
      <polygon points="45,19 43,13 38,18" className={styles.petSvg__accentFill} />

      {/* Head & Body */}
      <ellipse cx="32" cy="34" rx="18" ry="16" className={styles.petSvg__body} />

      {/* Live Tracking Eyes */}
      <g ref={eyeRef} className={styles.petSvg__eyeTracker}>
        {mood === 'sleep' ? (
          <>
            <path d="M21 32 Q 24 35, 27 32" className={styles.petSvg__eyeLine} />
            <path d="M37 32 Q 40 35, 43 32" className={styles.petSvg__eyeLine} />
          </>
        ) : mood === 'happy' || mood === 'purr' || mood === 'flip' ? (
          <>
            <path d="M21 33 Q 24 28, 27 33" className={styles.petSvg__eyeLine} />
            <path d="M37 33 Q 40 28, 43 33" className={styles.petSvg__eyeLine} />
          </>
        ) : (
          <g className={styles.petSvg__blink}>
            <circle cx="24.5" cy="32" r="3" className={styles.petSvg__eyeAccent} />
            <circle cx="39.5" cy="32" r="3" className={styles.petSvg__eyeAccent} />
          </g>
        )}
      </g>

      {/* Nose & Whiskers */}
      <polygon points="30,36 34,36 32,38.5" className={styles.petSvg__accentFill} />
      <line x1="11" y1="35" x2="18" y2="36" className={styles.petSvg__strokeMuted} />
      <line x1="11" y1="39" x2="18" y2="38.5" className={styles.petSvg__strokeMuted} />
      <line x1="53" y1="35" x2="46" y2="36" className={styles.petSvg__strokeMuted} />
      <line x1="53" y1="39" x2="46" y2="38.5" className={styles.petSvg__strokeMuted} />

      {/* Paws */}
      <ellipse
        cx="24"
        cy="51"
        rx="5"
        ry="3.5"
        className={clsx(styles.petSvg__limbLeft, {
          [styles['petSvg__limbDangle']]: mood === 'drag',
        })}
      />
      <ellipse
        cx="40"
        cy="51"
        rx="5"
        ry="3.5"
        className={clsx(styles.petSvg__limbRight, {
          [styles['petSvg__limbDangleAlt']]: mood === 'drag',
        })}
      />
    </svg>
  );
}

function OrbitSparkSprite({ mood, eyeRef }: SpriteProps) {
  return (
    <svg viewBox="0 0 64 64" className={styles.petSvg} aria-hidden="true">
      {/* Tilted Spinning Ring */}
      <g className={styles.petSvg__ringSpin}>
        <ellipse
          cx="32"
          cy="32"
          rx="25"
          ry="10"
          transform="rotate(-24 32 32)"
          className={styles.petSvg__orbitRing}
        />
        <circle cx="11" cy="40" r="3" className={styles.petSvg__accentFill} />
      </g>

      {/* Core Sphere */}
      <circle cx="32" cy="32" r="15" className={styles.petSvg__body} />
      <circle cx="32" cy="32" r="11" className={styles.petSvg__screen} />

      {/* Live Tracking Eyes */}
      <g ref={eyeRef} className={styles.petSvg__eyeTracker}>
        {mood === 'sleep' ? (
          <>
            <line x1="25" y1="32" x2="29" y2="32" className={styles.petSvg__eyeLine} />
            <line x1="35" y1="32" x2="39" y2="32" className={styles.petSvg__eyeLine} />
          </>
        ) : mood === 'happy' || mood === 'purr' || mood === 'flip' ? (
          <>
            <polyline points="25,33 27.5,29 30,33" className={styles.petSvg__eyeLine} />
            <polyline points="34,33 36.5,29 39,33" className={styles.petSvg__eyeLine} />
          </>
        ) : (
          <g className={styles.petSvg__blink}>
            <circle cx="27.5" cy="31.5" r="2.6" className={styles.petSvg__eyeAccent} />
            <circle cx="36.5" cy="31.5" r="2.6" className={styles.petSvg__eyeAccent} />
          </g>
        )}
      </g>

      {/* Floating Hands */}
      <circle
        cx="12"
        cy="24"
        r="3.5"
        className={clsx(styles.petSvg__limbLeft, {
          [styles['petSvg__limbDangle']]: mood === 'drag',
        })}
      />
      <circle
        cx="52"
        cy="24"
        r="3.5"
        className={clsx(styles.petSvg__limbRight, {
          [styles['petSvg__limbDangleAlt']]: mood === 'drag',
        })}
      />
    </svg>
  );
}

export function DevPet() {
  const { pet, mounted, setPet } = useAppearance();
  const dockRef = useRef<HTMLDivElement | null>(null);
  const bodyTiltRef = useRef<HTMLDivElement | null>(null);
  const eyeRef = useRef<SVGGElement | null>(null);
  const walkTweenRef = useRef<gsap.core.Tween | null>(null);

  const [mood, setMood] = useState<PetMood>('idle');
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [followCursor, setFollowCursor] = useState<boolean>(true);
  const [bubbleText, setBubbleText] = useState<string>('Ready to build together?');
  const [showBubble, setShowBubble] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [heartBurst, setHeartBurst] = useState<number>(0);

  const lastActivityRef = useRef<number>(Date.now());
  const quipIndexRef = useRef<number>(0);
  const moodRef = useRef<PetMood>('idle');
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartRef = useRef<{ clientX: number; dockX: number; moved: boolean } | null>(null);
  const rubStateRef = useRef<{ lastX: number; dir: number; flips: number; lastFlipTime: number }>({
    lastX: 0,
    dir: 0,
    flips: 0,
    lastFlipTime: 0,
  });
  const lastHintRef = useRef<string | null>(null);
  const followCursorRef = useRef<boolean>(true);

  moodRef.current = mood;
  isHoveredRef.current = isHovered;
  isDraggingRef.current = isDragging;
  followCursorRef.current = followCursor;

  const isEnabled = mounted && pet !== 'off';

  // Greet smoothly when switching mascot style
  useEffect(() => {
    if (!mounted || pet === 'off') return;
    setMood('happy');
    setBubbleText(
      pet === 'codex'
        ? 'Codex Bot online!'
        : pet === 'cat'
        ? 'Code Cat reporting in!'
        : 'Orbit Spark synced!'
    );
    setShowBubble(true);
    setHeartBurst((c) => c + 1);
    lastActivityRef.current = Date.now();

    const t = setTimeout(() => setMood('idle'), 1400);
    return () => clearTimeout(t);
  }, [pet, mounted]);

  // Real-time live cursor eye-tracking, head-tilt, proximity reaction, cursor-following patrol, and scroll triggers
  useEffect(() => {
    if (!isEnabled) return;
    const dock = dockRef.current;
    if (!dock) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const getBounds = () => {
      const vw = window.innerWidth;
      if (vw < 640) {
        const minSafe = 176;
        const maxSafe = Math.max(minSafe, vw - 122);
        const centered = Math.round((minSafe + maxSafe) / 2);
        return { minX: Math.min(centered, maxSafe), maxX: maxSafe };
      }
      return { minX: 205, maxX: Math.max(240, vw - 175) };
    };

    const bounds = getBounds();
    const initialX = window.innerWidth < 640 ? bounds.minX : Math.max(bounds.minX, bounds.maxX - 95);
    gsap.set(dock, { x: initialX });

    // On phones (< 768px), skip autonomous patrol loops and scroll-velocity loops for 60fps battery savings
    if (prefersReducedMotion || window.innerWidth < 768) {
      const handlePhoneResize = () => {
        const b = getBounds();
        gsap.set(dock, { x: b.minX });
      };
      window.addEventListener('resize', handlePhoneResize);
      return () => window.removeEventListener('resize', handlePhoneResize);
    }

    // Ultra-responsive head-tilt quickTo helper; eyes look up eyeRef.current dynamically across mascot swaps
    const headRotTo =
      !prefersReducedMotion && bodyTiltRef.current
        ? gsap.quickTo(bodyTiltRef.current, 'rotation', { duration: 0.28, ease: 'power3.out' })
        : null;

    let mouseX = -9999;
    let mouseY = -9999;
    let lastChaseAt = 0;

    const handleGlobalMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      lastActivityRef.current = Date.now();

      // Wake up excitedly if sleeping and pointer moves
      if (moodRef.current === 'sleep') {
        setMood('curious');
        setBubbleText('Oh, hi there!');
        setShowBubble(true);
        setTimeout(() => {
          if (moodRef.current === 'curious') setMood('idle');
        }, 1200);
      }

      if (prefersReducedMotion || !isDesktopPointer) return;

      const rect = dock.getBoundingClientRect();
      const petCenterX = rect.left + rect.width / 2;
      const petCenterY = rect.top + rect.height / 2;
      const dx = mouseX - petCenterX;
      const dy = mouseY - petCenterY;
      const dist = Math.hypot(dx, dy);

      // Update facing toward cursor whenever close or stationary
      if (Math.abs(dx) > 12 && !walkTweenRef.current?.isActive() && !isDraggingRef.current) {
        setFacing(dx < 0 ? 'left' : 'right');
      }

      // Note: CSS flips `.petSvg` via scaleX(-1) when facing left, so invert local eye X offset if facing left!
      const dirSign = (dx < 0 && !walkTweenRef.current?.isActive()) ? -1 : 1;
      const normX = Math.max(-1, Math.min(1, dx / 260)) * dirSign;
      const normY = Math.max(-1, Math.min(1, dy / 220));

      if (eyeRef.current) {
        gsap.to(eyeRef.current, {
          x: normX * 3.8,
          y: normY * 2.6,
          duration: 0.14,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
      headRotTo?.(Math.max(-9, Math.min(9, (dx / 240) * 8)));

      // Context hint when cursor pauses on interactive UI landmarks
      const hoveredHint = getContextHint(e.target as Element | null);
      if (hoveredHint && hoveredHint !== lastHintRef.current) {
        lastHintRef.current = hoveredHint;
        setBubbleText(hoveredHint);
        setShowBubble(true);
      } else if (!hoveredHint) {
        lastHintRef.current = null;
      }

      // Head rub / fast-stroke "purr" detection while cursor moves right over the pet!
      if (isHoveredRef.current && !isDraggingRef.current) {
        const now = Date.now();
        const delta = mouseX - rubStateRef.current.lastX;
        if (Math.abs(delta) > 6) {
          const newDir = delta > 0 ? 1 : -1;
          if (rubStateRef.current.dir !== 0 && newDir !== rubStateRef.current.dir) {
            if (now - rubStateRef.current.lastFlipTime < 450) {
              rubStateRef.current.flips += 1;
            } else {
              rubStateRef.current.flips = 1;
            }
            rubStateRef.current.lastFlipTime = now;
            if (rubStateRef.current.flips >= 3 && moodRef.current !== 'purr') {
              rubStateRef.current.flips = 0;
              setMood('purr');
              setHeartBurst((c) => c + 1);
              setBubbleText('Hehe, that tickles! ♥');
              setShowBubble(true);
              setTimeout(() => {
                if (moodRef.current === 'purr') setMood('idle');
              }, 1700);
            }
          }
          rubStateRef.current.dir = newDir;
        }
        rubStateRef.current.lastX = mouseX;
      }

      // Live Cursor Chase when Follow mode is active & pointer isn't right on top of the pet
      const now = Date.now();
      if (
        followCursorRef.current &&
        window.innerWidth >= 768 &&
        !isHoveredRef.current &&
        !isDraggingRef.current &&
        moodRef.current !== 'happy' &&
        moodRef.current !== 'purr' &&
        moodRef.current !== 'flip' &&
        now - lastChaseAt > 950 &&
        dist > 135 &&
        dist < 620
      ) {
        lastChaseAt = now;
        const b = getBounds();
        const curX = Number(gsap.getProperty(dock, 'x')) || b.minX;
        // Stop just to the side of the pointer so we don't sit directly under cursor clicks!
        const offset = mouseX > curX ? -78 : 78;
        const targetX = gsap.utils.clamp(b.minX, b.maxX, mouseX + offset);
        const moveDist = Math.abs(targetX - curX);

        if (moveDist > 26) {
          setFacing(targetX < curX ? 'left' : 'right');
          setMood('walk');
          walkTweenRef.current?.kill();
          walkTweenRef.current = gsap.to(dock, {
            x: targetX,
            duration: Math.max(0.7, Math.min(2.1, moveDist / 210)),
            ease: 'power2.out',
            onComplete: () => {
              if (!isDraggingRef.current) setMood('idle');
            },
          });
        }
      }
    };

    // Gentle autonomous patrol & idle sleeping when pointer is resting elsewhere
    let cancelled = false;
    let patrolTimer: ReturnType<typeof setTimeout> | null = null;

    const schedulePatrol = () => {
      if (cancelled || prefersReducedMotion) return;
      patrolTimer = setTimeout(() => {
        if (cancelled) return;

        if (Date.now() - lastActivityRef.current > 14000) {
          setMood('sleep');
          setBubbleText('Zzz...');
          setShowBubble(false);
          if (eyeRef.current) {
            gsap.to(eyeRef.current, { x: 0, y: 0, duration: 0.25, overwrite: 'auto' });
          }
          headRotTo?.(-6);
          schedulePatrol();
          return;
        }

        if (
          isHoveredRef.current ||
          isDraggingRef.current ||
          walkTweenRef.current?.isActive() ||
          window.innerWidth < 640
        ) {
          schedulePatrol();
          return;
        }

        const b = getBounds();
        const curX = Number(gsap.getProperty(dock, 'x')) || b.minX;
        const targetX = gsap.utils.random(b.minX, b.maxX, 1);
        const distance = Math.abs(targetX - curX);

        if (distance < 32) {
          setMood('curious');
          setTimeout(() => {
            if (moodRef.current === 'curious') setMood('idle');
          }, 900);
          schedulePatrol();
          return;
        }

        setFacing(targetX < curX ? 'left' : 'right');
        setMood('walk');
        walkTweenRef.current?.kill();
        walkTweenRef.current = gsap.to(dock, {
          x: targetX,
          duration: Math.max(1.3, Math.min(3.4, distance / 95)),
          ease: 'sine.inOut',
          onComplete: () => {
            if (!cancelled && !isDraggingRef.current) {
              setMood('idle');
              schedulePatrol();
            }
          },
        });
      }, gsap.utils.random(3600, 6200));
    };

    schedulePatrol();

    // Section triggers
    const sectionTriggers: ScrollTrigger[] = [];
    Object.entries(SECTION_LINES).forEach(([secId, line]) => {
      const el = document.getElementById(secId);
      if (!el) return;
      sectionTriggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => {
            lastActivityRef.current = Date.now();
            setBubbleText(line);
            setShowBubble(true);
          },
          onEnterBack: () => {
            lastActivityRef.current = Date.now();
            setBubbleText(line);
            setShowBubble(true);
          },
        })
      );
    });

    const scrollVelocityTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        lastActivityRef.current = Date.now();
        const vel = Math.abs(self.getVelocity());
        if (!prefersReducedMotion && vel > 240 && !isDraggingRef.current) {
          setMood((prev) =>
            prev === 'happy' || prev === 'purr' || prev === 'flip' ? prev : 'scroll'
          );
        }
      },
    });

    const handleResize = () => {
      const b = getBounds();
      const cur = Number(gsap.getProperty(dock, 'x')) || b.minX;
      gsap.set(dock, { x: gsap.utils.clamp(b.minX, b.maxX, cur) });
    };

    window.addEventListener('mousemove', handleGlobalMouseMove, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      cancelled = true;
      if (patrolTimer) clearTimeout(patrolTimer);
      walkTweenRef.current?.kill();
      sectionTriggers.forEach((st) => st.kill());
      scrollVelocityTrigger.kill();
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [isEnabled]);

  // Reset transient scroll mood back to idle cleanly
  useEffect(() => {
    if (mood !== 'scroll') return;
    const t = setTimeout(() => setMood('idle'), 650);
    return () => clearTimeout(t);
  }, [mood]);

  // Auto-hide speech bubble cleanly after timeout unless hovered
  useEffect(() => {
    if (!showBubble || isHovered) return;
    const t = setTimeout(() => setShowBubble(false), 3800);
    return () => clearTimeout(t);
  }, [showBubble, bubbleText, isHovered]);

  // Pointer drag support along horizontal dock
  useEffect(() => {
    if (!isEnabled) return;
    const dock = dockRef.current;
    if (!dock) return;

    const handlePointerMove = (e: PointerEvent) => {
      const start = dragStartRef.current;
      if (!start) return;
      const dx = e.clientX - start.clientX;
      if (Math.abs(dx) > 5) {
        start.moved = true;
        if (!isDraggingRef.current) {
          setIsDragging(true);
          setMood('drag');
          walkTweenRef.current?.kill();
          setBubbleText('Wheee!');
          setShowBubble(true);
        }
        const vw = window.innerWidth;
        const minX = vw < 640 ? Math.max(82, vw / 2 - 42) : 205;
        const maxX = vw < 640 ? Math.min(vw - 140, vw / 2 - 12) : Math.max(240, vw - 175);
        const nextX = gsap.utils.clamp(minX, maxX, start.dockX + dx);
        setFacing(dx < 0 ? 'left' : 'right');
        gsap.set(dock, { x: nextX });
      }
    };

    const handlePointerUp = () => {
      const start = dragStartRef.current;
      dragStartRef.current = null;
      if (start?.moved) {
        setIsDragging(false);
        setMood('happy');
        setHeartBurst((c) => c + 1);
        setBubbleText('Nice spot!');
        setShowBubble(true);
        setTimeout(() => setMood('idle'), 900);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isEnabled]);

  if (!mounted || pet === 'off') return null;

  const activePet: Exclude<PetId, 'off'> = pet;

  const handleSpritePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    const dock = dockRef.current;
    if (!dock) return;
    lastActivityRef.current = Date.now();
    dragStartRef.current = {
      clientX: e.clientX,
      dockX: Number(gsap.getProperty(dock, 'x')) || 0,
      moved: false,
    };
  };

  const handlePetClick = () => {
    if (dragStartRef.current?.moved) return;
    lastActivityRef.current = Date.now();
    walkTweenRef.current?.kill();
    setMood('happy');
    setHeartBurst((c) => c + 1);

    const quips = PET_QUIPS[activePet];
    const nextQuip = quips[quipIndexRef.current % quips.length];
    quipIndexRef.current += 1;
    setBubbleText(nextQuip);
    setShowBubble(true);

    setTimeout(() => {
      if (moodRef.current === 'happy') setMood('idle');
    }, 1500);
  };

  const handlePetDoubleClick = () => {
    lastActivityRef.current = Date.now();
    walkTweenRef.current?.kill();
    setMood('flip');
    setHeartBurst((c) => c + 1);
    setBubbleText('Backflip! 360°');
    setShowBubble(true);

    setTimeout(() => {
      if (moodRef.current === 'flip') setMood('idle');
    }, 1100);
  };

  return (
    <aside
      ref={dockRef}
      className={styles.petDock}
      aria-label="Interactive developer companion pet"
      onMouseEnter={() => {
        lastActivityRef.current = Date.now();
        walkTweenRef.current?.pause();
        setIsHovered(true);
        if (mood === 'sleep') setMood('idle');
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        walkTweenRef.current?.play();
      }}
    >
      {/* Contextual Speech Bubble */}
      <AnimatePresence>
        {(showBubble || mood === 'sleep') && (
          <motion.div
            key={mood === 'sleep' ? 'sleep' : bubbleText}
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className={clsx(styles.petDock__bubble, {
              [styles['petDock__bubble--sleep']]: mood === 'sleep',
            })}
          >
            <span>{mood === 'sleep' ? 'Zzz...' : bubbleText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Joyful Heart & Spark Burst */}
      <AnimatePresence>
        {heartBurst > 0 && (mood === 'happy' || mood === 'purr' || mood === 'flip') && (
          <motion.div
            key={heartBurst}
            initial={{ opacity: 1, y: 0, scale: 0.6 }}
            animate={{ opacity: 0, y: -38, scale: 1.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className={styles.petDock__burst}
            aria-hidden="true"
          >
            <Heart size={13} />
            <Sparkles size={12} />
            <Heart size={11} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Direct Floating Switcher + Follow Mode Strip */}
      <div
        className={clsx(styles.petDock__switcher, {
          [styles['petDock__switcher--open']]: isHovered,
        })}
        role="group"
        aria-label="Quick switch companion mascot and follow mode"
      >
        <button
          type="button"
          onClick={() => setPet('codex')}
          className={clsx(styles.petDock__swapBtn, {
            [styles['petDock__swapBtn--active']]: pet === 'codex',
          })}
          aria-pressed={pet === 'codex'}
          title="Codex Bot"
        >
          Bot
        </button>
        <button
          type="button"
          onClick={() => setPet('cat')}
          className={clsx(styles.petDock__swapBtn, {
            [styles['petDock__swapBtn--active']]: pet === 'cat',
          })}
          aria-pressed={pet === 'cat'}
          title="Code Cat"
        >
          Cat
        </button>
        <button
          type="button"
          onClick={() => setPet('orbit')}
          className={clsx(styles.petDock__swapBtn, {
            [styles['petDock__swapBtn--active']]: pet === 'orbit',
          })}
          aria-pressed={pet === 'orbit'}
          title="Orbit Spark"
        >
          Orb
        </button>
        <button
          type="button"
          onClick={() => {
            setFollowCursor((prev) => {
              const next = !prev;
              setBubbleText(next ? 'Following your cursor!' : 'Exploring on my own!');
              setShowBubble(true);
              return next;
            });
          }}
          className={clsx(styles.petDock__followBtn, {
            [styles['petDock__followBtn--active']]: followCursor,
          })}
          aria-pressed={followCursor}
          aria-label="Toggle cursor following"
          title={followCursor ? 'Cursor follow ON' : 'Cursor follow OFF'}
        >
          <Navigation size={10} />
        </button>
        <button
          type="button"
          onClick={() => setPet('off')}
          className={styles.petDock__closeBtn}
          aria-label="Hide companion pet"
          title="Hide companion"
        >
          <X size={11} />
        </button>
      </div>

      {/* Interactive Live Companion Sprite */}
      <motion.button
        type="button"
        onPointerDown={handleSpritePointerDown}
        onClick={handlePetClick}
        onDoubleClick={handlePetDoubleClick}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={
          mood === 'flip'
            ? { y: [0, -34, 0], rotate: [0, 360] }
            : mood === 'happy' || mood === 'purr'
            ? { y: [0, -14, 0, -8, 0] }
            : mood === 'drag'
            ? { y: -12, scale: 1.06 }
            : mood === 'scroll'
            ? { y: -5 }
            : { y: 0, rotate: 0 }
        }
        transition={
          mood === 'flip'
            ? { duration: 0.72, ease: [0.16, 1, 0.3, 1] }
            : { duration: 0.45 }
        }
        className={clsx(styles.petDock__spriteBtn, {
          [styles['petDock__spriteBtn--left']]: facing === 'left',
          [styles['petDock__spriteBtn--walk']]: mood === 'walk',
          [styles['petDock__spriteBtn--drag']]: mood === 'drag',
          [styles['petDock__spriteBtn--sleep']]: mood === 'sleep',
        })}
        aria-label={`Interact with ${activePet} developer companion`}
        data-cursor="pill"
        data-cursor-label={mood === 'drag' ? 'HOLDING' : 'PET ME'}
      >
        <div ref={bodyTiltRef} className={styles.petDock__tiltWrap}>
          {activePet === 'codex' ? (
            <CodexBotSprite mood={mood} eyeRef={eyeRef} />
          ) : activePet === 'cat' ? (
            <CodeCatSprite mood={mood} eyeRef={eyeRef} />
          ) : (
            <OrbitSparkSprite mood={mood} eyeRef={eyeRef} />
          )}
        </div>
      </motion.button>
    </aside>
  );
}
