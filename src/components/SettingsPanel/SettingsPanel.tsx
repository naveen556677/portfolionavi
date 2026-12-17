'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Check, Palette, Type, Bot } from 'lucide-react';
import clsx from 'clsx';
import {
  FONT_OPTIONS,
  PET_OPTIONS,
  THEME_OPTIONS,
  useAppearance,
} from '@/app/providers';
import styles from './SettingsPanel.module.scss';

export function SettingsPanel() {
  const { theme, font, pet, mounted, setTheme, setFont, setPet } = useAppearance();
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={styles.settings}>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id={panelId}
            role="dialog"
            aria-label="Theme, font, and companion settings"
            data-lenis-prevent
            className={styles.settings__panel}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.settings__header}>
              <div className={styles.settings__headerTitleWrap}>
                <SlidersHorizontal size={15} />
                <h2 className={styles.settings__title}>Appearance</h2>
              </div>
              <button
                type="button"
                className={styles.settings__closeBtn}
                onClick={() => setIsOpen(false)}
                aria-label="Close settings panel"
              >
                <X size={15} />
              </button>
            </div>

            {/* 6 Color Themes */}
            <div className={styles.settings__section}>
              <div className={styles.settings__labelRow}>
                <Palette size={13} />
                <span className={styles.settings__sectionLabel}>Color Theme</span>
              </div>

              <div className={styles.settings__themeGrid} role="group" aria-label="Color themes">
                {THEME_OPTIONS.map((item) => {
                  const isActive = mounted && theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTheme(item.id)}
                      aria-pressed={isActive}
                      className={clsx(
                        styles.settings__themeBtn,
                        styles[`settings__themeBtn--${item.id}`],
                        { [styles['settings__themeBtn--active']]: isActive }
                      )}
                    >
                      <span
                        className={clsx(
                          styles.settings__swatch,
                          styles[`settings__swatch--${item.id}`]
                        )}
                        aria-hidden="true"
                      />
                      <span className={styles.settings__themeName}>{item.label}</span>
                      {isActive && <Check size={13} className={styles.settings__check} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Font Options */}
            <div className={styles.settings__section}>
              <div className={styles.settings__labelRow}>
                <Type size={13} />
                <span className={styles.settings__sectionLabel}>Font Family</span>
              </div>

              <div className={styles.settings__fontList} role="group" aria-label="Font families">
                {FONT_OPTIONS.map((item) => {
                  const isActive = mounted && font === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFont(item.id)}
                      aria-pressed={isActive}
                      className={clsx(
                        styles.settings__fontBtn,
                        styles[`settings__fontBtn--${item.id}`],
                        { [styles['settings__fontBtn--active']]: isActive }
                      )}
                    >
                      <span className={styles.settings__fontName}>{item.label}</span>
                      <span className={styles.settings__fontSample}>{item.sample}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Companion Pet Options */}
            <div className={styles.settings__section}>
              <div className={styles.settings__labelRow}>
                <Bot size={13} />
                <span className={styles.settings__sectionLabel}>Dev Companion Pet</span>
              </div>

              <div className={styles.settings__petGrid} role="group" aria-label="Dev companion pet switcher">
                {PET_OPTIONS.map((item) => {
                  const isActive = mounted && pet === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPet(item.id)}
                      aria-pressed={isActive}
                      className={clsx(styles.settings__petBtn, {
                        [styles['settings__petBtn--active']]: isActive,
                      })}
                    >
                      <span className={styles.settings__petTag}>{item.tag}</span>
                      <span className={styles.settings__petLabel}>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Single Floating Settings Trigger */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label="Open theme and font settings"
        className={clsx(styles.settings__trigger, {
          [styles['settings__trigger--open']]: isOpen,
        })}
      >
        <SlidersHorizontal size={17} />
        <span className={styles.settings__triggerLabel}>Theme &amp; Font</span>
      </motion.button>
    </div>
  );
}
