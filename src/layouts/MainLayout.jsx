// src/layouts/MainLayout.jsx
import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";
import CartDrawer from "../components/CartDrawer";
import styles from "./MainLayout.module.css";

export default function MainLayout({ children }) {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={`${styles.main} container`}>
        {children}
      </main>

      <Footer />

      <BackToTop />
      <CartDrawer />
    </div>
  );
}
