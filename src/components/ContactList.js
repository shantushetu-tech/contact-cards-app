/* =========================================
   ContactList.js — List / Grid Component
   Renders the search bar + all contact cards
   ========================================= */

import React from 'react';
import ContactCard from './ContactCard';
import './ContactList.css';

/* ── Search icon SVG ── */
const SearchIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none"
    stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="7" cy="7" r="4.5" />
    <path d="M10.5 10.5l3 3" />
  </svg>
);

/* ── Empty state ── */
function EmptyState({ isSearching }) {
  return (
    <div className="empty-state" role="status">
      <div className="empty-icon">{isSearching ? '🔍' : '📇'}</div>
      <p className="empty-title">
        {isSearching ? 'No matches found' : 'No contacts yet'}
      </p>
      <p className="empty-desc">
        {isSearching
          ? 'Try searching by a different name or company.'
          : 'Use the form on the left to add your first contact.'}
      </p>
    </div>
  );
}

/* ── Main ContactList component ── */
export default function ContactList({
  contacts,
  totalCount,
  searchQuery,
  onSearchChange,
  onDeleteContact,
}) {
  const hasSearch  = searchQuery.trim().length > 0;
  const hasResults = contacts.length > 0;

  return (
    <div className="contact-list-wrapper">
      {/* ── Search bar ── */}
      <div className="search-bar-wrap" role="search">
        <span className="search-icon-wrap" aria-hidden="true">
          <SearchIcon />
        </span>
        <input
          className="search-input"
          type="text"
          placeholder="Search by name or company…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search contacts"
        />
        {hasSearch && (
          <button
            className="search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            title="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* ── Results label ── */}
      {hasSearch && (
        <p className="results-label" aria-live="polite">
          {contacts.length} result{contacts.length !== 1 ? 's' : ''} for
          <strong> "{searchQuery}"</strong>
        </p>
      )}
      {!hasSearch && totalCount > 0 && (
        <p className="results-label">
          All contacts
        </p>
      )}

      {/* ── Card grid or empty state ── */}
      {hasResults ? (
        <div className="contact-grid" role="list">
          {contacts.map((contact) => (
            <div key={contact.id} role="listitem">
              <ContactCard
                contact={contact}
                onDelete={onDeleteContact}
              />
            </div>
          ))}
        </div>
      ) : (
        <EmptyState isSearching={hasSearch} />
      )}
    </div>
  );
}