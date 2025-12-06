// src/pages/Product.jsx
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import products from "../data/products";
import styles from "./Product.module.css";
import { useCart } from "../context/CartContext";

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? "");
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] ?? "");
  const [qty, setQty] = useState(1);
  const { addItem } = useCart();

  if (!product) {
    return (
      <div className="container">
        <h2>Product not found</h2>
        <p className="text-muted">We couldn't find that product.</p>
        <button onClick={() => navigate(-1)} className="btn">Go back</button>
      </div>
    );
  }

  function handleAddToCart() {
    const opts = { size: selectedSize, color: selectedColor, qty: qty || 1 };
    addItem(product, opts);
  }

  return (
    <section className={styles.page}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.media}>
            <img src={product.img} alt={product.title} className={styles.image} loading="lazy" />
          </div>

          <div className={styles.info}>
            <Link to="/shop" className={styles.breadcrumb}>← Back to shop</Link>

            <h1 className={styles.title}>{product.title}</h1>
            <p className={styles.price}>{product.price}</p>
            <p className="text-muted">{product.description}</p>

            <div className={styles.controls}>
              <div className={styles.field}>
                <label className={styles.label}>Size</label>
                <select className={styles.select} value={selectedSize} onChange={(e) => setSelectedSize(e.target.value)}>
                  {product.sizes.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Color</label>
                <select className={styles.select} value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)}>
                  {product.colors.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Quantity</label>
                <input type="number" min="1" value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} className={styles.qty} />
              </div>
            </div>

            <div className={styles.actions}>
              <button className="btn" onClick={handleAddToCart}>Add to cart</button>
              <button className="btn btn--ghost" onClick={() => alert("Wishlist added (mock)")}>Add to wishlist</button>
            </div>

            <div className={styles.extra}>
              <h4>Product details</h4>
              <ul>
                <li>Material: Premium blend (sample)</li>
                <li>Care: Dry clean recommended</li>
                <li>Made in: India</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
