'use client';

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import styles from './CursorGlow.module.scss';

gsap.registerPlugin(useGSAP);

type CursorMode = 'default' | 'interactive' | 'pill';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const followerRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pillLabel, setPillLabel] = useState<string>('');

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const glowEl = glowRef.current;
      const followerEl = followerRef.current;
      const dotEl = dotRef.current;
      if (!glowEl || !followerEl || !dotEl) return;

      const moveGlowX = gsap.quickTo(glowEl, 'x', { duration: 0.65, ease: 'power3.out' });
      const moveGlowY = gsap.quickTo(glowEl, 'y', { duration: 0.65, ease: 'power3.out' });
      const moveFollowerX = gsap.quickTo(followerEl, 'x', { duration: 0.24, ease: 'power3.out' });
      const moveFollowerY = gsap.quickTo(followerEl, 'y', { duration: 0.24, ease: 'power3.out' });
      const moveDotX = gsap.quickTo(dotEl, 'x', { duration: 0.08, ease: 'power2.out' });
      const moveDotY = gsap.quickTo(dotEl, 'y', { duration: 0.08, ease: 'power2.out' });

      gsap.set([glowEl, followerEl, dotEl], { xPercent: -50, yPercent: -50 });

      let activeMode: CursorMode = 'default';
      let activeLabel = '';
      let lastX = -100;
      let lastY = -100;

      const syncCursorTarget = (el: Element | null) => {
        const pillTarget = el?.closest('[data-cursor="pill"]') as HTMLElement | null;
        if (pillTarget) {
          const nextLabel = pillTarget.getAttribute('data-cursor-label') || 'VIEW';
          if (activeMode !== 'pill' || activeLabel !== nextLabel) {
            activeMode = 'pill';
            activeLabel = nextLabel;
            setMode('pill');
            setPillLabel(nextLabel);
          }
          return;
        }

        const interactiveTarget = el?.closest(
          'a, button, [role="tab"], input, textarea, [data-cursor="interactive"]'
        );
        const nextMode: CursorMode = interactiveTarget ? 'interactive' : 'default';
        if (activeMode !== nextMode) {
          activeMode = nextMode;
          activeLabel = '';
          setMode(nextMode);
          setPillLabel('');
        }
      };

      const handleMouseMove = (e: MouseEvent) => {
        lastX = e.clientX;
        lastY = e.clientY;

        moveGlowX(lastX);
        moveGlowY(lastY);
        moveFollowerX(lastX);
        moveFollowerY(lastY);
        moveDotX(lastX);
        moveDotY(lastY);

        setVisible(true);
        syncCursorTarget(e.target as Element | null);
      };

      const refreshUnderPointer = () => {
        if (lastX < 0 || lastY < 0) return;
        requestAnimationFrame(() => {
          syncCursorTarget(document.elementFromPoint(lastX, lastY));
        });
      };

      const handleReset = () => {
        setVisible(false);
        activeMode = 'default';
        activeLabel = '';
        setMode('default');
        setPillLabel('');
      };

      const handlePointerDown = (e: PointerEvent) => {
        if (e.pointerType === 'touch') {
          handleReset();
        }
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('touchstart', handleReset, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
      window.addEventListener('scroll', refreshUnderPointer, { passive: true });
      window.addEventListener('click', refreshUnderPointer, { passive: true });
      window.addEventListener('keydown', refreshUnderPointer, { passive: true });
      window.addEventListener('blur', handleReset);
      document.addEventListener('mouseleave', handleReset);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('touchstart', handleReset);
        window.removeEventListener('pointerdown', handlePointerDown);
        window.removeEventListener('scroll', refreshUnderPointer);
        window.removeEventListener('click', refreshUnderPointer);
        window.removeEventListener('keydown', refreshUnderPointer);
        window.removeEventListener('blur', handleReset);
        document.removeEventListener('mouseleave', handleReset);
      };
    });
  }, []);

  return (
    <div
      className={clsx(styles.cursorLayer, {
        [styles['cursorLayer--visible']]: visible,
      })}
      aria-hidden="true"
    >
      <div ref={glowRef} className={styles.cursorGlow} />
      <div
        ref={followerRef}
        className={clsx(styles.cursorFollower, {
          [styles['cursorFollower--interactive']]: mode === 'interactive',
          [styles['cursorFollower--pill']]: mode === 'pill',
        })}
      >
        {mode === 'pill' && pillLabel && (
          <span className={styles.cursorFollower__label}>{pillLabel}</span>
        )}
      </div>
      <div
        ref={dotRef}
        className={clsx(styles.cursorDot, {
          [styles['cursorDot--hidden']]: mode === 'pill',
        })}
      />
    </div>
  );
}
