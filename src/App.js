/* =========================================
   App.js — Root Component
   Manages global contacts state & layout
   ========================================= */

import React, { useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

/* ── Default seed data so the grid isn't empty on first load ── */
const INITIAL_CONTACTS = [
  {
    id: 1,
    name: 'Maya Okafor',
    title: 'Senior Product Designer',
    company: 'Figma',
    phone: '+1 (415) 555-0182',
    email: 'maya@figma.com',
    bio: 'Crafting interfaces that feel inevitable. 8 years turning complex problems into delightful products.',
    avatarUrl: '',
    avatarColor: '#e8c547',
  },
  {
    id: 2,
    name: 'Rafi Mendes',
    title: 'Staff Engineer',
    company: 'Stripe',
    phone: '+1 (646) 555-0194',
    email: 'rafi@stripe.com',
    bio: 'Building payment infrastructure that moves billions. Obsessed with reliability and distributed systems.',
    avatarUrl: '',
    avatarColor: '#5ae0a0',
  },
  {
    id: 3,
    name: 'Leila Nakamura',
    title: 'Growth Lead',
    company: 'Linear',
    phone: '+1 (312) 555-0167',
    email: 'leila@linear.app',
    bio: 'Scaling B2B SaaS from 0 to enterprise. Former founder, loves data-driven storytelling.',
    avatarUrl: '',
    avatarColor: '#a78bfa',
  },
];

/* ── Accent color palette for new contacts ── */
export default function App() {
  /* ── Core state: array of contact objects ── */
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);

  /* ── Search query — lifted here so header can show count ── */
  const [searchQuery, setSearchQuery] = useState('');

  /* ── Toast notification state ── */
  const [toast, setToast] = useState(null);

  /* ── Add a new contact (called by ContactForm on submit) ── */
  const handleAddContact = (newContact) => {
    setContacts((prev) => [{ ...newContact, id: Date.now() }, ...prev]);
    showToast(`${newContact.name} added successfully!`, 'success');
  };

  /* ── Delete a contact by id ── */
  const handleDeleteContact = (id) => {
    const removed = contacts.find((c) => c.id === id);
    setContacts((prev) => prev.filter((c) => c.id !== id));
    if (removed) showToast(`${removed.name} removed.`, 'info');
  };

  /* ── Brief toast helper ── */
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 2400);
  };

  /* ── Derived: contacts filtered by search term ── */
  const filteredContacts = contacts.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q)
    );
  });

  return (
    <div className="app">
      {/* ── Top Navigation Bar ── */}
      <header className="app-header">
        <div className="header-brand">
          <span className="brand-dot" />
          <h1 className="brand-name">Cardex</h1>
        </div>
        <span className="header-meta">
          {contacts.length} contact{contacts.length !== 1 ? 's' : ''}
        </span>
      </header>

      {/* ── Main Content: Form sidebar + Card grid ── */}
      <main className="app-body">
        {/* LEFT: Add contact form */}
        <aside className="form-panel">
          <ContactForm onAddContact={handleAddContact} />
        </aside>

        {/* RIGHT: Search + Card grid */}
        <section className="list-panel">
          <ContactList
            contacts={filteredContacts}
            totalCount={contacts.length}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onDeleteContact={handleDeleteContact}
          />
        </section>
      </main>

      {/* ── Toast Notification ── */}
      {toast && (
        <div className={`toast toast--${toast.type}`}>
          <span className="toast-dot" />
          {toast.message}
        </div>
      )}
    </div>
  );
}