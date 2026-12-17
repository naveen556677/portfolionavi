'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { resumeData } from '@/data/resume';
import { DownloadCVButton } from '../DownloadCVButton/DownloadCVButton';
import { Magnetic } from '../Magnetic/Magnetic';
import { NKLogo } from '../NKLogo/NKLogo';
import styles from './Footer.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const bannerNameRef = useRef<HTMLHeadingElement | null>(null);

  useGSAP(
    () => {
      const footer = footerRef.current;
      const inner = innerRef.current;
      const bannerName = bannerNameRef.current;
      if (!footer || !inner) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          inner,
          { yPercent: -18 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 0.7,
            },
          }
        );

        if (bannerName) {
          const chars = bannerName.querySelectorAll('[data-footer-char]');
          if (chars.length) {
            gsap.fromTo(
              chars,
              { yPercent: 115, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.72,
                stagger: 0.028,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: footer,
                  start: 'top 88%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          } else {
            gsap.fromTo(
              bannerName,
              { yPercent: 100 },
              {
                yPercent: 0,
                duration: 0.85,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: footer,
                  start: 'top 88%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          }
        }
      });
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Capabilities', href: '#strengths' },
    { name: 'About', href: '#about' },
    { name: 'Works', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div ref={innerRef} className={`container ${styles.footer__inner}`}>
        <div className={styles.footer__banner}>
          <div className={styles.footer__bannerTop}>
            <span className={styles.footer__bannerKicker}>[ AVAILABLE FOR OPPORTUNITIES ]</span>
            <DownloadCVButton variant="contrast" label="Download CV (PDF)" />
          </div>
          <div className={styles.footer__bannerMask}>
            <h2
              ref={bannerNameRef}
              className={styles.footer__bannerName}
              aria-label={resumeData.name}
            >
              {Array.from(resumeData.name).map((char, index) => (
                <span
                  key={`${char}-${index}`}
                  data-footer-char
                  className={
                    char === ' ' ? styles.footer__charSpace : styles.footer__char
                  }
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h2>
          </div>
        </div>

        <div className={styles.footer__top}>
          {/* Brand Info */}
          <div className={styles.footer__brand}>
            <Link href="#home" className={styles.footer__logo}>
              <NKLogo size="md" variant="contrast" />
              <span className={styles.footer__logoText}>NAVEENKUMAR</span>
              <span className={styles.footer__logoBadge}>DEV</span>
            </Link>
            <p className={styles.footer__tagline}>
              Software Developer building scalable web applications and cross-platform mobile
              experiences with React.js, React Native, and Next.js.
            </p>
            <a href={`mailto:${resumeData.contact.email}`} className={styles.footer__email}>
              {resumeData.contact.email}
            </a>
          </div>

          {/* Navigation Links */}
          <div className={styles.footer__linksCol}>
            <h4 className={styles.footer__colTitle}>[ NAVIGATION ]</h4>
            <ul className={styles.footer__navLinks}>
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className={styles.footer__navLink}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Connect */}
          <div className={styles.footer__socialCol}>
            <h4 className={styles.footer__colTitle}>[ CONNECT ]</h4>
            <div className={styles.footer__socialIcons}>
              <a
                href={resumeData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footer__socialIcon}
                aria-label="GitHub Profile"
              >
                <Github size={17} />
              </a>

              <a
                href={resumeData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footer__socialIcon}
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={17} />
              </a>

              <a
                href={`mailto:${resumeData.contact.email}`}
                className={styles.footer__socialIcon}
                aria-label="Send Email"
              >
                <Mail size={17} />
              </a>

              <a
                href={`tel:${resumeData.contact.phone.replace(/\s+/g, '')}`}
                className={styles.footer__socialIcon}
                aria-label="Call Mobile"
              >
                <Phone size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            &copy; {new Date().getFullYear()} {resumeData.name}. Software Developer.
          </p>

          <Magnetic strength={0.24} cursorLabel="TOP">
            <button
              type="button"
              onClick={scrollToTop}
              className={styles.footer__backToTop}
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={15} />
            </button>
          </Magnetic>
        </div>

        {/* Scout Motors Inspired Kinetic Contrast Action Ribbon */}
        <div className={styles.footer__reserveBand}>
          <div className={styles.footer__reserveMarquee} aria-hidden="true">
            <div className={styles.footer__reserveTrack}>
              <span>START A BUILD • HIRE NAVEENKUMAR • REACT NATIVE &amp; NEXT.JS •&nbsp;</span>
              <span>START A BUILD • HIRE NAVEENKUMAR • REACT NATIVE &amp; NEXT.JS •&nbsp;</span>
            </div>
          </div>

          <Magnetic strength={0.22} cursorLabel="LET'S BUILD">
            <Link href="#contact" className={styles.footer__reserveBtn}>
              <span>Start a Project</span>
              <ArrowUpRight size={15} />
            </Link>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
