// src/components/Newsletter/Newsletter.jsx
// Place: src/components/Newsletter/Newsletter.jsx (replace or create)
// Note: This version has id="newsletter" so Hero's Subscribe scroll target works.
import React, { useState } from "react";
import styles from "./Newsletter.module.css";
import { motion } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErr("Please enter a valid email.");
      return;
    }
    setOk(true);
    setEmail("");
    setTimeout(() => setOk(false), 2500);
  }

  return (
    <section id="newsletter" className={styles.section}>
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.left}>
            <h3>Join our newsletter</h3>
            <p className="text-muted">Be first to know about new drops and exclusive offers.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <input
              className={styles.input}
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button className={styles.btn} type="submit">{ok ? "Subscribed" : "Subscribe"}</button>
          </form>

          {err && <motion.p className={styles.error} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{err}</motion.p>}
        </div>
      </div>
    </section>
  );
}
