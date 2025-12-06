// src/components/Footer.jsx
import React from "react";
import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.brand}>
            <span className={styles.brandSerif}>Fashion</span>
            <span className={styles.brandSans}>Fyxen</span>
          </div>
          <p className={styles.copy}>© {new Date().getFullYear()} Fashion Fyxen. All rights reserved.</p>
        </div>

        <div className={styles.right}>
          <nav className={styles.nav}>
            <Link to="/about" className={styles.link}>About</Link>
            <Link to="/shop" className={styles.link}>Shop</Link>
            <Link to="/contact" className={styles.link}>Contact</Link>
          </nav>

          <div className={styles.social}>
            {/* Placeholder inline SVG icons - replace with real links */}
            <a href="#" aria-label="Instagram" className={styles.icon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.2" /><circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="1.2" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
            </a>
            <a href="#" aria-label="Twitter" className={styles.icon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M20 7.5c-.6.3-1.2.5-1.9.6.7-.4 1.2-1 1.4-1.8-.7.4-1.5.6-2.3.8C16.5 6 15.4 5.5 14.1 5.5c-2 0-3.6 1.8-3.1 3.8-2.6-.1-4.9-1.4-6.5-3.4-.9 1.5-.4 3.4 1 4.4-.5 0-1-.1-1.4-.4 0 1.7 1.1 3.2 2.7 3.6-.5.1-1 .2-1.6.1.5 1.5 2 2.6 3.7 2.6C8.7 20 11 19.1 12.6 17.6c1.6 1.1 3.6 1.7 5.6 1.7 6.7 0 10.4-5.5 10.4-10.4v-.5c.7-.5 1.3-1.1 1.8-1.8-.6.3-1.4.6-2.2.7z" stroke="currentColor" strokeWidth="0.6"/></svg>
            </a>
            <a href="#" aria-label="Pinterest" className={styles.icon}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2C7 2 4 5.5 4 9.6c0 2 .8 3.8 2.3 4.5.2.1.4 0 .5-.2.1-.4.4-1.6.6-2 .1-.4 0-.8-.2-1.3-.6-1.4-1-3.8.5-5.2 1.6-1.5 4.8-1 6.1.3 1 1 1 2.7.2 4-1 1.8-2 3-2 5.3 0 1 .1 2 .6 2.8.1.3.4.5.8.4 4.5-1.9 6.3-7.7 3.9-11.9C18.6 3.6 15.6 2 12 2z" stroke="currentColor" strokeWidth="0.6"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
