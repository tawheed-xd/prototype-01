// src/components/Button.jsx
import React from "react";
import styles from "./Button.module.css";

/**
 * <Button variant="primary|ghost" onClick={...}>Label</Button>
 */
export default function Button({ children, variant = "primary", ...props }) {
  const cls = `${styles.btn} ${variant === "ghost" ? styles.ghost : styles.primary}`;
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  );
}
