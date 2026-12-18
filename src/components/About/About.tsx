'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Award, GraduationCap, MapPin, CheckCircle2, Code2, Layers, Wrench, Globe } from 'lucide-react';
import clsx from 'clsx';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { DownloadCVButton } from '../DownloadCVButton/DownloadCVButton';
import { NKLogo } from '../NKLogo/NKLogo';
import { HeroOrbitArtwork } from '../Artwork/HeroOrbitArtwork';
import { SystemTopologyArtwork } from '../Artwork/SystemTopologyArtwork';
import { EditorialStudioCanvas } from '../Artwork/ProceduralScenes';
import { EngineeringWheel } from '../EngineeringWheel/EngineeringWheel';
import { resumeData } from '@/data/resume';
import styles from './About.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type SkillCategory = 'all' | 'frontend' | 'apisCloud' | 'backend' | 'tools';

export function About() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const visualWrapRef = useRef<HTMLDivElement | null>(null);
  const visualViewportRef = useRef<HTMLDivElement | null>(null);
  const visualImgRef = useRef<HTMLDivElement | null>(null);
  const miniSpinRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const grid = gridRef.current;
      const wrap = visualWrapRef.current;
      const viewport = visualViewportRef.current;
      const imgBox = visualImgRef.current;
      const miniSpin = miniSpinRef.current;
      if (!grid || !wrap || !viewport || !imgBox) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const bioCard = grid.querySelector('[data-about-bio]');
        const skillsCard = grid.querySelector('[data-about-skills]');

        if (bioCard && skillsCard) {
          const isDesktop = window.innerWidth >= 1024;
          gsap.fromTo(
            bioCard,
            isDesktop ? { x: -24, y: 28, opacity: 0 } : { y: 24, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          gsap.fromTo(
            skillsCard,
            isDesktop ? { x: 24, y: 28, opacity: 0 } : { y: 24, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.72,
              delay: isDesktop ? 0.12 : 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        const listItems = grid.querySelectorAll('[data-about-item]');
        if (listItems.length) {
          gsap.fromTo(
            listItems,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 76%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        gsap.fromTo(
          viewport,
          { clipPath: 'inset(12% 4% 12% 4% round 14px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 88%',
              end: 'top 28%',
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          imgBox,
          { y: -14 },
          {
            y: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: wrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );

        if (miniSpin) {
          gsap.fromTo(
            miniSpin,
            { rotation: 0 },
            {
              rotation: 540,
              ease: 'none',
              scrollTrigger: {
                trigger: grid,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  const categories = [
    { key: 'all' as SkillCategory, label: 'All Skills', icon: <Layers size={14} /> },
    { key: 'frontend' as SkillCategory, label: 'Frontend & Mobile', icon: <Code2 size={14} /> },
    { key: 'apisCloud' as SkillCategory, label: 'APIs & Services', icon: <Globe size={14} /> },
    { key: 'backend' as SkillCategory, label: 'Backend & DB', icon: <Layers size={14} /> },
    { key: 'tools' as SkillCategory, label: 'Dev Tools', icon: <Wrench size={14} /> },
  ];

  const getFilteredSkills = () => {
    switch (activeCategory) {
      case 'frontend':
        return resumeData.skills.frontend;
      case 'apisCloud':
        return resumeData.skills.apisCloud;
      case 'backend':
        return resumeData.skills.backend;
      case 'tools':
        return resumeData.skills.tools;
      case 'all':
      default:
        return [
          ...resumeData.skills.frontend,
          ...resumeData.skills.apisCloud,
          ...resumeData.skills.backend,
          ...resumeData.skills.tools,
        ];
    }
  };

  return (
    <section ref={sectionRef} id="about" className={styles.about}>
      <div className="container">
        <SectionHeading
          badge="03 — About & Tech Matrix"
          title="Built With Craft From Interface to API"
          accentWord="Craft"
          description="A dedicated software developer focused on frontend precision, resilient state architecture, and reliable real-time production systems."
        />

        <div ref={gridRef} className={styles.about__grid}>
          {/* Left Column: Story & Professional Summary */}
          <div data-about-bio className={styles.about__bioCard}>
            <div className={styles.about__bioHeader}>
              <NKLogo size="lg" />
              <div className={styles.about__bioIdentity}>
                <h3 className={styles.about__bioName}>{resumeData.name}</h3>
                <p className={styles.about__bioRole}>{resumeData.title}</p>
                <div className={styles.about__location}>
                  <MapPin size={13} />
                  <span>{resumeData.contact.location}</span>
                </div>
              </div>
              <div className={styles.about__bioCvWrap}>
                <DownloadCVButton variant="compact" label="Resume PDF" />
              </div>
            </div>

            <p className={styles.about__summary}>{resumeData.summary}</p>

            <div className={styles.about__keyPoints}>
              <div data-about-item className={styles.about__point}>
                <CheckCircle2 size={17} className={styles.about__pointIcon} />
                <span>
                  <strong>1.5+ Years</strong> building commercial-grade React.js, React Native &amp; Next.js applications
                </span>
              </div>
              <div data-about-item className={styles.about__point}>
                <CheckCircle2 size={17} className={styles.about__pointIcon} />
                <span>
                  Production delivery of <strong>live tracking</strong> with Google Maps API and WebSockets
                </span>
              </div>
              <div data-about-item className={styles.about__point}>
                <CheckCircle2 size={17} className={styles.about__pointIcon} />
                <span>
                  Certified <strong>Full Stack Developer</strong> via QSpiders 8-month intensive training
                </span>
              </div>
            </div>

            {/* Quick Education & Cert Highlights */}
            <div className={styles.about__credentials}>
              <div data-about-item className={styles.about__credentialItem}>
                <GraduationCap size={18} className={styles.about__credentialIcon} />
                <div>
                  <h4 className={styles.about__credentialTitle}>B.E. Computer Science</h4>
                  <p className={styles.about__credentialSub}>Paavai College of Engineering • CGPA 7.86</p>
                </div>
              </div>

              <div data-about-item className={styles.about__credentialItem}>
                <Award size={18} className={styles.about__credentialIcon} />
                <div>
                  <h4 className={styles.about__credentialTitle}>Full Stack Certification</h4>
                  <p className={styles.about__credentialSub}>QSpiders Intensive Training (8 Months)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Skills Explorer */}
          <div data-about-skills className={styles.about__skillsCard}>
            <div className={styles.about__skillsHeader}>
              <div>
                <span className={styles.about__skillsIndex}>[ TECHNICAL MATRIX ]</span>
                <h3 className={styles.about__skillsTitle}>Core Stack &amp; Tooling</h3>
                <p className={styles.about__skillsSubtitle}>
                  Technologies and production integrations used across web and mobile builds:
                </p>
              </div>
              <div ref={miniSpinRef} className={styles.about__miniOrbit} aria-hidden="true">
                <HeroOrbitArtwork />
              </div>
            </div>

            {/* Skill Category Tabs with Smooth Shared Indicator */}
            <div className={styles.about__tabs} role="tablist" aria-label="Skill categories">
              {categories.map((cat) => {
                const isActive = activeCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={clsx(styles.about__tab, {
                      [styles['about__tab--active']]: isActive,
                    })}
                    onClick={() => setActiveCategory(cat.key)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aboutSkillActivePill"
                        className={styles.about__tabActiveBg}
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className={styles.about__tabInner}>
                      <span className={styles.about__tabIcon}>{cat.icon}</span>
                      <span>{cat.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Skills Pills */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                className={styles.about__pills}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {getFilteredSkills().map((skill, idx) => (
                  <motion.div
                    key={skill}
                    className={styles.about__pill}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: idx * 0.018 }}
                    whileHover={{ y: -2, scale: 1.03 }}
                  >
                    <span className={styles.about__pillDot} />
                    <span>{skill}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Workflow & Methodologies */}
            <div className={styles.about__workflowBox}>
              <h4 className={styles.about__workflowTitle}>[ WORKFLOW &amp; STANDARDS ]</h4>
              <ul className={styles.about__workflowList}>
                <li data-about-item>Component-Driven Architecture &amp; Reusable UI Systems</li>
                <li data-about-item>Redux &amp; Redux-Saga Asynchronous Side-Effect Orchestration</li>
                <li data-about-item>Branching Strategy &amp; Code Reviews with GitLab and SourceTree</li>
                <li data-about-item>Agile Delivery, API Testing in Postman, and Mobile Performance Profiling</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-Width Scroll-Parallax & Clip-Path Reveal Architecture Visual */}
        <div
          ref={visualWrapRef}
          className={styles.about__visualCard}
          data-cursor="pill"
          data-cursor-label="ARCHITECTURE"
        >
          <div className={styles.about__visualMeta}>
            <span className={styles.about__visualIndex}>[ SYSTEM TOPOLOGY — MOBILE • WEB • REAL-TIME APIS ]</span>
            <span className={styles.about__visualTag}>REACT NATIVE ↔ NEXT.JS ↔ GOOGLE MAPS &amp; FCM</span>
          </div>
          <div ref={visualViewportRef} className={styles.about__visualViewport}>
            <div ref={visualImgRef} className={styles.about__visualGrid}>
              <div className={styles.about__studioPane}>
                <Image
                  src="/images/skills-architecture.jpg"
                  alt="Technical architecture visual combining React Native, Next.js, Google Maps and Firebase workflows"
                  fill
                  sizes="(max-width: 1023px) 100vw, 44vw"
                  className={styles.about__visualPhoto}
                />
                <EditorialStudioCanvas />
              </div>
              <div className={styles.about__topologyPane}>
                <SystemTopologyArtwork />
              </div>
            </div>
          </div>
        </div>

        {/* Scout Motors Inspired Scroll-Rotating Stack Dial */}
        <EngineeringWheel />
      </div>
    </section>
  );
}
