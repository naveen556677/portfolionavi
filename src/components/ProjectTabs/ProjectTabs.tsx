'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  ExternalLink,
  Lock,
  Check,
  Navigation,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Bell,
  Smartphone,
  Monitor,
  Layers,
  X,
  ArrowUpRight,
} from 'lucide-react';
import clsx from 'clsx';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { ProjectCoverArtwork } from '../Artwork/ProjectCoverArtwork';
import { ProjectPictureCanvas } from '../Artwork/ProceduralScenes';
import { Magnetic } from '../Magnetic/Magnetic';
import { resumeData, Project } from '@/data/resume';
import styles from './ProjectTabs.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SurfaceSlide {
  id: string;
  project: string;
  surface: string;
  platform: 'Mobile' | 'Web Portal' | 'Storefront';
  badge: string;
  detail: string;
  highlights: string[];
}

const ECOSYSTEM_REEL: SurfaceSlide[] = [
  {
    id: 'consignor-app',
    project: 'Venba',
    surface: 'Consignor & Consignee App',
    platform: 'Mobile',
    badge: 'REACT NATIVE + MAPS',
    detail: 'Pickup & delivery location pinning with Google Maps API and live WebSocket chat.',
    highlights: ['Google Maps API Booking', 'WebSocket Live Chat', '6-Stage FCM Push'],
  },
  {
    id: 'transporter-fleet',
    project: 'Venba',
    surface: 'Transporter Fleet & Driver',
    platform: 'Mobile',
    badge: 'LIVE TRACKING + REDUX-SAGA',
    detail: 'Load acceptance and continuous driver GPS telemetry streamed over Maps.',
    highlights: ['Driver Live Coordinates', 'Redux-Saga Async Flows', 'Instant Load Alerts'],
  },
  {
    id: 'super-admin',
    project: 'Venba',
    surface: 'Super Admin & Brand Site',
    platform: 'Web Portal',
    badge: 'REACT.JS + NEXT.JS + ZOHO',
    detail: 'Centralized control for subscription plans, offers, coupons, orders & billing.',
    highlights: ['Zoho Billing Gateway', 'Plans, Coupons & Offers', 'Next.js Brand Site'],
  },
  {
    id: 'em-agri-store',
    project: 'EM Agri Goat Farm',
    surface: 'Customer Store & Admin',
    platform: 'Storefront',
    badge: 'NEXT.JS SSR + RAZORPAY',
    detail: 'SEO-tuned Next.js storefront paired with React.js catalog admin & Delhivery API.',
    highlights: ['Razorpay Success/Failure UI', 'Delhivery Dispatch API', 'Firebase Order Alerts'],
  },
];

const VENBA_FCM_STAGES = [
  'Stage 1/6: Order Booked',
  'Stage 2/6: Driver Assigned',
  'Stage 3/6: Pickup Complete',
  'Stage 4/6: In Transit (GPS)',
  'Stage 5/6: Hub Arrival',
  'Stage 6/6: Order Delivered',
];

const AGRI_PIPELINE_STATES = [
  'Razorpay Checkout Verified',
  'Delhivery AWB Dispatched',
  'Firebase FCM Alert Sent',
];

export function ProjectTabs() {
  const [filterId, setFilterId] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [fcmIndex, setFcmIndex] = useState(3);
  const [agriIndex, setAgriIndex] = useState(0);

  const sectionRef = useRef<HTMLElement | null>(null);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const reelPinRef = useRef<HTMLDivElement | null>(null);
  const reelViewportRef = useRef<HTMLDivElement | null>(null);
  const reelTrackRef = useRef<HTMLDivElement | null>(null);

  const visibleProjects: Project[] =
    filterId === 'all'
      ? resumeData.projects
      : resumeData.projects.filter((p) => p.id === filterId);

  // Live telemetry stage cycling for realistic interactive mockups
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = setInterval(() => {
      setFcmIndex((prev) => (prev + 1) % VENBA_FCM_STAGES.length);
      setAgriIndex((prev) => (prev + 1) % AGRI_PIPELINE_STATES.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  // Keyboard Escape handler for Case-Study Shared-Element Modal
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  useGSAP(
    () => {
      const deck = deckRef.current;
      if (!deck) return;

      const mm = gsap.matchMedia();

      // 1. Staggered card entrance + Multi-device Laptop & Floating Phone parallax
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cards = deck.querySelectorAll<HTMLElement>('[data-project-card]');
        gsap.fromTo(
          cards,
          { y: 44, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: deck,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Independent multi-device parallax (Browser moves softly vs Phone floats closer)
        cards.forEach((card) => {
          const browser = card.querySelector<HTMLElement>('[data-device-browser]');
          const phone = card.querySelector<HTMLElement>('[data-device-phone]');

          if (browser) {
            gsap.fromTo(
              browser,
              { y: 18 },
              {
                y: -18,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.7,
                },
              }
            );
          }

          if (phone) {
            gsap.fromTo(
              phone,
              { y: 46, rotation: 2.5 },
              {
                y: -38,
                rotation: -2.5,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.65,
                },
              }
            );
          }
        });
      });

      // 2. Sticky Stacking Case-Study Deck depth scale-down on Desktop when viewing All Works
      if (filterId === 'all') {
        mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
          const cards = gsap.utils.toArray<HTMLElement>(deck.querySelectorAll('[data-project-card]'));
          cards.forEach((card, index) => {
            if (index === cards.length - 1) return;
            const nextCard = cards[index + 1];
            gsap.to(card, {
              scale: 0.91,
              y: -16,
              opacity: 0.84,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 80%',
                end: 'top 22%',
                scrub: 0.75,
              },
            });
          });
        });

        // 3. Pinned Horizontal Ecosystem Screen Reel on Desktop (>=1024px)
        const reelPin = reelPinRef.current;
        const reelViewport = reelViewportRef.current;
        const reelTrack = reelTrackRef.current;

        if (reelPin && reelViewport && reelTrack) {
          mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
            const getDistance = () => Math.max(0, reelTrack.scrollWidth - reelViewport.clientWidth);
            const clampSkew = gsap.utils.clamp(-2.5, 2.5);
            const resetSkew = gsap.quickTo(reelTrack, 'skewX', { duration: 0.45, ease: 'power3.out' });

            gsap.to(reelTrack, {
              x: () => -getDistance(),
              ease: 'none',
              scrollTrigger: {
                trigger: reelPin,
                pin: true,
                scrub: 0.85,
                start: 'top 96px',
                end: () => `+=${Math.max(getDistance(), 480)}`,
                invalidateOnRefresh: true,
                anticipatePin: 1,
                onUpdate: (self) => {
                  gsap.set(reelTrack, { skewX: clampSkew(-self.getVelocity() / 700) });
                  resetSkew(0);
                },
              },
            });
          });
        }
      }
    },
    { scope: sectionRef, dependencies: [filterId], revertOnUpdate: true }
  );

  const filterOptions = [
    { id: 'all', label: 'All Works', category: `${resumeData.projects.length} Production Systems` },
    ...resumeData.projects.map((p) => ({
      id: p.id,
      label: p.title,
      category: p.category,
    })),
  ];

  return (
    <section ref={sectionRef} id="projects" className={styles.projects}>
      <div className="container">
        <SectionHeading
          badge="03 — Selected Works"
          title="Production Systems Built for Scale"
          accentWord="Scale"
          description="Real-world commercial platforms featuring live GPS tracking, payment gateways, and automated customer notification pipelines."
        />

        {/* Editorial Horizontal Case-Study Filter */}
        <div className={styles.projects__tabsTrack} role="tablist" aria-label="Projects filter tabs">
          {filterOptions.map((tab, index) => {
            const isActive = tab.id === filterId;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                className={clsx(styles.projects__tabBtn, {
                  [styles['projects__tabBtn--active']]: isActive,
                })}
                onClick={() => setFilterId(tab.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectTabActivePill"
                    className={styles.projects__tabActiveBg}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={styles.projects__tabContent}>
                  <span className={styles.projects__tabIndex}>
                    {tab.id === 'all' ? '00' : `0${index}`}
                  </span>
                  <div className={styles.projects__tabInfo}>
                    <span className={styles.projects__tabTitle}>{tab.label}</span>
                    <span className={styles.projects__tabCategory}>{tab.category}</span>
                  </div>
                </span>
              </button>
            );
          })}
        </div>

        {/* Sticky Stacking Case-Study Deck with 3D Multi-Device Frames */}
        <div
          ref={deckRef}
          className={clsx(styles.projects__deck, {
            [styles['projects__deck--sticky']]: filterId === 'all',
          })}
        >
          {visibleProjects.map((project) => {
            const hasValidLiveUrl = Boolean(project.liveUrl && project.liveUrl !== '#');
            const isContrastCard = project.id === 'em-agri';
            const projectIndex =
              resumeData.projects.findIndex((p) => p.id === project.id) + 1;

            return (
              <motion.article
                key={project.id}
                layoutId={`project-case-${project.id}`}
                data-project-card
                className={clsx(styles.projects__stackCard, {
                  [styles['projects__stackCard--dark']]: isContrastCard,
                  [styles['projects__stackCard--sticky']]: filterId === 'all',
                })}
              >
                <div className={styles.projects__contentGrid}>
                  {/* Left Column: Project Details */}
                  <div className={styles.projects__details}>
                    <div className={styles.projects__badgeRow}>
                      <span className={styles.projects__indexTag}>
                        0{projectIndex} / 0{resumeData.projects.length}
                      </span>
                      <span className={styles.projects__catBadge}>{project.category}</span>
                      <span className={styles.projects__productionBadge}>Production Live</span>
                    </div>

                    <h3 className={styles.projects__heading}>{project.title}</h3>
                    <h4 className={styles.projects__subheading}>{project.subtitle}</h4>

                    <p className={styles.projects__desc}>{project.description}</p>

                    {/* Architecture Highlights */}
                    <div className={styles.projects__featureList}>
                      <h5 className={styles.projects__featureListTitle}>[ KEY ACCOMPLISHMENTS ]</h5>
                      {project.features.map((feature, i) => (
                        <div key={i} className={styles.projects__featureItem}>
                          <span className={styles.projects__featureCheck}>
                            <Check size={14} />
                          </span>
                          <span className={styles.projects__featureText}>{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Chips */}
                    <div className={styles.projects__tags}>
                      {project.tags.map((tag) => (
                        <span key={tag} className={styles.projects__tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons + Shared-Element Case Study Drawer Trigger */}
                    <div className={styles.projects__actions}>
                      <Magnetic strength={0.22} cursorLabel="CASE STUDY">
                        <motion.button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className={styles.projects__btnPrimary}
                          whileHover={{ y: -2, scale: 1.02 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <Layers size={15} />
                          <span>Inspect Architecture</span>
                        </motion.button>
                      </Magnetic>

                      {hasValidLiveUrl ? (
                        <Magnetic strength={0.18} cursorLabel="LIVE SITE">
                          <motion.a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.projects__btnSecondary}
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <span>View Live</span>
                            <ExternalLink size={14} />
                          </motion.a>
                        </Magnetic>
                      ) : (
                        <Magnetic strength={0.18} cursorLabel="WALKTHROUGH">
                          <motion.div
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <Link href="#contact" className={styles.projects__btnSecondary}>
                              <Lock size={14} />
                              <span>Request Walkthrough</span>
                            </Link>
                          </motion.div>
                        </Magnetic>
                      )}
                    </div>
                  </div>

                  {/* Right Column: Interactive 3D Multi-Device Composition (Browser + Floating Phone) */}
                  <div
                    className={styles.projects__deviceStage}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open full architecture case study for ${project.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    data-cursor="pill"
                    data-cursor-label="CASE STUDY"
                  >
                    {/* Desktop Browser Mockup */}
                    <motion.div
                      data-device-browser
                      className={styles.projects__mockupContainer}
                      whileHover={{ y: -4, rotateX: 2, rotateY: -2 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                    >
                      <div className={styles.projects__browserWindow}>
                        <div className={styles.projects__browserHeader}>
                          <div className={styles.projects__browserDots}>
                            <span className={styles.projects__browserDot} />
                            <span className={styles.projects__browserDot} />
                            <span className={styles.projects__browserDot} />
                          </div>
                          <div className={styles.projects__browserUrl}>
                            https://{project.id === 'venba' ? 'venba.in' : 'em-agri-store.next'}/platform
                          </div>
                          <span className={styles.projects__browserStatusPill}>PRODUCTION</span>
                        </div>

                        <div className={styles.projects__canvas}>
                          <ProjectPictureCanvas projectId={project.id} />
                          <ProjectCoverArtwork projectId={project.id} contrast={isContrastCard} />
                          {project.id === 'venba' ? (
                            <div className={styles.mockupVenba}>
                              <div className={styles.mockupVenba__topNav}>
                                <div className={styles.mockupVenba__brand}>
                                  <Truck size={15} />
                                  <span>VENBA LOGISTICS SUITE</span>
                                </div>
                                <span className={styles.mockupVenba__badge}>2 APPS + 3 PORTALS</span>
                              </div>

                              <div className={styles.mockupVenba__mapArea}>
                                <div className={styles.mockupVenba__routeBox}>
                                  <div className={styles.mockupVenba__point}>
                                    <Navigation size={14} className={styles.mockupVenba__iconStart} />
                                    <div>
                                      <span className={styles.mockupVenba__subLabel}>Pickup Point</span>
                                      <strong className={styles.mockupVenba__pointText}>Consignor Hub</strong>
                                    </div>
                                  </div>

                                  <div className={styles.mockupVenba__routeTrack} aria-hidden="true">
                                    <span className={styles.mockupVenba__routeBase} />
                                    <motion.span
                                      className={styles.mockupVenba__routeActive}
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: 1 }}
                                      transition={{
                                        duration: 1.7,
                                        repeat: Infinity,
                                        repeatDelay: 0.4,
                                        ease: 'easeInOut',
                                      }}
                                    />
                                    <motion.span
                                      className={styles.mockupVenba__routeDot}
                                      initial={{ left: '0%', opacity: 0.9 }}
                                      animate={{ left: '100%', opacity: 1 }}
                                      transition={{
                                        duration: 1.7,
                                        repeat: Infinity,
                                        repeatDelay: 0.4,
                                        ease: 'easeInOut',
                                      }}
                                    />
                                  </div>

                                  <div className={styles.mockupVenba__point}>
                                    <Navigation size={14} className={styles.mockupVenba__iconEnd} />
                                    <div>
                                      <span className={styles.mockupVenba__subLabel}>Drop Destination</span>
                                      <strong className={styles.mockupVenba__pointText}>Consignee Site</strong>
                                    </div>
                                  </div>
                                </div>

                                <div className={styles.mockupVenba__liveStatus}>
                                  <span className={styles.mockupVenba__ping} />
                                  <span>Google Maps API + WebSocket Live Coordinate Stream</span>
                                </div>
                              </div>

                              <div className={styles.mockupVenba__cardsRow}>
                                <div className={styles.mockupVenba__card}>
                                  <span className={styles.mockupVenba__cardLabel}>Notifications</span>
                                  <div className={styles.mockupVenba__cardValue}>
                                    <Bell size={14} />
                                    <AnimatePresence mode="wait">
                                      <motion.span
                                        key={fcmIndex}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.25 }}
                                      >
                                        {VENBA_FCM_STAGES[fcmIndex]}
                                      </motion.span>
                                    </AnimatePresence>
                                  </div>
                                </div>
                                <div className={styles.mockupVenba__card}>
                                  <span className={styles.mockupVenba__cardLabel}>Billing Engine</span>
                                  <div className={styles.mockupVenba__cardValue}>
                                    <ShieldCheck size={14} />
                                    <span>Zoho Billing Active</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className={styles.mockupAgri}>
                              <div className={styles.mockupAgri__topNav}>
                                <div className={styles.mockupAgri__brand}>
                                  <ShoppingBag size={15} />
                                  <span>EM AGRI GOAT FARM</span>
                                </div>
                                <span className={styles.mockupAgri__badge}>NEXT.JS SSR/SSG</span>
                              </div>

                              <div className={styles.mockupAgri__storeGrid}>
                                <div className={styles.mockupAgri__item}>
                                  <div className={styles.mockupAgri__itemImgPlaceholder}>
                                    <span>Customer Storefront &amp; React.js Admin Catalog</span>
                                  </div>
                                  <div className={styles.mockupAgri__itemMeta}>
                                    <strong className={styles.mockupAgri__itemName}>Storefront Catalog</strong>
                                    <span className={styles.mockupAgri__itemTag}>SEO Optimized</span>
                                  </div>
                                </div>

                                <div className={styles.mockupAgri__summary}>
                                  <h6 className={styles.mockupAgri__summaryTitle}>Checkout Pipeline</h6>
                                  <div className={styles.mockupAgri__metricRow}>
                                    <span>Payment Gateway</span>
                                    <strong>Razorpay</strong>
                                  </div>
                                  <div className={styles.mockupAgri__metricRow}>
                                    <span>Logistics API</span>
                                    <strong>Delhivery</strong>
                                  </div>
                                  <div className={styles.mockupAgri__metricRow}>
                                    <span>Order Updates</span>
                                    <strong>Firebase FCM</strong>
                                  </div>
                                  <div className={styles.mockupAgri__checkoutBtn}>
                                    <AnimatePresence mode="wait">
                                      <motion.span
                                        key={agriIndex}
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -5 }}
                                        transition={{ duration: 0.25 }}
                                      >
                                        {AGRI_PIPELINE_STATES[agriIndex]}
                                      </motion.span>
                                    </AnimatePresence>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>

                    {/* Overlapping Floating Mobile Phone Companion Frame */}
                    <div
                      data-device-phone
                      className={clsx(styles.phoneFrame, {
                        [styles['phoneFrame--dark']]: isContrastCard,
                      })}
                      aria-hidden="true"
                    >
                      <div className={styles.phoneFrame__floatInner}>
                        <div className={styles.phoneFrame__notch} />
                        <div className={styles.phoneFrame__screen}>
                          <div className={styles.phoneFrame__topBar}>
                            <Smartphone size={11} />
                            <span>{project.id === 'venba' ? 'REACT NATIVE' : 'MOBILE WEB'}</span>
                          </div>
                          <div className={styles.phoneFrame__card}>
                            <span className={styles.phoneFrame__label}>
                              {project.id === 'venba' ? 'DRIVER TELEMETRY' : 'ORDER STATUS'}
                            </span>
                            <strong className={styles.phoneFrame__title}>
                              {project.id === 'venba' ? 'Live Route Pin' : 'Razorpay Verified'}
                            </strong>
                            <span className={styles.phoneFrame__sub}>
                              {project.id === 'venba'
                                ? VENBA_FCM_STAGES[fcmIndex]
                                : AGRI_PIPELINE_STATES[agriIndex]}
                            </span>
                          </div>
                          <div className={styles.phoneFrame__pill}>
                            <span className={styles.phoneFrame__dot} />
                            <span>{project.id === 'venba' ? 'WebSocket Active' : 'FCM Alert Sent'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Pinned Horizontal Ecosystem Showcase Reel (Desktop >=1024px, Vertical Grid on Mobile) */}
      {filterId === 'all' && (
        <div ref={reelPinRef} className={styles.reelSection}>
          <div className="container">
            <div className={styles.reelSection__header}>
              <div>
                <span className={styles.reelSection__kicker}>[ MULTI-SURFACE MATRIX ]</span>
                <h3 className={styles.reelSection__title}>
                  Web Portals &amp; Mobile Apps Across Both Suites
                </h3>
              </div>
              <span className={styles.reelSection__hint}>Scroll to explore surfaces &rarr;</span>
            </div>

            <div ref={reelViewportRef} className={styles.reelSection__viewport}>
              <div ref={reelTrackRef} className={styles.reelSection__track}>
                {ECOSYSTEM_REEL.map((slide, idx) => (
                  <motion.div
                    key={slide.id}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 340, damping: 24 }}
                    className={styles.reelCard}
                    data-cursor="pill"
                    data-cursor-label="SURFACE"
                  >
                    <div className={styles.reelCard__top}>
                      <span className={styles.reelCard__index}>0{idx + 1}</span>
                      <span className={styles.reelCard__platform}>
                        {slide.platform === 'Mobile' ? <Smartphone size={13} /> : <Monitor size={13} />}
                        <span>{slide.platform}</span>
                      </span>
                    </div>

                    <span className={styles.reelCard__project}>{slide.project}</span>
                    <h4 className={styles.reelCard__surface}>{slide.surface}</h4>
                    <span className={styles.reelCard__badge}>{slide.badge}</span>
                    <p className={styles.reelCard__detail}>{slide.detail}</p>

                    <ul className={styles.reelCard__list}>
                      {slide.highlights.map((item) => (
                        <li key={item} className={styles.reelCard__listItem}>
                          <Check size={12} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shared-Element Morph Case-Study Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className={styles.caseModal__backdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              layoutId={`project-case-${selectedProject.id}`}
              className={styles.caseModal__dialog}
              role="dialog"
              aria-modal="true"
              aria-labelledby={`case-modal-title-${selectedProject.id}`}
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.caseModal__header}>
                <div className={styles.caseModal__headerLeft}>
                  <span className={styles.caseModal__kicker}>[ ARCHITECTURE CASE STUDY ]</span>
                  <h3 id={`case-modal-title-${selectedProject.id}`} className={styles.caseModal__title}>
                    {selectedProject.title} — {selectedProject.subtitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className={styles.caseModal__closeBtn}
                  aria-label="Close case study dialog"
                >
                  <X size={18} />
                </button>
              </div>

              <div className={styles.caseModal__body}>
                <div className={styles.caseModal__artwork}>
                  <ProjectPictureCanvas projectId={selectedProject.id} />
                  <ProjectCoverArtwork projectId={selectedProject.id} />
                </div>

                <p className={styles.caseModal__desc}>{selectedProject.description}</p>

                {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                  <div className={styles.caseModal__metrics}>
                    {selectedProject.metrics.map((metric) => (
                      <div key={metric} className={styles.caseModal__metricChip}>
                        {metric}
                      </div>
                    ))}
                  </div>
                )}

                <div className={styles.caseModal__section}>
                  <h4 className={styles.caseModal__subTitle}>[ DELIVERED CAPABILITIES &amp; FLOWS ]</h4>
                  <ul className={styles.caseModal__list}>
                    {selectedProject.features.map((feat) => (
                      <li key={feat} className={styles.caseModal__listItem}>
                        <Check size={14} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.caseModal__tags}>
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className={styles.projects__tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.caseModal__footer}>
                {selectedProject.liveUrl && selectedProject.liveUrl !== '#' ? (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.projects__btnPrimary}
                  >
                    <span>Visit Production Site</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <Link
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className={styles.projects__btnPrimary}
                  >
                    <span>Request Technical Walkthrough</span>
                    <ArrowUpRight size={15} />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className={styles.projects__btnSecondary}
                >
                  Close Overview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
