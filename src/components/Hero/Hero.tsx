'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowDown, Github, Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { resumeData } from '@/data/resume';
import { DownloadCVButton } from '../DownloadCVButton/DownloadCVButton';
import { Magnetic } from '../Magnetic/Magnetic';
import { CountUp } from '../CountUp/CountUp';
import { HeroCanvasBg } from '../Artwork/HeroCanvasBg';
import { HeroVisual } from './HeroVisual';
import styles from './Hero.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HERO_HEADLINE_WORDS: { text: string; highlight?: boolean }[] = [
  { text: 'Engineering', highlight: true },
  { text: 'fast,' },
  { text: 'fluid' },
  { text: 'web' },
  { text: '&' },
  { text: 'mobile' },
  { text: 'apps.' },
];

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const headlineParallaxRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const hero = heroRef.current;
      const headline = headlineParallaxRef.current;
      if (!hero || !headline) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          headline,
          { y: 0, opacity: 1 },
          {
            y: -36,
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: hero,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );

        // Subtle momentum lean on headline block with scroll velocity (desktop/tablet only)
        const clampSkew = gsap.utils.clamp(-1.4, 1.4);
        const resetSkew = gsap.quickTo(headline, 'skewY', { duration: 0.45, ease: 'power3.out' });
        ScrollTrigger.create({
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          onUpdate: (self) => {
            gsap.set(headline, {
              transformOrigin: 'left center',
              skewY: clampSkew(self.getVelocity() / 900),
            });
            resetSkew(0);
          },
        });
      });
    },
    { scope: heroRef }
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const titleContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.042,
        delayChildren: 0.14,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: '115%', rotateX: 30 },
    visible: {
      opacity: 1,
      y: '0%',
      rotateX: 0,
      transition: { duration: 0.62, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section ref={heroRef} id="home" className={styles.hero}>
      <HeroCanvasBg />
      <div className={`container ${styles.hero__container}`}>
        <motion.div
          className={styles.hero__content}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Editorial Metadata Top Strip */}
          <motion.div variants={itemVariants} className={styles.hero__topMeta}>
            <div className={styles.hero__badge}>
              <span className={styles.hero__badgeDot} />
              <span className={styles.hero__badgeText}>
                Available for Engineering Roles &amp; Builds
              </span>
            </div>

            <div className={styles.hero__metaLocation}>
              <span>{resumeData.contact.location}</span>
              <span className={styles.hero__metaSep}>/</span>
              <span>{resumeData.roleBadge}</span>
            </div>
          </motion.div>

          {/* Primary Above-the-Fold Grid: Identity + H1 + 1-Line Summary + Main CTA beside Visual Orbit */}
          <div className={styles.hero__mainGrid}>
            <div ref={headlineParallaxRef} className={styles.hero__headlineBlock}>
              <motion.p variants={itemVariants} className={styles.hero__kicker}>
                <span className={styles.hero__kickerName}>{resumeData.name}</span>
                <span className={styles.hero__metaSep}>—</span>
                <span className={styles.hero__kickerRole}>{resumeData.title}</span>
              </motion.p>

              <motion.h1
                className={styles.hero__title}
                variants={titleContainerVariants}
                initial="hidden"
                animate="visible"
              >
                {HERO_HEADLINE_WORDS.map((word, index) => (
                  <span key={`${word.text}-${index}`} className={styles.hero__wordMask}>
                    <motion.span
                      variants={wordVariants}
                      className={word.highlight ? styles.hero__highlight : styles.hero__word}
                    >
                      {word.text}
                    </motion.span>
                  </span>
                ))}
              </motion.h1>

              <motion.p variants={itemVariants} className={styles.hero__subtitle}>
                <strong>1.5+ years</strong> building real-time{' '}
                <strong>React.js, React Native &amp; Next.js</strong> products with Google Maps,
                Razorpay &amp; Firebase.
              </motion.p>

              {/* Primary Pill CTAs immediately visible above the fold */}
              <motion.div variants={itemVariants} className={styles.hero__actions}>
                <Magnetic strength={0.26} cursorLabel="CONNECT">
                  <motion.div
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <Link href="#contact" className={styles.hero__primaryBtn}>
                      <span>Let&apos;s Work Together</span>
                      <ArrowRight size={16} className={styles.hero__arrowIcon} />
                    </Link>
                  </motion.div>
                </Magnetic>

                <DownloadCVButton variant="primary" label="Download CV" />

                <Magnetic strength={0.22} cursorLabel="PROJECTS">
                  <motion.div
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    <Link href="#projects" className={styles.hero__secondaryBtn}>
                      <span>Selected Works</span>
                      <ArrowUpRight size={16} />
                    </Link>
                  </motion.div>
                </Magnetic>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className={styles.hero__rightCol}>
              <HeroVisual />
            </motion.div>
          </div>

          {/* Editorial Lower Strip: Direct Socials + Key Metrics */}
          <motion.div variants={itemVariants} className={styles.hero__bottomSplit}>
            <div className={styles.hero__leftCol}>
              <div className={styles.hero__socials}>
                <motion.a
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={resumeData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.hero__socialLink}
                  aria-label="GitHub Profile"
                >
                  <Github size={15} />
                  <span>GitHub</span>
                  <ArrowUpRight size={13} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={resumeData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.hero__socialLink}
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={13} />
                </motion.a>

                <motion.a
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={`mailto:${resumeData.contact.email}`}
                  className={styles.hero__socialLink}
                  aria-label="Send Email"
                >
                  <Mail size={15} />
                  <span>Email</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={`tel:${resumeData.contact.phone.replace(/\s+/g, '')}`}
                  className={styles.hero__socialLink}
                  aria-label="Call Mobile"
                >
                  <Phone size={15} />
                  <span>Call</span>
                </motion.a>
              </div>
            </div>

            {/* Architectural Hairline Stats Grid */}
            <div className={styles.hero__stats}>
              <motion.div
                whileHover={{ y: -2 }}
                className={styles.hero__statCard}
              >
                <span className={styles.hero__statIndex}>01</span>
                <span className={styles.hero__statNumber}>
                  <CountUp value={1.5} decimals={1} suffix="+ YRS" />
                </span>
                <span className={styles.hero__statLabel}>Production Experience</span>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                className={styles.hero__statCard}
              >
                <span className={styles.hero__statIndex}>02</span>
                <span className={styles.hero__statNumber}>
                  <CountUp value={2} suffix=" SUITES" />
                </span>
                <span className={styles.hero__statLabel}>Web &amp; Mobile Platforms</span>
              </motion.div>

              <motion.div
                whileHover={{ y: -2 }}
                className={styles.hero__statCard}
              >
                <span className={styles.hero__statIndex}>03</span>
                <span className={styles.hero__statNumber}>
                  <CountUp value={6} suffix="-STAGE" />
                </span>
                <span className={styles.hero__statLabel}>Maps, Pay &amp; FCM APIs</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Animated Scroll Explore Prompt */}
          <motion.div variants={itemVariants} className={styles.hero__scrollCueWrap}>
            <Link href="#projects" className={styles.hero__scrollCue} data-cursor="pill" data-cursor-label="PROJECTS">
              <span className={styles.hero__scrollCueText}>SCROLL TO EXPLORE</span>
              <motion.span
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className={styles.hero__scrollCueIcon}
              >
                <ArrowDown size={14} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
