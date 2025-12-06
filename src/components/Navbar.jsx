// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";
import CartIcon from "./CartIcon";

/**
 * Responsive Navbar with CartIcon
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 880) setOpen(false);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const linkClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <nav className={styles.nav} role="navigation" aria-label="Main navigation">
      <div className={styles.container}>
        <div className={styles.left}>
          <Link to="/" className={styles.logo} aria-label="Fashion Fyxen home">
            <span className={styles.logoSerif}>Fashion</span>
            <span className={styles.logoSans}>Fyxen</span>
          </Link>
        </div>

        <div className={`${styles.links} ${open ? styles.open : ""}`} aria-hidden={!open && window.innerWidth <= 880}>
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/shop" className={linkClass} onClick={() => setOpen(false)}>Shop</NavLink>
          <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>About</NavLink>
          <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>Contact</NavLink>

          <div className={styles.actions}>
            <Link to="/shop" className={styles.cta} onClick={() => setOpen(false)}>Shop Now</Link>
            {/* Cart icon shown inline in the actions area */}
            <CartIcon />
          </div>
        </div>

        <button
          className={styles.hamburger}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path className={open ? styles.barTopOpen : styles.barTop} d="M3 6h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path className={open ? styles.barMiddleOpen : styles.barMiddle} d="M3 12h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <path className={open ? styles.barBottomOpen : styles.barBottom} d="M3 18h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
