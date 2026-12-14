'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import { content } from '@/lib/content';
import Button from './ui/Button';
import BotanicalMark from './ui/BotanicalMark';
import styles from './Footer.module.css';

const footer = content.footer;

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSubscribed(true);
  };

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.grid}>
        <div>
          <div className={styles.brand}>
            <BotanicalMark size={34} />
            <span>{BRAND.name}.</span>
          </div>
          <p className={styles.muted}>{BRAND.tagline}</p>
          <div className={styles.socials}>
            {footer.socials.map((s) => (
              <a key={s.label} href={s.href}>{s.label}</a>
            ))}
          </div>
        </div>
        <div>
          <h4>{footer.quickLinksTitle}</h4>
          <ul className={styles.links}>
            {footer.quickLinks.map((l) => (
              <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>{footer.newsletterTitle}</h4>
          <form className={styles.subscribe} onSubmit={handleSubscribe}>
            <input type="email" placeholder={footer.emailPlaceholder} required aria-label={footer.emailPlaceholder} />
            <Button variant="solid" type="submit">{footer.subscribe}</Button>
          </form>
          {subscribed && <p className={styles.success} role="status">{footer.subscribed}</p>}
          <p className={styles.copy}>{BRAND.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
