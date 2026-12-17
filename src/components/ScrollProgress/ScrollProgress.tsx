'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import styles from './ScrollProgress.module.scss';

export function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = window.scrollY / totalHeight;
        setScrollProgress(Math.min(Math.max(currentProgress, 0), 1));
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={styles.scrollProgress} aria-hidden="true">
      <motion.div
        className={styles.scrollProgress__bar}
        animate={{ scaleX: scrollProgress }}
        transition={{ duration: 0.05, ease: 'linear' }}
      />
    </div>
  );
}
