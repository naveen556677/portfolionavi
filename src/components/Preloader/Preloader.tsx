'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import clsx from 'clsx';
import { NKLogo } from '../NKLogo/NKLogo';
import styles from './Preloader.module.scss';

interface PreloaderProps {
  onComplete?: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPhone = window.innerWidth < 768;
    if (prefersReducedMotion) {
      setProgress(100);
      setIsDone(true);
      onComplete?.();
      return;
    }

    const stepDelay = isPhone ? 24 : 52;
    const minStep = isPhone ? 20 : 9;
    const settleDelay = isPhone ? 120 : 340;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            if (onComplete) onComplete();
          }, settleDelay);
          return 100;
        }
        const increment = Math.floor(Math.random() * 14) + minStep;
        return Math.min(prev + increment, 100);
      });
    }, stepDelay);

    return () => clearInterval(timer);
  }, [onComplete]);

  const botActive = progress >= 10;
  const catActive = progress >= 38;
  const orbitActive = progress >= 68;
  const allReady = progress >= 100;

  const statusLine = allReady
    ? 'Trio Ready — Launching Portfolio'
    : orbitActive
    ? 'Orbit Spark: Telemetry Synced'
    : catActive
    ? 'Code Cat: UI & State Loaded'
    : 'Codex Bot: Booting Experience';

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          className={styles.preloader}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0.99 }}
          transition={{ duration: 0.72 }}
        >
          {/* Editorial Dual Split-Curtain Exit */}
          <motion.div
            className={styles.preloader__curtainTop}
            initial={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          />
          <motion.div
            className={styles.preloader__curtainBottom}
            initial={{ y: '0%' }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.68, ease: [0.76, 0, 0.24, 1] }}
            aria-hidden="true"
          />

          <motion.div
            className={styles.preloader__content}
            initial={{ opacity: 0, y: 24, scale: 0.95, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.04, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Architectural Corner Registration Dots */}
            <span className={styles.preloader__cornerTL} aria-hidden="true" />
            <span className={styles.preloader__cornerTR} aria-hidden="true" />

            <div className={styles.preloader__topBar}>
              <div className={styles.preloader__badge}>
                <NKLogo size="xs" variant="contrast" />
                <span className={styles.preloader__monogram}>NK // PORTFOLIO</span>
              </div>
              <span className={styles.preloader__tag}>V2.0 LIVE</span>
            </div>

            {/* All 3 Interactive Companion Pets Parade */}
            <div className={styles.preloader__petStage} aria-hidden="true">
              {/* 1. Codex Bot */}
              <motion.div
                className={clsx(styles.preloader__petCard, {
                  [styles['preloader__petCard--active']]: botActive,
                })}
                initial={{ opacity: 0, y: 18, scale: 0.85 }}
                animate={
                  allReady
                    ? { opacity: 1, y: [0, -10, 0], scale: 1 }
                    : botActive
                    ? { opacity: 1, y: [0, -4, 0], scale: 1 }
                    : { opacity: 0.35, y: 8, scale: 0.9 }
                }
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg viewBox="0 0 64 64" className={styles.preloader__petSvg}>
                  <line x1="32" y1="7" x2="32" y2="15" className={styles.preloader__svgStroke} />
                  <circle cx="32" cy="6" r="3.5" className={styles.preloader__svgAccent} />
                  <rect x="7" y="26" width="5" height="12" rx="2.5" className={styles.preloader__svgAccent} />
                  <rect x="52" y="26" width="5" height="12" rx="2.5" className={styles.preloader__svgAccent} />
                  <rect x="12" y="15" width="40" height="34" rx="10" className={styles.preloader__svgBody} />
                  <rect x="17" y="21" width="30" height="17" rx="5" className={styles.preloader__svgScreen} />
                  <rect x="22" y="26" width="4.5" height="7" rx="2" className={styles.preloader__svgEye} />
                  <rect x="37.5" y="26" width="4.5" height="7" rx="2" className={styles.preloader__svgEye} />
                  <rect x="19" y="50" width="9" height="6" rx="3" className={styles.preloader__svgLimb} />
                  <rect x="36" y="50" width="9" height="6" rx="3" className={styles.preloader__svgLimb} />
                </svg>
                <span className={styles.preloader__petLabel}>Codex Bot</span>
              </motion.div>

              {/* 2. Code Cat */}
              <motion.div
                className={clsx(styles.preloader__petCard, {
                  [styles['preloader__petCard--active']]: catActive,
                })}
                initial={{ opacity: 0, y: 18, scale: 0.85 }}
                animate={
                  allReady
                    ? { opacity: 1, y: [0, -12, 0], scale: 1 }
                    : catActive
                    ? { opacity: 1, y: [0, -5, 0], scale: 1 }
                    : { opacity: 0.35, y: 8, scale: 0.9 }
                }
                transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg viewBox="0 0 64 64" className={styles.preloader__petSvg}>
                  <path d="M15 47 Q 4 42, 8 30 Q 10 24, 15 26" className={styles.preloader__svgTail} />
                  <polygon points="16,22 20,9 29,18" className={styles.preloader__svgBody} />
                  <polygon points="48,22 44,9 35,18" className={styles.preloader__svgBody} />
                  <polygon points="19,19 21,13 26,18" className={styles.preloader__svgAccent} />
                  <polygon points="45,19 43,13 38,18" className={styles.preloader__svgAccent} />
                  <ellipse cx="32" cy="34" rx="18" ry="16" className={styles.preloader__svgBody} />
                  <circle cx="24.5" cy="32" r="3" className={styles.preloader__svgEye} />
                  <circle cx="39.5" cy="32" r="3" className={styles.preloader__svgEye} />
                  <polygon points="30,36 34,36 32,38.5" className={styles.preloader__svgAccent} />
                  <ellipse cx="24" cy="51" rx="5" ry="3.5" className={styles.preloader__svgLimb} />
                  <ellipse cx="40" cy="51" rx="5" ry="3.5" className={styles.preloader__svgLimb} />
                </svg>
                <span className={styles.preloader__petLabel}>Code Cat</span>
              </motion.div>

              {/* 3. Orbit Spark */}
              <motion.div
                className={clsx(styles.preloader__petCard, {
                  [styles['preloader__petCard--active']]: orbitActive,
                })}
                initial={{ opacity: 0, y: 18, scale: 0.85 }}
                animate={
                  allReady
                    ? { opacity: 1, y: [0, -10, 0], scale: 1 }
                    : orbitActive
                    ? { opacity: 1, y: [0, -4, 0], scale: 1 }
                    : { opacity: 0.35, y: 8, scale: 0.9 }
                }
                transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <svg viewBox="0 0 64 64" className={styles.preloader__petSvg}>
                  <g className={styles.preloader__orbitSpin}>
                    <ellipse
                      cx="32"
                      cy="32"
                      rx="25"
                      ry="10"
                      transform="rotate(-24 32 32)"
                      className={styles.preloader__orbitRing}
                    />
                    <circle cx="11" cy="40" r="3" className={styles.preloader__svgAccent} />
                  </g>
                  <circle cx="32" cy="32" r="15" className={styles.preloader__svgBody} />
                  <circle cx="32" cy="32" r="11" className={styles.preloader__svgScreen} />
                  <circle cx="27.5" cy="31.5" r="2.6" className={styles.preloader__svgEye} />
                  <circle cx="36.5" cy="31.5" r="2.6" className={styles.preloader__svgEye} />
                  <circle cx="12" cy="24" r="3.5" className={styles.preloader__svgLimb} />
                  <circle cx="52" cy="24" r="3.5" className={styles.preloader__svgLimb} />
                </svg>
                <span className={styles.preloader__petLabel}>Orbit Spark</span>
              </motion.div>

              {allReady && (
                <motion.div
                  className={styles.preloader__sparkBurst}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <Sparkles size={14} />
                </motion.div>
              )}
            </div>

            <h1 className={styles.preloader__name}>Naveenkumar S</h1>
            <p className={styles.preloader__role}>Software Developer • Web &amp; Mobile</p>

            <div className={styles.preloader__barTrack}>
              <motion.div
                className={styles.preloader__barFill}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.12, ease: 'easeOut' }}
              />
            </div>

            <div className={styles.preloader__status}>
              <span className={styles.preloader__label}>{statusLine}</span>
              <span className={styles.preloader__percent}>{String(progress).padStart(2, '0')}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
