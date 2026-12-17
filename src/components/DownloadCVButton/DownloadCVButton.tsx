'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Check, Loader2 } from 'lucide-react';
import clsx from 'clsx';
import { Magnetic } from '../Magnetic/Magnetic';
import { resumeData } from '@/data/resume';
import styles from './DownloadCVButton.module.scss';

interface DownloadCVButtonProps {
  variant?: 'primary' | 'outline' | 'compact' | 'contrast';
  className?: string;
  label?: string;
}

export function DownloadCVButton({
  variant = 'outline',
  className,
  label = 'Download CV',
}: DownloadCVButtonProps) {
  const [status, setStatus] = useState<'idle' | 'downloading' | 'done'>('idle');

  const handleDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (status === 'downloading') return;

    setStatus('downloading');
    try {
      const response = await fetch(resumeData.resumeUrl);
      if (!response.ok) throw new Error('Failed to fetch resume PDF');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'Naveenkumar_S_Resume.pdf';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 2500);
      setStatus('done');
      setTimeout(() => setStatus('idle'), 2400);
    } catch {
      // Fallback: navigate directly to PDF asset on browsers blocking blob downloads
      window.open(resumeData.resumeUrl, '_blank', 'noopener,noreferrer');
      setStatus('idle');
    }
  };

  return (
    <Magnetic strength={variant === 'compact' ? 0.16 : 0.24} cursorLabel={variant === 'compact' ? undefined : 'PDF CV'}>
      <motion.a
        href={resumeData.resumeUrl}
        download="Naveenkumar_S_Resume.pdf"
        onClick={handleDownload}
        whileHover={{ y: -2, scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 420, damping: 26 }}
        className={clsx(
          styles.downloadBtn,
          styles[`downloadBtn--${variant}`],
          {
            [styles['downloadBtn--done']]: status === 'done',
          },
          className
        )}
        aria-label="Download Naveenkumar S Resume as PDF"
      >
        <span className={styles.downloadBtn__iconWrap}>
          <AnimatePresence mode="wait" initial={false}>
            {status === 'downloading' ? (
              <motion.span
                key="loading"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                className={styles.downloadBtn__spinner}
              >
                <Loader2 size={variant === 'compact' ? 14 : 15} />
              </motion.span>
            ) : status === 'done' ? (
              <motion.span
                key="done"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
              >
                <Check size={variant === 'compact' ? 14 : 15} />
              </motion.span>
            ) : (
              <motion.span
                key="idle"
                initial={{ opacity: 0, y: -3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 3 }}
                className={styles.downloadBtn__arrow}
              >
                <Download size={variant === 'compact' ? 14 : 15} />
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span className={styles.downloadBtn__label}>
          {status === 'downloading'
            ? 'Preparing PDF...'
            : status === 'done'
            ? 'CV Downloaded'
            : label}
        </span>
      </motion.a>
    </Magnetic>
  );
}
