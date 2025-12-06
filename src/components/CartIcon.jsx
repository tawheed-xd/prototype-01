// src/components/CartIcon.jsx
import React from "react";
import styles from "./CartIcon.module.css";
import { useCart } from "../context/CartContext";

/**
 * CartIcon - shows item count badge and opens cart drawer when clicked.
 * Place this in your Navbar actions area.
 */
export default function CartIcon() {
  const { itemCount, openCart } = useCart();
  const count = itemCount();

  return (
    <button className={styles.btn} onClick={openCart} aria-label="Open cart">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M3 3h2l.4 2M7 13h10l3-8H6.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="20" r="1" fill="currentColor"/><circle cx="18" cy="20" r="1" fill="currentColor"/>
      </svg>
      {count > 0 && <span className={styles.badge}>{count}</span>}
    </button>
  );
}
