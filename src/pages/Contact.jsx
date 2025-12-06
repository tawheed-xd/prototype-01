// src/pages/Contact.jsx
// Place: src/pages/Contact.jsx
// Purpose: Contact page with front-end form (no backend)
import React, { useState } from "react";
import styles from "./Contact.module.css";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");

  function handleChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    if (!form.name || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message) {
      setErr("Please fill out all fields with a valid email.");
      return;
    }
    setOk(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setOk(false), 2500);
  }

  return (
    <section className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1>Contact</h1>
          <p className="text-muted">Questions about orders, collaborations, or press? Get in touch.</p>
        </header>

        <div className={styles.grid}>
          <form className={styles.form} onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} />
            </label>

            <label>
              Email
              <input name="email" value={form.email} onChange={handleChange} />
            </label>

            <label>
              Message
              <textarea name="message" value={form.message} onChange={handleChange} rows="6" />
            </label>

            {err && <p className={styles.err}>{err}</p>}
            {ok && <p className={styles.ok}>Message sent (mock)! We’ll reply soon.</p>}

            <button className="btn" type="submit">Send message</button>
          </form>

          <aside className={styles.info}>
            <h3>Contact details</h3>
            <p className="text-muted">Email: hello@fashionfyxen.com</p>
            <p className="text-muted">Phone: +91 98765 43210</p>

            <h4>Wholesale / Press</h4>
            <p className="text-muted">For wholesale or press inquiries, please email partnerships@fashionfyxen.com</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
