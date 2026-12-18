'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, Linkedin } from 'lucide-react';
import clsx from 'clsx';
import { resumeData } from '@/data/resume';
import { DownloadCVButton } from '../DownloadCVButton/DownloadCVButton';
import { Magnetic } from '../Magnetic/Magnetic';
import { NKLogo } from '../NKLogo/NKLogo';
import { HeaderPet } from './HeaderPet';
import styles from './Navbar.module.scss';

const NAV_LINKS = [
  { name: 'Home', href: '#home', subtitle: 'Overview & Hero' },
  { name: 'Projects', href: '#projects', subtitle: 'Venba & EM Agri' },
  { name: 'Skills', href: '#skills', subtitle: 'Stack & Capabilities' },
  { name: 'About', href: '#about', subtitle: 'Experience & Bio' },
  { name: 'Contact', href: '#contact', subtitle: 'Start a Build' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ['home', 'projects', 'skills', 'about', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 170 && rect.bottom >= 170) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    document.documentElement.classList.toggle('mobile-nav-locked', mobileMenuOpen);
    document.body.classList.toggle('mobile-nav-locked', mobileMenuOpen);

    return () => {
      document.documentElement.classList.remove('mobile-nav-locked');
      document.body.classList.remove('mobile-nav-locked');
    };
  }, [mobileMenuOpen]);

  const drawerListVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.055, delayChildren: 0.1 },
    },
  };

  const drawerItemVariants = {
    hidden: { opacity: 0, x: 28 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.34, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <>
      <motion.header
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={clsx(styles.navbar, {
          [styles['navbar--scrolled']]: isScrolled,
        })}
      >
        <div className={styles.navbar__frame}>
          <HeaderPet isScrolled={isScrolled} />
          <div className={clsx('container', styles.navbar__container)}>
            {/* Brand Wordmark + Custom NK Logo */}
            <Link href="#home" className={styles.navbar__logo} aria-label="Naveenkumar S - Home">
              <NKLogo size="sm" />
              <span className={styles.navbar__logoText}>NAVEENKUMAR</span>
              <span className={styles.navbar__logoBadge}>DEV</span>
            </Link>

            {/* Segmented Pill Nav Tray */}
            <nav className={styles.navbar__nav} aria-label="Main Navigation">
              <ul className={styles.navbar__navTrack} data-nav-track>
                {NAV_LINKS.map((link) => {
                  const id = link.href.substring(1);
                  const isActive = activeSection === id;
                  return (
                    <li key={link.name} className={styles.navbar__item}>
                      <Link
                        href={link.href}
                        aria-current={isActive ? 'location' : undefined}
                        className={clsx(styles.navbar__link, {
                          [styles['navbar__link--active']]: isActive,
                        })}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="navbarActivePill"
                            className={styles.navbar__activePill}
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className={styles.navbar__linkLabel}>{link.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right Actions */}
            <div className={styles.navbar__actions} data-nav-actions>
              <div className={styles.navbar__cvDesktop}>
                <DownloadCVButton variant="compact" label="CV" />
              </div>

              <Magnetic strength={0.2} cursorLabel="CONNECT">
                <motion.div
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  <Link href="#contact" className={styles.navbar__cta}>
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight size={15} className={styles.navbar__ctaIcon} />
                  </Link>
                </motion.div>
              </Magnetic>

              {/* Animated Side-Nav Drawer Toggle Button */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.94 }}
                className={clsx(styles.navbar__hamburger, {
                  [styles['navbar__hamburger--open']]: mobileMenuOpen,
                })}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
                aria-expanded={mobileMenuOpen}
                data-cursor="pill"
                data-cursor-label={mobileMenuOpen ? 'CLOSE' : 'INDEX'}
              >
                <span className={styles.navbar__bars} aria-hidden="true">
                  <span className={styles.navbar__barTop} />
                  <span className={styles.navbar__barBottom} />
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Desktop Right-Edge Floating Section Rail (>=1280px) */}
      <nav className={styles.sideRail} aria-label="Section scroll rail">
        <div className={styles.sideRail__track}>
          {NAV_LINKS.map((link, idx) => {
            const id = link.href.substring(1);
            const isActive = activeSection === id;
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-label={`Jump to ${link.name}`}
                aria-current={isActive ? 'location' : undefined}
                className={clsx(styles.sideRail__item, {
                  [styles['sideRail__item--active']]: isActive,
                })}
              >
                <span className={styles.sideRail__tooltip}>
                  <span className={styles.sideRail__idx}>0{idx + 1}</span>
                  <span>{link.name}</span>
                </span>
                <span className={styles.sideRail__node}>
                  {isActive && (
                    <motion.span
                      layoutId="sideRailActiveDot"
                      className={styles.sideRail__activeRing}
                      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                    />
                  )}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Animated Slide-In Side Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className={styles.navbar__mobileDrawer}
            role="dialog"
            aria-modal="true"
            aria-label="Side navigation drawer"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              className={styles.navbar__mobileBackdrop}
              onClick={() => setMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className={styles.navbar__mobileContent}
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.navbar__mobileHeader}>
                <div className={styles.navbar__mobileHeaderLeft}>
                  <NKLogo size="xs" />
                  <span className={styles.navbar__mobileTitle}>[ SITE INDEX ]</span>
                </div>
                <button
                  type="button"
                  className={styles.navbar__mobileClose}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close side navigation drawer"
                >
                  <X size={18} />
                </button>
              </div>

              <motion.ul
                className={styles.navbar__mobileLinks}
                variants={drawerListVariants}
                initial="hidden"
                animate="visible"
              >
                {NAV_LINKS.map((link, index) => {
                  const id = link.href.substring(1);
                  const isActive = activeSection === id;
                  return (
                    <motion.li
                      key={link.name}
                      className={styles.navbar__mobileItem}
                      variants={drawerItemVariants}
                    >
                      <Link
                        href={link.href}
                        aria-current={isActive ? 'location' : undefined}
                        className={clsx(styles.navbar__mobileLink, {
                          [styles['navbar__mobileLink--active']]: isActive,
                        })}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="sideDrawerActiveBar"
                            className={styles.navbar__drawerActiveBar}
                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                          />
                        )}
                        <span className={styles.navbar__mobileIndex}>0{index + 1}</span>
                        <div className={styles.navbar__drawerLinkText}>
                          <span className={styles.navbar__drawerName}>{link.name}</span>
                          <span className={styles.navbar__drawerSub}>{link.subtitle}</span>
                        </div>
                        <ArrowUpRight size={16} className={styles.navbar__drawerArrow} />
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <div className={styles.navbar__mobileFooter}>
                <DownloadCVButton variant="outline" label="Download Resume (PDF)" />

                <Link
                  href="#contact"
                  className={styles.navbar__mobileCta}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowUpRight size={16} />
                </Link>

                <div className={styles.navbar__drawerSocials}>
                  <a
                    href={resumeData.contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.navbar__drawerSocialLink}
                    aria-label="GitHub"
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={resumeData.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.navbar__drawerSocialLink}
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={15} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
