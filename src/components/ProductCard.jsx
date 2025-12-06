import React from "react";
import { motion } from "framer-motion";
import styles from "./ProductCard.module.css";
import { shouldReduceMotion } from "../utils/motion";

/**
 * ProductCard - accessible and animated
 * Props: { product: { id, title, price, img } }
 */
export default function ProductCard({ product }) {
  const reduce = shouldReduceMotion();

  function openQuickView() {
    // placeholder - replace with modal later
    alert(`${product.title} — quick view (implement modal later)`);
  }

  function handleKey(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openQuickView();
    }
  }

  return (
    <motion.article
      className={styles.card}
      tabIndex={0}
      role="button"
      onClick={openQuickView}
      onKeyDown={handleKey}
      whileHover={reduce ? {} : { translateY: -8, boxShadow: "0 18px 40px rgba(0,0,0,0.08)" }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
      aria-label={`${product.title} — ${product.price}`}
    >
      <div className={styles.media}>
        <motion.img
          src={product.img}
          alt={product.title}
          className={styles.image}
          whileHover={reduce ? {} : { scale: 1.03 }}
          transition={{ duration: 0.35 }}
          loading="lazy"
        />
      </div>

      <div className={styles.meta}>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.row}>
          <span className={styles.price}>{product.price}</span>
          <button
            className={styles.quick}
            onClick={(e) => {
              e.stopPropagation();
              openQuickView();
            }}
            onKeyDown={(e) => e.stopPropagation()}
            aria-label={`Quick view ${product.title}`}
          >
            Quick view
          </button>
        </div>
      </div>
    </motion.article>
  );
}