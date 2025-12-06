// src/pages/Shop.jsx
// Place: src/pages/Shop.jsx
// Purpose: Shop page showing grid of products and quick links to product detail pages.
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import styles from "./Shop.module.css";

export default function Shop() {
  return (
    <section className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <div>
            <h1>Shop</h1>
            <p className="text-muted">Browse our curated collection. Click any item to view details.</p>
          </div>
          <div className={styles.controls}>
            <select aria-label="Sort products" className={styles.select}>
              <option value="new">Newest</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
            </select>
          </div>
        </header>

        <div className={styles.grid}>
          {products.map((p) => (
            <div key={p.id} className={styles.cardWrap}>
              {/* Clicking the ProductCard opens quick view (alert for now).
                  Provide a NavLink to product detail as well: */}
              <Link to={`/product/${p.id}`} className={styles.cardLink} aria-label={`View ${p.title}`}>
                <ProductCard product={p} />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
