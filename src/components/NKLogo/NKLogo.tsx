'use client';

import React from 'react';
import clsx from 'clsx';
import styles from './NKLogo.module.scss';

interface NKLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'contrast';
  className?: string;
}

export function NKLogo({ size = 'sm', variant = 'default', className }: NKLogoProps) {
  return (
    <span
      className={clsx(
        styles.nkLogo,
        styles[`nkLogo--${size}`],
        {
          [styles['nkLogo--contrast']]: variant === 'contrast',
        },
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className={styles.nkLogo__svg}>
        <rect x="1.5" y="1.5" width="37" height="37" rx="10" className={styles.nkLogo__bg} />
        <rect x="3.5" y="3.5" width="33" height="33" rx="8" className={styles.nkLogo__ring} />
        <path d="M8.5 28 V12 L18.5 28 V12" className={styles.nkLogo__nStroke} />
        <path d="M22.5 12 V28" className={styles.nkLogo__kStroke} />
        <path d="M30.5 12 L22.8 20 L31 28" className={styles.nkLogo__kStroke} />
        <circle cx="32.2" cy="8.2" r="1.7" className={styles.nkLogo__dot} />
      </svg>
    </span>
  );
}
