"use client";

import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={`${styles.header} bg-card-bg border-b border-card-border sticky top-0 z-50`}>
      <div className={`${styles.nav} container mx-auto px-4 py-4 flex justify-between items-center`}>
        <Link href="/" className={`${styles.logo} flex items-center gap-2 text-lg font-bold text-primary`}>
          <img src="/logo.png" alt="Repro Services Logo" className="w-8 h-8 object-contain" />
          <span className="hidden sm:inline">Repro Services</span>
        </Link>
        
        <nav className={`${styles.desktopMenu} hidden md:flex items-center gap-6`}>
          <Link href="/" className={`${styles.link} text-foreground hover:text-primary transition`}>Home</Link>
          <Link href="/about" className={`${styles.link} text-foreground hover:text-primary transition`}>About</Link>
          
          <div className={`${styles.dropdown} relative group`}>
            <span className={`${styles.link} cursor-pointer text-foreground hover:text-primary transition`}>Services ▼</span>
            <div className={`${styles.dropdownContent} absolute top-full left-0 bg-card-bg border border-card-border rounded-lg shadow-lg hidden group-hover:block min-w-max`}>
              <Link href="/services/printing" className={`${styles.dropdownItem} block px-4 py-2 hover:bg-primary/10`}>Printing</Link>
              <Link href="/services/packaging" className={`${styles.dropdownItem} block px-4 py-2 hover:bg-primary/10`}>Packaging</Link>
              <Link href="/services/marketing" className={`${styles.dropdownItem} block px-4 py-2 hover:bg-primary/10`}>Marketing Prints</Link>
              <Link href="/services/signs" className={`${styles.dropdownItem} block px-4 py-2 hover:bg-primary/10`}>Sign Boards</Link>
            </div>
          </div>

          <Link href="/track" className={`${styles.link} text-foreground hover:text-primary transition`}>Track Order</Link>
          <Link href="/contact" className={`${styles.link} text-foreground hover:text-primary transition`}>Contact</Link>
          
          <Link href="/book" className="btn btn-primary px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition">
            Book Order
          </Link>
        </nav>
      </div>
    </header>
  );
}
