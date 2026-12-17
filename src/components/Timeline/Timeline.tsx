'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Briefcase, Calendar, MapPin, CheckCircle, GraduationCap, Award } from 'lucide-react';
import clsx from 'clsx';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { resumeData } from '@/data/resume';
import styles from './Timeline.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Timeline() {
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience');
  const sectionRef = useRef<HTMLElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const beadRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const line = lineRef.current;
      const bead = beadRef.current;
      if (!wrapper || !line) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 80%',
              end: 'bottom 55%',
              scrub: 0.7,
            },
          }
        );

        if (bead) {
          gsap.fromTo(
            bead,
            { top: '0%', opacity: 0.4, scale: 0.8 },
            {
              top: '96%',
              opacity: 1,
              scale: 1.15,
              ease: 'none',
              scrollTrigger: {
                trigger: wrapper,
                start: 'top 80%',
                end: 'bottom 55%',
                scrub: 0.7,
              },
            }
          );
        }

        const items = wrapper.querySelectorAll('[data-timeline-item]');
        gsap.fromTo(
          items,
          { x: -24, y: 36, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.68,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: wrapper,
              start: 'top 84%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        const bullets = wrapper.querySelectorAll('[data-timeline-bullet]');
        if (bullets.length) {
          gsap.fromTo(
            bullets,
            { x: -14, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: wrapper,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [activeTab], revertOnUpdate: true }
  );

  return (
    <section ref={sectionRef} id="experience" className={styles.timeline}>
      <div className="container">
        <SectionHeading
          badge="04 — Experience & Education"
          title="Track Record & Academic Foundation"
          accentWord="Foundation"
          description="Proven production software engineering experience alongside computer science fundamentals and full-stack training."
        />

        {/* View Toggle with Smooth Shared Indicator */}
        <div className={styles.timeline__toggleWrap}>
          <div className={styles.timeline__toggle} role="tablist" aria-label="Experience and education filter">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'experience'}
              className={clsx(styles.timeline__toggleBtn, {
                [styles['timeline__toggleBtn--active']]: activeTab === 'experience',
              })}
              onClick={() => setActiveTab('experience')}
            >
              {activeTab === 'experience' && (
                <motion.span
                  layoutId="timelineTabActiveBg"
                  className={styles.timeline__toggleActiveBg}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                />
              )}
              <span className={styles.timeline__toggleInner}>
                <Briefcase size={15} />
                <span>Work Experience</span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'education'}
              className={clsx(styles.timeline__toggleBtn, {
                [styles['timeline__toggleBtn--active']]: activeTab === 'education',
              })}
              onClick={() => setActiveTab('education')}
            >
              {activeTab === 'education' && (
                <motion.span
                  layoutId="timelineTabActiveBg"
                  className={styles.timeline__toggleActiveBg}
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                />
              )}
              <span className={styles.timeline__toggleInner}>
                <GraduationCap size={15} />
                <span>Education &amp; Training</span>
              </span>
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        <div ref={wrapperRef} className={styles.timeline__wrapper}>
          <div ref={lineRef} className={styles.timeline__verticalLine} />
          <div ref={beadRef} className={styles.timeline__scrollBead} aria-hidden="true" />

          <AnimatePresence mode="wait">
            {activeTab === 'experience' ? (
              <motion.div
                key="experience"
                className={styles.timeline__items}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {resumeData.experience.map((exp) => (
                  <div key={exp.id} data-timeline-item className={styles.timeline__item}>
                    <div className={styles.timeline__marker}>
                      <span className={styles.timeline__markerRing} aria-hidden="true" />
                      <span className={styles.timeline__markerDot} />
                    </div>

                    <div className={styles.timeline__card}>
                      <div className={styles.timeline__header}>
                        <div className={styles.timeline__headerLeft}>
                          <h3 className={styles.timeline__role}>{exp.role}</h3>
                          <h4 className={styles.timeline__company}>{exp.company}</h4>
                        </div>

                        <div className={styles.timeline__meta}>
                          <span className={styles.timeline__badgePeriod}>
                            <Calendar size={12} />
                            <span>{exp.period}</span>
                          </span>
                          {exp.location && (
                            <span className={styles.timeline__badgeLocation}>
                              <MapPin size={12} />
                              <span>{exp.location}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <ul className={styles.timeline__bullets}>
                        {exp.highlights.map((bullet, i) => (
                          <li key={i} data-timeline-bullet className={styles.timeline__bullet}>
                            <CheckCircle size={15} className={styles.timeline__bulletIcon} />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className={styles.timeline__techStack}>
                        {exp.technologies.map((tech) => (
                          <span key={tech} className={styles.timeline__techPill}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="education"
                className={styles.timeline__items}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {resumeData.certifications.map((cert) => (
                  <div key={cert.id} data-timeline-item className={styles.timeline__item}>
                    <div className={styles.timeline__marker}>
                      <span className={clsx(styles.timeline__markerDot, styles['timeline__markerDot--accent'])} />
                    </div>

                    <div className={styles.timeline__card}>
                      <div className={styles.timeline__header}>
                        <div className={styles.timeline__headerLeft}>
                          <h3 className={styles.timeline__role}>{cert.title}</h3>
                          <h4 className={styles.timeline__company}>{cert.issuer}</h4>
                        </div>
                        <span className={styles.timeline__badgePeriod}>
                          <Award size={12} />
                          <span>{cert.duration}</span>
                        </span>
                      </div>

                      <p className={styles.timeline__certDesc}>{cert.description}</p>

                      <div className={styles.timeline__techStack}>
                        {cert.skills.map((skill) => (
                          <span key={skill} className={styles.timeline__techPill}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                {resumeData.education.map((edu) => (
                  <div key={edu.id} data-timeline-item className={styles.timeline__item}>
                    <div className={styles.timeline__marker}>
                      <span className={styles.timeline__markerRing} aria-hidden="true" />
                      <span className={styles.timeline__markerDot} />
                    </div>

                    <div className={styles.timeline__card}>
                      <div className={styles.timeline__header}>
                        <div className={styles.timeline__headerLeft}>
                          <h3 className={styles.timeline__role}>{edu.degree}</h3>
                          <h4 className={styles.timeline__company}>{edu.institution}</h4>
                        </div>

                        <div className={styles.timeline__meta}>
                          <span className={styles.timeline__badgePeriod}>
                            <Calendar size={12} />
                            <span>{edu.period}</span>
                          </span>
                          <span className={styles.timeline__badgeLocation}>
                            <MapPin size={12} />
                            <span>{edu.location}</span>
                          </span>
                        </div>
                      </div>

                      <div className={styles.timeline__scoreRow}>
                        <span className={styles.timeline__scoreBadge}>{edu.score}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
