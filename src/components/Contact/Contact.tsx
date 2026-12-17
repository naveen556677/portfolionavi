'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Mail, Phone, MapPin, Send, CheckCircle, Copy, Check, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import { Magnetic } from '../Magnetic/Magnetic';
import { resumeData } from '@/data/resume';
import styles from './Contact.module.scss';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INQUIRY_TOPICS = [
  'Full-Time Role',
  'Next.js / React Web App',
  'React Native Mobile App',
  'API & Payment Integration',
];

export function Contact() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const cols = grid.querySelectorAll('[data-contact-card]');
        gsap.fromTo(
          cols,
          { y: 48, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: grid,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        const items = grid.querySelectorAll('[data-contact-item]');
        if (items.length) {
          gsap.fromTo(
            items,
            { x: -16, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  const handleTopicSelect = (topic: string) => {
    setSelectedTopic(topic);
    if (!formData.subject.trim() || INQUIRY_TOPICS.includes(formData.subject)) {
      setFormData((prev) => ({ ...prev, subject: topic }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(resumeData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section ref={sectionRef} id="contact" className={styles.contact}>
      <div className="container">
        <SectionHeading
          badge="05 — Start a Conversation"
          title="Have an Idea? Let's Build It Right"
          accentWord="Right"
          description="Tell me what your team or product needs — whether it's an engineering role, a cross-platform mobile build, or a fast Next.js web application."
        />

        <div ref={gridRef} className={styles.contact__grid}>
          {/* Left Column: Direct Info & Social Connect */}
          <div data-contact-card className={styles.contact__infoCard}>
            <span className={styles.contact__kicker}>[ DIRECT CHANNELS ]</span>
            <h3 className={styles.contact__cardTitle}>Reach Out Directly</h3>
            <p className={styles.contact__cardSubtitle}>
              Direct communication from the first message through delivery.
            </p>

            <div className={styles.contact__channels}>
              {/* Email */}
              <div data-contact-item className={styles.contact__channelItem}>
                <div className={styles.contact__channelIconWrap}>
                  <Mail size={18} />
                </div>
                <div className={styles.contact__channelDetails}>
                  <span className={styles.contact__channelLabel}>Email</span>
                  <a
                    href={`mailto:${resumeData.contact.email}`}
                    className={styles.contact__channelLink}
                  >
                    {resumeData.contact.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.contact__copyBtn}
                  aria-label="Copy email address"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              {/* Phone */}
              <div data-contact-item className={styles.contact__channelItem}>
                <div className={styles.contact__channelIconWrap}>
                  <Phone size={18} />
                </div>
                <div className={styles.contact__channelDetails}>
                  <span className={styles.contact__channelLabel}>Phone / WhatsApp</span>
                  <a
                    href={`tel:${resumeData.contact.phone.replace(/\s+/g, '')}`}
                    className={styles.contact__channelLink}
                  >
                    {resumeData.contact.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div data-contact-item className={styles.contact__channelItem}>
                <div className={styles.contact__channelIconWrap}>
                  <MapPin size={18} />
                </div>
                <div className={styles.contact__channelDetails}>
                  <span className={styles.contact__channelLabel}>Location</span>
                  <span className={styles.contact__channelValue}>{resumeData.contact.location}</span>
                </div>
              </div>
            </div>

            {/* Social Cards */}
            <div className={styles.contact__socialSection}>
              <h4 className={styles.contact__socialTitle}>[ PROFILES &amp; CODE ]</h4>
              <div className={styles.contact__socialGrid}>
                <a
                  data-contact-item
                  href={resumeData.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contact__socialCard}
                >
                  <Linkedin size={18} className={styles.contact__socialIcon} />
                  <div className={styles.contact__socialMeta}>
                    <span className={styles.contact__socialName}>LinkedIn</span>
                    <span className={styles.contact__socialHandle}>/{resumeData.contact.linkedinUsername}</span>
                  </div>
                  <ArrowUpRight size={14} className={styles.contact__socialArrow} />
                </a>

                <a
                  data-contact-item
                  href={resumeData.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contact__socialCard}
                >
                  <Github size={18} className={styles.contact__socialIcon} />
                  <div className={styles.contact__socialMeta}>
                    <span className={styles.contact__socialName}>GitHub</span>
                    <span className={styles.contact__socialHandle}>/{resumeData.contact.githubUsername}</span>
                  </div>
                  <ArrowUpRight size={14} className={styles.contact__socialArrow} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Project / Role Inquiry Form */}
          <div data-contact-card className={styles.contact__formCard}>
            <span className={styles.contact__kicker}>[ PROJECT &amp; ROLE PLANNER ]</span>
            <h3 className={styles.contact__cardTitle}>Send a Message</h3>
            <p className={styles.contact__cardSubtitle}>
              Select what you&apos;re looking for and share a quick brief below.
            </p>

            {isSubmitted ? (
              <motion.div
                className={styles.contact__successBox}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle size={44} className={styles.contact__successIcon} />
                <h4 className={styles.contact__successTitle}>Message Received</h4>
                <p className={styles.contact__successDesc}>
                  Thank you for reaching out. I will review your inquiry and respond promptly.
                </p>
                <button
                  type="button"
                  className={styles.contact__btnSecondary}
                  onClick={() => setIsSubmitted(false)}
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.contact__form}>
                {/* Quick Scope Selector Pills with Smooth Sliding Indicator */}
                <div className={styles.contact__topicGroup}>
                  <span className={styles.contact__label}>01. Inquiry Focus</span>
                  <div className={styles.contact__topicPills} role="group" aria-label="Inquiry topic">
                    {INQUIRY_TOPICS.map((topic) => {
                      const isActive = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleTopicSelect(topic)}
                          className={clsx(styles.contact__topicPill, {
                            [styles['contact__topicPill--active']]: isActive,
                          })}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="contactTopicActiveBg"
                              className={styles.contact__topicActiveBg}
                              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                            />
                          )}
                          <span className={styles.contact__topicLabel}>{topic}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={styles.contact__row}>
                  <div className={styles.contact__field}>
                    <label htmlFor="name" className={styles.contact__label}>
                      02. Your Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={styles.contact__input}
                    />
                  </div>

                  <div className={styles.contact__field}>
                    <label htmlFor="email" className={styles.contact__label}>
                      03. Your Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={styles.contact__input}
                    />
                  </div>
                </div>

                <div className={styles.contact__field}>
                  <label htmlFor="subject" className={styles.contact__label}>
                    04. Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    required
                    placeholder={`e.g. ${selectedTopic}`}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className={styles.contact__input}
                  />
                </div>

                <div className={styles.contact__field}>
                  <label htmlFor="message" className={styles.contact__label}>
                    05. Details &amp; Timeline
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Share details about your role, project scope, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={styles.contact__textarea}
                  />
                </div>

                <Magnetic strength={0.2} cursorLabel="SEND">
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
                    className={clsx(styles.contact__submitBtn, {
                      [styles['contact__submitBtn--loading']]: isSubmitting,
                    })}
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send size={15} className={styles.contact__submitIcon} />
                  </motion.button>
                </Magnetic>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
