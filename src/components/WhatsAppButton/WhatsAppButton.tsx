'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { resumeData } from '@/data/resume';
import styles from './WhatsAppButton.module.scss';

export function WhatsAppButton() {
  return (
    <aside className={styles.whatsapp}>
      <a
        href={resumeData.contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsapp__button}
        aria-label="Chat directly with Naveenkumar on WhatsApp"
      >
        <span className={styles.whatsapp__pulse} />
        <span className={styles.whatsapp__icon}>
          <MessageCircle size={24} />
        </span>
        <span className={styles.whatsapp__tooltip}>Chat on WhatsApp</span>
      </a>
    </aside>
  );
}
