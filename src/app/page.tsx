'use client';

import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from '@/components/Preloader/Preloader';
import { ScrollProgress } from '@/components/ScrollProgress/ScrollProgress';
import { CursorGlow } from '@/components/CursorGlow/CursorGlow';
import { Navbar } from '@/components/Navbar/Navbar';
import { Hero } from '@/components/Hero/Hero';
import { Marquee } from '@/components/Marquee/Marquee';
import { FeatureCards } from '@/components/FeatureCards/FeatureCards';
import { About } from '@/components/About/About';
import { ProjectTabs } from '@/components/ProjectTabs/ProjectTabs';
import { Timeline } from '@/components/Timeline/Timeline';
import { Contact } from '@/components/Contact/Contact';
import { SettingsPanel } from '@/components/SettingsPanel/SettingsPanel';
import { DevPet } from '@/components/DevPet/DevPet';
import { SectionDivider } from '@/components/Artwork/SectionDivider';
import { WhatsAppButton } from '@/components/WhatsAppButton/WhatsAppButton';
import { Footer } from '@/components/Footer/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const handlePreloaderComplete = useCallback(() => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh(true);
    });
  }, []);

  return (
    <>
      <Preloader onComplete={handlePreloaderComplete} />

      <ScrollProgress />

      <CursorGlow />

      <Navbar />

      <motion.main
        id="main-content"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <Hero />
        <Marquee />
        <SectionDivider variant="step" />
        <FeatureCards />
        <SectionDivider variant="wave" />
        <About />
        <SectionDivider variant="grid" />
        <ProjectTabs />
        <SectionDivider variant="step" />
        <Timeline />
        <SectionDivider variant="wave" />
        <Contact />
      </motion.main>

      <SettingsPanel />

      <DevPet />

      <WhatsAppButton />

      <Footer />
    </>
  );
}
