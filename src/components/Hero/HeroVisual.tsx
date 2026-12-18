'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { HeroOrbitArtwork } from '../Artwork/HeroOrbitArtwork';
import styles from './HeroVisual.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroVisual() {
  // Separate GSAP scroll parallax ref from Framer Motion entrance div so transforms never conflict
  const scrollWrapRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spinLayerRef = useRef<HTMLDivElement | null>(null);
  const badgesLayerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const scrollWrap = scrollWrapRef.current;
      const card = cardRef.current;
      const spinLayer = spinLayerRef.current;
      const badgesLayer = badgesLayerRef.current;
      if (!scrollWrap || !card || !spinLayer || !badgesLayer) return;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Light scrubbed parallax on Hero visual
        gsap.fromTo(
          scrollWrap,
          { y: 0, scale: 1 },
          {
            y: -52,
            scale: 0.96,
            ease: 'none',
            scrollTrigger: {
              trigger: scrollWrap,
              start: 'top 20%',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );

        // Scroll-driven 540-degree dynamic orbital boost
        gsap.fromTo(
          spinLayer,
          { rotation: 0 },
          {
            rotation: 540,
            ease: 'none',
            scrollTrigger: {
              trigger: scrollWrap,
              start: 'top 90%',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );

        // Interactive 3D depth tracking on desktop hover
        if (window.matchMedia('(hover: hover)').matches) {
          const cardX = gsap.quickTo(card, 'x', { duration: 0.45, ease: 'power3.out' });
          const cardY = gsap.quickTo(card, 'y', { duration: 0.45, ease: 'power3.out' });
          const rotX = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power3.out' });
          const rotY = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power3.out' });
          const badgesX = gsap.quickTo(badgesLayer, 'x', { duration: 0.4, ease: 'power3.out' });
          const badgesY = gsap.quickTo(badgesLayer, 'y', { duration: 0.4, ease: 'power3.out' });

          const handleMouseMove = (e: MouseEvent) => {
            const rect = scrollWrap.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;

            cardX(nx * 14);
            cardY(ny * 14);
            rotY(nx * 13);
            rotX(-ny * 13);
            badgesX(-nx * 24);
            badgesY(-ny * 24);
          };

          const handleMouseLeave = () => {
            cardX(0);
            cardY(0);
            rotX(0);
            rotY(0);
            badgesX(0);
            badgesY(0);
          };

          scrollWrap.addEventListener('mousemove', handleMouseMove);
          scrollWrap.addEventListener('mouseleave', handleMouseLeave);

          return () => {
            scrollWrap.removeEventListener('mousemove', handleMouseMove);
            scrollWrap.removeEventListener('mouseleave', handleMouseLeave);
          };
        }
      });
    },
    { scope: scrollWrapRef }
  );

  return (
    <div ref={scrollWrapRef} className={styles.visual}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          ref={cardRef}
          className={styles.visual__card}
          data-cursor="pill"
          data-cursor-label="3D ORBIT"
        >
          {/* Architectural Header Bar */}
          <div className={styles.visual__header}>
            <span className={styles.visual__tag}>[ NK // STACK ORBIT ]</span>
            <span className={styles.visual__livePill}>
              <span className={styles.visual__liveDot} />
              <span>SCROLL TO ROTATE</span>
            </span>
          </div>

          {/* Centerpiece Scroll-Spinning Generated Tech Orbit Artwork */}
          <div className={styles.visual__stage}>
            <div className={styles.visual__orbitRingOuter} aria-hidden="true" />
            <div ref={spinLayerRef} className={styles.visual__imageSpinWrap}>
              <Image
                src="/images/tech-orbit.jpg"
                alt="Visual orbit backdrop representing Next.js, React Native, Google Maps and Firebase"
                fill
                sizes="(max-width: 767px) 224px, 252px"
                priority
                className={styles.visual__orbitBackdrop}
              />
              <HeroOrbitArtwork />
            </div>

            {/* Floating Parallax Tech Nodes */}
            <div ref={badgesLayerRef} className={styles.visual__floatingLayer}>
              <div className={styles.visual__floatBadgeTop}>
                <span className={styles.visual__floatDot} />
                <span>REACT.JS &amp; NEXT.JS</span>
              </div>
              <div className={styles.visual__floatBadgeBottom}>
                <span className={styles.visual__floatDot} />
                <span>REACT NATIVE + REDUX-SAGA</span>
              </div>
            </div>
          </div>

          {/* Bottom Telemetry Footer */}
          <div className={styles.visual__footer}>
            <div>
              <span className={styles.visual__metaLabel}>SPECIALIZATION</span>
              <strong className={styles.visual__metaValue}>Real-Time Web &amp; Mobile</strong>
            </div>
            <div className={styles.visual__metaRight}>
              <span className={styles.visual__metaLabel}>LOCATION</span>
              <strong className={styles.visual__metaValue}>Namakkal, IN</strong>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
