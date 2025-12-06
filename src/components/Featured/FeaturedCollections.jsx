// src/components/Featured/FeaturedCollections.jsx
import React from "react";
import { motion } from "framer-motion";
import ProductCard from "../ProductCard";
import styles from "./FeaturedCollections.module.css";

/**
 * FeaturedCollections
 * Props: optionally pass an array of products; fallback to sample data below.
 */
const sampleProducts = [
  { id: 1, title: "The Minimal Coat", price: "₹12,999", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80" },
  { id: 2, title: "Silk Slip Dress", price: "₹8,499", img: "https://images.unsplash.com/photo-1520975918318-3d8a5a1fa58e?auto=format&fit=crop&w=1200&q=80" },
  { id: 3, title: "Tailored Blazer", price: "₹10,499", img: "https://images.unsplash.com/photo-1520975918318-3d8a5a1fa58e?auto=format&fit=crop&w=1200&q=80" },
];

export default function FeaturedCollections({ products = sampleProducts }) {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2>Featured Collections</h2>
          <p className="text-muted">Curated picks — minimal, premium, versatile.</p>
        </div>

        <motion.div
          className={styles.grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {},
          }}
        >
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              className={styles.cardWrap}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
