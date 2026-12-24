import React, { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'events', label: 'Events' },
  { id: 'venue', label: 'Venue' },
  { id: 'photos', label: 'Story' },
  { id: 'rsvp', label: 'RSVP' },
];

export default function FloatingNav({ visible }) {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (!visible) return undefined;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMarker) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visible]);

  if (!visible) return null;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  return (
    <nav className="floating-nav" aria-label="Invitation sections">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`floating-nav__item ${
            activeSection === item.id ? 'floating-nav__item--active' : ''
          }`}
          onClick={() => scrollTo(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
