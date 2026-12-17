'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import styles from './SectionHeading.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SectionHeadingProps {
  badge?: string;
  title: string;
  accentWord?: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  accentWord,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const badgeRef = useRef<HTMLSpanElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const badgeEl = badgeRef.current;
      const containerEl = headingRef.current;
      if (!badgeEl || !containerEl) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          badgeEl,
          { x: -12 },
          {
            x: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: containerEl,
              start: 'top 90%',
              end: 'bottom 20%',
              scrub: 0.8,
            },
          }
        );

        const words = containerEl.querySelectorAll('[data-heading-word]');
        if (words.length) {
          gsap.fromTo(
            words,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.68,
              stagger: 0.045,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: containerEl,
                start: 'top 86%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        const accentBars = containerEl.querySelectorAll('[data-heading-underline]');
        if (accentBars.length) {
          gsap.fromTo(
            accentBars,
            { scaleX: 0, transformOrigin: 'left center' },
            {
              scaleX: 1,
              duration: 0.75,
              delay: 0.25,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: containerEl,
                start: 'top 86%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    },
    { scope: headingRef }
  );

  const renderTitle = () => {
    const tokens = title.split(/\s+/);
    const normalizedAccent = accentWord?.toLowerCase();

    return tokens.map((word, index) => {
      const cleanWord = word.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
      const isAccent = Boolean(normalizedAccent && cleanWord === normalizedAccent);

      return (
        <span key={`${word}-${index}`} className={styles.heading__wordMask}>
          <span
            data-heading-word
            className={clsx(styles.heading__wordInner, {
              [styles['heading__accentWord']]: isAccent,
            })}
          >
            {word}
            {isAccent && (
              <span
                data-heading-underline
                className={styles.heading__accentUnderline}
                aria-hidden="true"
              />
            )}
          </span>
        </span>
      );
    });
  };

  return (
    <motion.div
      ref={headingRef}
      className={clsx(
        styles.heading,
        {
          [styles['heading--center']]: align === 'center',
          [styles['heading--left']]: align === 'left',
        },
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={styles.heading__topRow}>
        {badge && (
          <span ref={badgeRef} className={styles.heading__badge}>
            [ {badge} ]
          </span>
        )}
      </div>

      <div className={styles.heading__split}>
        <h2 className={styles.heading__title}>{renderTitle()}</h2>
        {description && <p className={styles.heading__description}>{description}</p>}
      </div>
    </motion.div>
  );
}
