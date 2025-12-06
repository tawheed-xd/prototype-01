// src/context/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const LOCAL_KEY = "fashion-fyxen-cart-v1";

function readLocal() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? JSON.parse(raw) : { items: [] };
  } catch {
    return { items: [] };
  }
}

function writeLocal(state) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
  } catch (e) {
    // ignore
  }
}

/**
 * CartProvider wraps the app and exposes:
 * - cart: { items: [{id, title, price, qty, img, options}] }
 * - addItem(product, opts = {qty:1, size, color})
 * - removeItem(key) // key is unique id for the cart item
 * - updateQty(key, qty)
 * - clearCart()
 * - open/close/toggleCart()
 */
export function CartProvider({ children }) {
  const [state, setState] = useState(() => readLocal());
  const [open, setOpen] = useState(false);

  useEffect(() => {
    writeLocal(state);
  }, [state]);

  // helper to create unique cart key (product id + selected options)
  function makeKey(product, opts = {}) {
    const o = { size: opts.size ?? "", color: opts.color ?? "" };
    return `${product.id}::${o.size}::${o.color}`;
  }

  function addItem(product, opts = {}) {
    const qty = opts.qty ? Number(opts.qty) : 1;
    const key = makeKey(product, opts);

    setState((prev) => {
      const items = [...prev.items];
      const existing = items.find((it) => it.key === key);
      if (existing) {
        existing.qty = Math.max(1, existing.qty + qty);
      } else {
        items.push({
  key,
  id: product.id,
  title: product.title,
  price: product.longPrice ?? Number(String(product.price || "0").replace(/[^\d]/g, "")),
  displayPrice: product.price,
  img: product.img,
  qty,
  options: { size: opts.size ?? null, color: opts.color ?? null },
});
      }
      const next = { ...prev, items };
      return next;
    });
    setOpen(true); // open cart drawer on add
  }

  function removeItem(key) {
    setState((prev) => {
      const items = prev.items.filter((it) => it.key !== key);
      return { ...prev, items };
    });
  }

  function updateQty(key, qty) {
    setState((prev) => {
      const items = prev.items.map((it) => (it.key === key ? { ...it, qty: Math.max(1, Number(qty) || 1) } : it));
      return { ...prev, items };
    });
  }

  function clearCart() {
    setState({ items: [] });
  }

  function subtotal() {
    return state.items.reduce((s, it) => s + (Number(it.price || 0) * Number(it.qty || 0)), 0);
  }

  function itemCount() {
    return state.items.reduce((s, it) => s + Number(it.qty || 0), 0);
  }

  const value = {
    cart: state,
    addItem,
    removeItem,
    updateQty,
    clearCart,
    subtotal,
    itemCount,
    open,
    setOpen,
    toggle: () => setOpen((v) => !v),
    openCart: () => setOpen(true),
    closeCart: () => setOpen(false),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
