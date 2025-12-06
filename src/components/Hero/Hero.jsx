import React from "react";
import { motion } from "framer-motion";
import styles from "./Hero.module.css";
import Button from "../Button";

/**
 * Hero - full component with smooth-scroll Subscribe
 */
export default function Hero() {
  function goToNewsletter() {
    const el = document.getElementById("newsletter");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return (
    <section className={styles.hero}>
      <div className="container">
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.h1
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Elevate Your Style.
          </motion.h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Discover the new era of premium minimal fashion designed to stand
            out effortlessly.
          </motion.p>

          <motion.div
            className={styles.buttons}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button onClick={() => (window.location.href = "/shop")}>
              Explore Collection
            </Button>

            <Button variant="ghost" onClick={goToNewsletter}>
              Subscribe
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}