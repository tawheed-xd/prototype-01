// src/components/Testimonials/Testimonials.jsx
import React from "react";
import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";

const sample = [
  { id: 1, name: "Ananya S.", quote: "The tailoring and fabric are immaculate — feels premium.", title: "Customer" },
  { id: 2, name: "Rohit M.", quote: "The minimal aesthetic and fit are unmatched. Highly recommend.", title: "Customer" },
  { id: 3, name: "Priya K.", quote: "Packaging and service were top-notch — true luxury experience.", title: "Customer" },
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2>What people say</h2>
          <p className="text-muted">Real feedback from customers who love the fit and feel.</p>
        </div>

        <div className={styles.grid}>
          {sample.map((t, i) => (
            <motion.blockquote
              key={t.id}
              className={styles.card}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
            >
              <p className={styles.quote}>"{t.quote}"</p>
              <footer className={styles.meta}>
                <strong>{t.name}</strong>
                <span className={styles.title}>{t.title}</span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
