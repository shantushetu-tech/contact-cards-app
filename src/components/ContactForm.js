/* =========================================
   ContactForm.js — Form Component
   Handles all input fields + validation + submit
   ========================================= */

import React, { useState } from 'react';
import { AVATAR_COLORS } from '../constants';
import './ContactForm.css';

/* ── Empty form shape ── */
const EMPTY_FORM = {
  name:        '',
  title:       '',
  company:     '',
  phone:       '',
  email:       '',
  bio:         '',
  avatarUrl:   '',
  avatarColor: AVATAR_COLORS[0],
};

export default function ContactForm({ onAddContact }) {
  const [form, setForm]     = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  /* ── Generic field updater ── */
  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    /* Clear error on edit */
    if (errors[key]) setErrors((e) => ({ ...e, [key]: false }));
  };

  /* ── Validation ── */
  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name  = 'Full name is required.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Enter a valid email address.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ── Submit handler ── */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onAddContact({ ...form });
    setForm(EMPTY_FORM);
    setErrors({});
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">Add Contact</h2>

      {/* Full Name */}
      <div className={`form-group ${errors.name ? 'form-group--error' : ''}`}>
        <label className="form-label" htmlFor="name">Full Name *</label>
        <input
          id="name"
          className="form-input"
          type="text"
          placeholder="e.g. Maya Okafor"
          value={form.name}
          onChange={(e) => setField('name', e.target.value)}
          autoComplete="off"
        />
        {errors.name && <span className="form-error">{errors.name}</span>}
      </div>

      {/* Job Title + Company — 2 columns */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="title">Job Title</label>
          <input
            id="title"
            className="form-input"
            type="text"
            placeholder="Product Designer"
            value={form.title}
            onChange={(e) => setField('title', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="company">Company</label>
          <input
            id="company"
            className="form-input"
            type="text"
            placeholder="Figma"
            value={form.company}
            onChange={(e) => setField('company', e.target.value)}
          />
        </div>
      </div>

      {/* Phone + Email — 2 columns */}
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="phone">Phone</label>
          <input
            id="phone"
            className="form-input"
            type="tel"
            placeholder="+1 415 555 0182"
            value={form.phone}
            onChange={(e) => setField('phone', e.target.value)}
          />
        </div>
        <div className={`form-group ${errors.email ? 'form-group--error' : ''}`}>
          <label className="form-label" htmlFor="email">Email</label>
          <input
            id="email"
            className="form-input"
            type="email"
            placeholder="maya@figma.com"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      {/* Bio */}
      <div className="form-group">
        <label className="form-label" htmlFor="bio">Short Bio</label>
        <textarea
          id="bio"
          className="form-input form-textarea"
          placeholder="A brief description about this contact…"
          value={form.bio}
          onChange={(e) => setField('bio', e.target.value)}
          rows={3}
        />
      </div>

      {/* Avatar URL */}
      <div className="form-group">
        <label className="form-label" htmlFor="avatarUrl">
          Avatar Image URL <span className="form-label-optional">(optional)</span>
        </label>
        <input
          id="avatarUrl"
          className="form-input"
          type="url"
          placeholder="https://example.com/photo.jpg"
          value={form.avatarUrl}
          onChange={(e) => setField('avatarUrl', e.target.value)}
        />
      </div>

      {/* Avatar Color Picker */}
      <div className="form-group">
        <label className="form-label">Avatar Color</label>
        <div className="color-picker">
          {AVATAR_COLORS.map((color) => (
            <button
              key={color}
              type="button"
              className={`color-swatch ${form.avatarColor === color ? 'color-swatch--active' : ''}`}
              style={{ background: color }}
              onClick={() => setField('avatarColor', color)}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
      </div>

      {/* Submit */}
      <button type="submit" className="submit-btn">
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none"
          stroke="currentColor" strokeWidth="2.2">
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 5v6M5 8h6" />
        </svg>
        Add Contact
      </button>
    </form>
  );
}