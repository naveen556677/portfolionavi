'use client';

import React from 'react';
import styles from './Artwork.module.scss';

export function HeroOrbitArtwork() {
  const ticks = Array.from({ length: 24 }, (_, i) => i * 15);

  return (
    <svg
      viewBox="0 0 280 280"
      className={styles.orbitSvg}
      role="img"
      aria-label="Theme-reactive orbital engineering emblem representing React.js, Next.js, and React Native"
    >
      <circle cx="140" cy="140" r="136" className={styles.orbitSvg__bg} />
      <circle cx="140" cy="140" r="126" className={styles.orbitSvg__ringFaint} />

      {/* Outer clockwise spinning dial & accent track */}
      <g className={styles.orbitSvg__spinCw}>
        <circle cx="140" cy="140" r="106" className={styles.orbitSvg__ringAccent} />
        {ticks.map((angle) => (
          <line
            key={angle}
            x1="140"
            y1="14"
            x2="140"
            y2={angle % 90 === 0 ? '28' : '21'}
            className={styles.orbitSvg__tick}
            transform={`rotate(${angle} 140 140)`}
          />
        ))}
        <circle cx="140" cy="34" r="5" className={styles.orbitSvg__nodeAccent} />
      </g>

      {/* Inner counter-clockwise orbital rings & satellites */}
      <g className={styles.orbitSvg__spinCcw}>
        <circle cx="140" cy="140" r="82" className={styles.orbitSvg__ringSecondary} />
        <ellipse cx="140" cy="140" rx="100" ry="38" className={styles.orbitSvg__ellipse} />
        <ellipse
          cx="140"
          cy="140"
          rx="100"
          ry="38"
          className={styles.orbitSvg__ellipse}
          transform="rotate(60 140 140)"
        />
        <ellipse
          cx="140"
          cy="140"
          rx="100"
          ry="38"
          className={styles.orbitSvg__ellipse}
          transform="rotate(120 140 140)"
        />
        <circle cx="232" cy="193" r="4.5" className={styles.orbitSvg__nodeSecondary} />
        <circle cx="48" cy="193" r="4.5" className={styles.orbitSvg__nodeContrast} />
      </g>

      {/* Central breathing code emblem */}
      <g className={styles.orbitSvg__corePulse}>
        <circle cx="140" cy="140" r="46" className={styles.orbitSvg__core} />
        <polyline points="126,129 114,140 126,151" className={styles.orbitSvg__bracket} />
        <polyline points="154,129 166,140 154,151" className={styles.orbitSvg__bracket} />
        <line x1="145" y1="125" x2="135" y2="155" className={styles.orbitSvg__slash} />
      </g>
    </svg>
  );
}
