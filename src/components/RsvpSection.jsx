import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

export default function RsvpSection({ rsvp, coupleTitle }) {
  const [ref, isVisible] = useReveal();
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState('Joyfully accepts');
  const [guestCount, setGuestCount] = useState('2');
  const [foodPref, setFoodPref] = useState('No preference');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    if (!trimmedName) {
      setError('Please enter your name before sending your RSVP.');
      return;
    }

    const numericCount = parseInt(guestCount, 10);
    if (
      attendance !== 'Regretfully declines' &&
      (Number.isNaN(numericCount) || numericCount < 1)
    ) {
      setError('Please enter a valid number of guests (at least 1).');
      return;
    }

    setError('');

    const sanitizedPhone = String(rsvp.whatsappNumber || '').replace(/[^\d]/g, '');
    const summaryLines = [
      `Namaste! Wedding RSVP for ${coupleTitle}`,
      `Name: ${trimmedName}`,
      `Response: ${attendance}`,
      attendance !== 'Regretfully declines'
        ? `Guests: ${numericCount}`
        : null,
      foodPref && foodPref !== 'No preference'
        ? `Food Preference: ${foodPref}`
        : null,
      message.trim() ? `Message: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(
      summaryLines
    )}`;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="rsvp" className="band" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <p className="section-kicker">Kindly Respond</p>
        <h2 className="section-title">RSVP &amp; Wishes</h2>
        <p className="section-subtitle">
          Your presence and blessings mean the world to our families
        </p>

        <form className="rsvp-card" onSubmit={handleSubmit} noValidate>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="rsvp-name">
              Your Name
            </label>
            <input
              id="rsvp-name"
              type="text"
              className="form-control"
              placeholder="e.g., Ramesh & Family"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rsvp-attendance">
              Will you join us?
            </label>
            <select
              id="rsvp-attendance"
              className="form-control"
              value={attendance}
              onChange={(e) => setAttendance(e.target.value)}
            >
              <option value="Joyfully accepts">Joyfully accepts</option>
              <option value="Regretfully declines">Regretfully declines</option>
              <option value="Will confirm soon">Will confirm soon</option>
            </select>
          </div>

          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label" htmlFor="rsvp-guests">
                Number of Guests
              </label>
              <input
                id="rsvp-guests"
                type="number"
                min="1"
                max="20"
                className="form-control"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                disabled={attendance === 'Regretfully declines'}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="rsvp-food">
                Food Preference
              </label>
              <select
                id="rsvp-food"
                className="form-control"
                value={foodPref}
                onChange={(e) => setFoodPref(e.target.value)}
              >
                <option value="No preference">No preference</option>
                <option value="Pure Vegetarian">Pure Vegetarian</option>
                <option value="Jain Vegetarian">Jain Vegetarian</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="rsvp-message">
              A Message for the Couple
            </label>
            <textarea
              id="rsvp-message"
              rows="3"
              className="form-control"
              placeholder="Share your blessings and warm wishes..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            Send RSVP on WhatsApp
          </button>

          {rsvp.deadline && (
            <p className="rsvp-deadline">
              Kindly confirm by <strong>{rsvp.deadline}</strong>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
