/* =========================================
   ContactCard.js — Reusable Card Component
   Displays one contact's information
   ========================================= */

import React from 'react';
import './ContactCard.css';

/* ── Helper: extract initials from a full name ── */
function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

/* ── Avatar: photo or colored initials fallback ── */
function Avatar({ contact }) {
  if (contact.avatarUrl) {
    return (
      <img
        src={contact.avatarUrl}
        alt={contact.name}
        className="card-avatar card-avatar--img"
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    );
  }
  return (
    <div
      className="card-avatar card-avatar--initials"
      style={{ background: contact.avatarColor }}
    >
      {getInitials(contact.name)}
    </div>
  );
}

/* ── Inline SVG icons ── */
const PhoneIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none"
    stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M3 2.5A1.5 1.5 0 014.5 1h.878l1.035 2.586a.75.75 0 01-.18.85l-.772.772a8.5 8.5 0 004.33 4.33l.773-.771a.75.75 0 01.85-.18L14 9.622v.878A1.5 1.5 0 0112.5 12C7.253 12 3 7.747 3 2.5z"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none"
    stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="2" y="4" width="12" height="9" rx="1.5"/>
    <path d="M2 5.5l6 4 6-4"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none"
    stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M3 4h10M6 4V2.5a.5.5 0 01.5-.5h3a.5.5 0 01.5.5V4M5 4l.5 9h5L11 4"/>
  </svg>
);

/* ── Main ContactCard component ── */
export default function ContactCard({ contact, onDelete }) {
  return (
    <article className="contact-card" aria-label={`Contact card for ${contact.name}`}>
      {/* ── Delete button (visible on hover) ── */}
      <button
        className="card-delete-btn"
        onClick={() => onDelete(contact.id)}
        title={`Remove ${contact.name}`}
        aria-label={`Remove ${contact.name}`}
      >
        <TrashIcon />
      </button>

      {/* ── Card Header: avatar + name/title ── */}
      <div className="card-header">
        <Avatar contact={contact} />
        <div className="card-identity">
          <h3 className="card-name">{contact.name}</h3>
          {(contact.title || contact.company) && (
            <p className="card-role">
              {contact.title}
              {contact.title && contact.company && ' · '}
              {contact.company}
            </p>
          )}
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="card-divider" />

      {/* ── Contact details ── */}
      <div className="card-details">
        {contact.phone && (
          <div className="card-detail-row">
            <PhoneIcon />
            <span>{contact.phone}</span>
          </div>
        )}
        {contact.email && (
          <div className="card-detail-row">
            <EmailIcon />
            <a href={`mailto:${contact.email}`} className="card-link">
              {contact.email}
            </a>
          </div>
        )}
      </div>

      {/* ── Bio ── */}
      {contact.bio && (
        <p className="card-bio">{contact.bio}</p>
      )}

      {/* ── Color accent bar ── */}
      <div
        className="card-accent-bar"
        style={{ background: contact.avatarColor }}
      />
    </article>
  );
}