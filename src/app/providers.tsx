'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type ThemeId = 'amber' | 'paper' | 'sage' | 'cobalt' | 'espresso';
export type FontId = 'inter' | 'space-grotesk' | 'playfair' | 'jetbrains-mono';
export type PetId = 'codex' | 'cat' | 'orbit' | 'off';

export const PET_OPTIONS: { id: PetId; label: string; tag: string }[] = [
  { id: 'codex', label: 'Codex Bot', tag: 'BOT' },
  { id: 'cat', label: 'Code Cat', tag: 'CAT' },
  { id: 'orbit', label: 'Orbit Spark', tag: 'ORB' },
  { id: 'off', label: 'Hidden', tag: 'OFF' },
];

export const THEME_OPTIONS: { id: ThemeId; label: string; description: string }[] = [
  { id: 'amber', label: 'Amber', description: 'Warm amber & charcoal' },
  { id: 'paper', label: 'Paper', description: 'Warm newsprint & ink' },
  { id: 'sage', label: 'Sage', description: 'Botanical olive & ivory' },
  { id: 'cobalt', label: 'Cobalt', description: 'Swiss porcelain & blue' },
  { id: 'espresso', label: 'Espresso', description: 'Warm mocha & copper' },
];

export const FONT_OPTIONS: { id: FontId; label: string; sample: string }[] = [
  { id: 'inter', label: 'Inter', sample: 'Clean Sans' },
  { id: 'space-grotesk', label: 'Space Grotesk', sample: 'Geometric' },
  { id: 'playfair', label: 'Playfair Display', sample: 'Editorial Serif' },
  { id: 'jetbrains-mono', label: 'JetBrains Mono', sample: 'Developer Mono' },
];

const THEME_STORAGE_KEY = 'naveen-portfolio-theme';
const FONT_STORAGE_KEY = 'naveen-portfolio-font';
const PET_STORAGE_KEY = 'naveen-portfolio-pet';

interface SettingsContextType {
  theme: ThemeId;
  font: FontId;
  pet: PetId;
  mounted: boolean;
  setTheme: (theme: ThemeId) => void;
  setFont: (font: FontId) => void;
  setPet: (pet: PetId) => void;
}

const SettingsContext = createContext<SettingsContextType>({
  theme: 'paper',
  font: 'jetbrains-mono',
  pet: 'codex',
  mounted: false,
  setTheme: () => {},
  setFont: () => {},
  setPet: () => {},
});

export const useTheme = () => useContext(SettingsContext);
export const useAppearance = () => useContext(SettingsContext);

function isValidTheme(value: string | null): value is ThemeId {
  return THEME_OPTIONS.some((item) => item.id === value);
}

function isValidFont(value: string | null): value is FontId {
  return FONT_OPTIONS.some((item) => item.id === value);
}

function isValidPet(value: string | null): value is PetId {
  return PET_OPTIONS.some((item) => item.id === value);
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>('paper');
  const [font, setFontState] = useState<FontId>('jetbrains-mono');
  const [pet, setPetState] = useState<PetId>('codex');
  const [mounted, setMounted] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll on desktop/tablet (use native momentum scrolling on small touch phones)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSmallPhone =
      window.matchMedia('(pointer: coarse)').matches && window.innerWidth < 768;

    if (prefersReducedMotion || isSmallPhone) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    // Sync background scroll lock when navigation drawer opens
    const bodyObserver = new MutationObserver(() => {
      if (document.body.classList.contains('mobile-nav-locked')) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el as HTMLElement, {
          offset: -70,
          duration: 1.2,
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      bodyObserver.disconnect();
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Read persisted choices on client mount without causing SSR hydration mismatch
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    const savedFont = localStorage.getItem(FONT_STORAGE_KEY);
    const savedPet = localStorage.getItem(PET_STORAGE_KEY);

    const initialTheme: ThemeId = isValidTheme(savedTheme) ? savedTheme : 'paper';
    const initialFont: FontId = isValidFont(savedFont) ? savedFont : 'jetbrains-mono';
    const initialPet: PetId = isValidPet(savedPet) ? savedPet : 'codex';

    setThemeState(initialTheme);
    setFontState(initialFont);
    setPetState(initialPet);
    document.documentElement.setAttribute('data-theme', initialTheme);
    document.documentElement.setAttribute('data-font', initialFont);
    setMounted(true);
  }, []);

  const setTheme = (newTheme: ThemeId) => {
    setThemeState(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem(THEME_STORAGE_KEY, newTheme);
  };

  const setFont = (newFont: FontId) => {
    setFontState(newFont);
    document.documentElement.setAttribute('data-font', newFont);
    localStorage.setItem(FONT_STORAGE_KEY, newFont);
  };

  const setPet = (newPet: PetId) => {
    setPetState(newPet);
    localStorage.setItem(PET_STORAGE_KEY, newPet);
  };

  return (
    <SettingsContext.Provider value={{ theme, font, pet, mounted, setTheme, setFont, setPet }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </SettingsContext.Provider>
  );
}
