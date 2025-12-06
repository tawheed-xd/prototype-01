// src/components/BackToTop.jsx
// Place: src/components/BackToTop.jsx (create file)
// Purpose: floating button to scroll back to top (appears after scrolling).
import React, { useEffect, useState } from "react";
import styles from "./BackToTop.module.css";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!visible) return null;

  return (
    <button className={styles.btn} onClick={scrollTop} aria-label="Back to top">
      ↑
    </button>
  );
}
