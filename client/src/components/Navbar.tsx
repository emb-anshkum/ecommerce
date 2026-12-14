'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/store/cart';
import { BRAND } from '@/lib/brand';
import { content } from '@/lib/content';
import BagIcon from './ui/BagIcon';
import BotanicalMark from './ui/BotanicalMark';
import styles from './Navbar.module.css';

const { links, openCart: openCartLabel, toggleMenu } = content.nav;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const openCart = useCart((state) => state.openCart);
  const hydrated = useCart((state) => state.hydrated);
  const totalItems = useCart((state) => state.getTotalItems());

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className={styles.navbar}>
      <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
        <BotanicalMark size={30} />
        <span>{BRAND.name}.</span>
      </Link>

      <nav id="primary-navigation" className={`${styles.links} ${menuOpen ? styles.open : ''}`} aria-label="Main navigation">
        {links.map((link) => (
          <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.actions}>
        <button className={styles.cartButton} onClick={openCart} aria-label={`${openCartLabel}${hydrated ? `, ${totalItems} items` : ''}`} aria-haspopup="dialog">
          <BagIcon size={22} />
          {hydrated && totalItems > 0 && <span className={styles.badge}>{totalItems}</span>}
        </button>
        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close navigation menu' : toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
