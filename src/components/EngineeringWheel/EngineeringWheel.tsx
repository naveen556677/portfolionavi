'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import styles from './EngineeringWheel.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface WheelNode {
  index: string;
  title: string;
  sub: string;
}

const WHEEL_NODES: WheelNode[] = [
  { index: '01', title: 'React.js', sub: 'Modular UI Systems' },
  { index: '02', title: 'React Native', sub: 'iOS & Android Builds' },
  { index: '03', title: 'Next.js SSR', sub: 'SEO & Speed First' },
  { index: '04', title: 'Redux-Saga', sub: 'Async State Flows' },
  { index: '05', title: 'Google Maps', sub: 'Live Route Tracking' },
  { index: '06', title: 'WebSocket', sub: 'Real-Time Chat' },
  { index: '07', title: 'Payments', sub: 'Razorpay & Zoho' },
  { index: '08', title: 'Firebase FCM', sub: '6-Stage Push Alerts' },
];

export function EngineeringWheel() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rotorRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const rotor = rotorRef.current;
      if (!wrap || !rotor) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const counters = rotor.querySelectorAll('[data-wheel-counter]');

        gsap.fromTo(
          rotor,
          { rotation: -36 },
          {
            rotation: 42,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 90%',
              end: 'bottom 15%',
              scrub: 0.75,
            },
          }
        );

        gsap.fromTo(
          counters,
          { rotation: 36 },
          {
            rotation: -42,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 90%',
              end: 'bottom 15%',
              scrub: 0.75,
            },
          }
        );
      });
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className={styles.wheel}>
      <div className={styles.wheel__header}>
        <span className={styles.wheel__kicker}>[ SCROLL-ROTATING STACK DIAL — 01 TO 08 ]</span>
        <span className={styles.wheel__coords}>11°13&apos;08&quot;N ↔ 78°10&apos;04&quot;E</span>
      </div>

      {/* Desktop Circular Scroll-Rotating Wheel */}
      <div className={styles.wheel__stage} data-cursor="pill" data-cursor-label="STACK DIAL">
        <div className={styles.wheel__ringOuter} aria-hidden="true" />
        <div className={styles.wheel__ringInner} aria-hidden="true" />

        <div className={styles.wheel__center}>
          <span className={styles.wheel__centerYear}>SINCE 2024</span>
          <h4 className={styles.wheel__centerTitle}>
            Engineered <em>End-to-End</em>
          </h4>
          <p className={styles.wheel__centerSub}>Scroll to rotate production pillars</p>
        </div>

        <div ref={rotorRef} className={styles.wheel__rotor}>
          {WHEEL_NODES.map((node, i) => (
            <div key={node.index} className={clsx(styles.wheel__spoke, styles[`wheel__spoke--${i}`])}>
              <div className={styles.wheel__spokeEnd}>
                <div data-wheel-counter className={styles.wheel__counter}>
                  <div className={clsx(styles.wheel__card, styles[`wheel__card--${i}`])}>
                    <span className={styles.wheel__cardIdx}>{node.index}</span>
                    <strong className={styles.wheel__cardTitle}>{node.title}</strong>
                    <span className={styles.wheel__cardSub}>{node.sub}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Compact Stacked Dial Grid (<768px) */}
      <div className={styles.wheel__mobileGrid}>
        {WHEEL_NODES.map((node) => (
          <div key={node.index} className={styles.wheel__mobileCard}>
            <span className={styles.wheel__cardIdx}>{node.index}</span>
            <strong className={styles.wheel__cardTitle}>{node.title}</strong>
            <span className={styles.wheel__cardSub}>{node.sub}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
