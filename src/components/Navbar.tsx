"use client";

import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.nav}`}>
        <Link href="/" className={styles.logo}>
          <img src="/logo.png" alt="Repro Services Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          <span>Repro Services</span>
        </Link>
        
        <nav className={styles.desktopMenu}>
          <Link href="/" className={styles.link}>Home</Link>
          <Link href="/about" className={styles.link}>About</Link>
          
          <div className={styles.dropdown}>
            <span className={styles.link} style={{ cursor: 'pointer' }}>Services ▼</span>
            <div className={styles.dropdownContent}>
              <Link href="/services/printing" className={styles.dropdownItem}>Printing</Link>
              <Link href="/services/packaging" className={styles.dropdownItem}>Packaging</Link>
              <Link href="/services/marketing" className={styles.dropdownItem}>Marketing Prints</Link>
              <Link href="/services/signs" className={styles.dropdownItem}>Sign Boards</Link>
              <Link href="/services/school" className={styles.dropdownItem}>School Work</Link>
              <Link href="/services/custom" className={styles.dropdownItem}>Custom Printing</Link>
              <Link href="/services/event" className={styles.dropdownItem}>Event Printing</Link>
            </div>
          </div>

          <Link href="/track" className={styles.link}>Track Order</Link>
          <Link href="/contact" className={styles.link}>Contact</Link>
          
          <Link href="/book" className="btn btn-primary">Book Order</Link>
        </nav>
      </div>
    </header>
  );
}
