// src/components/CartDrawer.jsx
import React from "react";
import styles from "./CartDrawer.module.css";
import { useCart } from "../context/CartContext";

/**
 * CartDrawer: slide-in from right. Uses cart context for data and actions.
 * Mount this at top-level (MainLayout) so it's always available.
 */
export default function CartDrawer() {
  const { cart, removeItem, updateQty, subtotal, open, closeCart, clearCart } = useCart();

  return (
    <aside className={`${styles.drawer} ${open ? styles.open : ""}`} aria-hidden={!open}>
      <div className={styles.header}>
        <h3>Your cart</h3>
        <button className={styles.close} onClick={closeCart} aria-label="Close cart">✕</button>
      </div>

      <div className={styles.content}>
        {cart.items.length === 0 ? (
          <div className={styles.empty}>Your cart is empty.</div>
        ) : (
          cart.items.map((it) => (
            <div key={it.key} className={styles.item}>
              <img src={it.img} alt={it.title} className={styles.thumb} />
              <div className={styles.meta}>
                <div className={styles.title}>{it.title}</div>
                <div className={styles.opts}>{it.options.size ? it.options.size : ""}{it.options.color ? ` • ${it.options.color}` : ""}</div>
                <div className={styles.row}>
                  <div className={styles.qty}>
                    <button onClick={() => updateQty(it.key, Math.max(1, it.qty - 1))} aria-label="Decrease">−</button>
                    <input value={it.qty} readOnly />
                    <button onClick={() => updateQty(it.key, it.qty + 1)} aria-label="Increase">+</button>
                  </div>
                  <div className={styles.price}>₹{(it.price * it.qty).toLocaleString()}</div>
                </div>
              </div>
              <button className={styles.remove} onClick={() => removeItem(it.key)} aria-label="Remove item">Remove</button>
            </div>
          ))
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.total}>
          <div>Subtotal</div>
          <div className={styles.amount}>₹{subtotal().toLocaleString()}</div>
        </div>
        <div className={styles.actions}>
          <button className="btn btn--ghost" onClick={clearCart}>Clear</button>
          <button className="btn" onClick={() => alert("Checkout (mock) - implement payment flow")}>Checkout</button>
        </div>
      </div>
    </aside>
  );
}
