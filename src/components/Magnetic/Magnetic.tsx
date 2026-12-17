'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import styles from './Magnetic.module.scss';

gsap.registerPlugin(useGSAP);

interface MagneticProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  cursorLabel?: string;
}

export function Magnetic({
  children,
  strength = 0.28,
  className,
  cursorLabel,
}: MagneticProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const el = wrapRef.current;
      if (!el) return;

      const mm = gsap.matchMedia();
      mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

        const handleMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          xTo(relX * strength);
          yTo(relY * strength);
        };

        const handleLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.45)',
          });
        };

        el.addEventListener('mousemove', handleMove);
        el.addEventListener('mouseleave', handleLeave);

        return () => {
          el.removeEventListener('mousemove', handleMove);
          el.removeEventListener('mouseleave', handleLeave);
        };
      });
    },
    { scope: wrapRef, dependencies: [strength] }
  );

  return (
    <div
      ref={wrapRef}
      className={clsx(styles.magnetic, className)}
      data-cursor={cursorLabel ? 'pill' : undefined}
      data-cursor-label={cursorLabel}
    >
      {children}
    </div>
  );
}
