// src/pages/About.jsx
// Place: src/pages/About.jsx
// Purpose: About / Brand story page
import React from "react";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1>About Fashion Fyxen</h1>
          <p className="text-muted">Modern minimal fashion crafted with attention to detail.</p>
        </div>

        <div className={styles.content}>
          <div className={styles.story}>
            <h2>Our story</h2>
            <p>
              Fashion Fyxen was founded to bring premium minimal style to everyday
              wardrobes. We focus on fine materials, precise tailoring, and timeless silhouettes
              so our pieces can be worn for years.
            </p>

            <p>
              Every collection is thoughtfully designed, balancing modern lines with wearable comfort.
              We source materials responsibly and work with local artisans to produce small-batch collections.
            </p>
          </div>

          <aside className={styles.values}>
            <h3>Our values</h3>
            <ul>
              <li>Quality: Durable fabrics and careful tailoring</li>
              <li>Simplicity: Minimal design, maximum versatility</li>
              <li>Responsibility: Thoughtful sourcing and packaging</li>
            </ul>
          </aside>
        </div>

        <div className={styles.team}>
          <h3>Meet the team</h3>
          <div className={styles.grid}>
            <div className={styles.person}>
              <div className={styles.avatar} />
              <h4>Rhea M.</h4>
              <p className="text-muted">Creative Director</p>
            </div>
            <div className={styles.person}>
              <div className={styles.avatar} />
              <h4>Adil S.</h4>
              <p className="text-muted">Head of Production</p>
            </div>
            <div className={styles.person}>
              <div className={styles.avatar} />
              <h4>Neha P.</h4>
              <p className="text-muted">Customer Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
