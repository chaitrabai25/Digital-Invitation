import React, { useState, useEffect } from 'react';
import { useReveal } from '../hooks/useReveal';

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function calculateTimeLeft(targetISO) {
  const target = new Date(targetISO).getTime();
  if (Number.isNaN(target)) {
    return { expired: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }

  const diff = target - Date.now();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, mins: 0, secs: 0 };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  return { expired: false, days, hours, mins, secs };
}

function parseDateParts(targetISO) {
  const parsed = new Date(targetISO);
  const d = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  return {
    weekday: WEEKDAY_NAMES[d.getDay()],
    day: String(d.getDate()).padStart(2, '0'),
    month: MONTH_NAMES[d.getMonth()],
    year: d.getFullYear(),
    timeFormatted: d.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}

export default function CountdownSection({
  muhurthamISO,
  displayCity,
  onDateCelebrate,
}) {
  const [ref, isVisible] = useReveal();
  const [plaqueRef, plaqueVisible] = useReveal({ threshold: 0.22 });
  const [showered, setShowered] = useState(false);

  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(muhurthamISO)
  );

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(muhurthamISO));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(muhurthamISO));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [muhurthamISO]);

  const pad = (val) => String(val).padStart(2, '0');
  const dateParts = parseDateParts(muhurthamISO);

  const handlePlaqueTap = (e) => {
    setShowered(true);
    if (onDateCelebrate) {
      onDateCelebrate(e.clientX, e.clientY);
    }
  };

  return (
    <section className="band" ref={ref}>
      <div className={`reveal ${isVisible ? 'reveal--visible' : ''}`}>
        <p className="section-kicker">Save The Sacred Date</p>
        <h2 className="section-title">The Muhurtham</h2>

        {/* Unique Scroll-Revealed Royal Mandala & Ribbon Date Plaque */}
        <div
          id="wedding-date-reveal"
          ref={plaqueRef}
          className={`date-plaque ${
            plaqueVisible ? 'date-plaque--visible' : ''
          }`}
        >
          <button
            type="button"
            className={`date-plaque__card ${
              showered ? 'date-plaque__card--glow' : ''
            }`}
            onClick={handlePlaqueTap}
            aria-label={`Wedding Date ${dateParts.weekday}, ${dateParts.day} ${dateParts.month} ${dateParts.year}`}
          >
            <span className="date-plaque__corner date-plaque__corner--tl" aria-hidden="true">
              &#10048;
            </span>
            <span className="date-plaque__corner date-plaque__corner--tr" aria-hidden="true">
              &#10048;
            </span>
            <span className="date-plaque__corner date-plaque__corner--bl" aria-hidden="true">
              &#10048;
            </span>
            <span className="date-plaque__corner date-plaque__corner--br" aria-hidden="true">
              &#10048;
            </span>

            <span className="date-plaque__ribbon">
              {dateParts.weekday} &bull; {displayCity}
            </span>

            <div className="date-plaque__centerpiece">
              <span className="date-plaque__side">{dateParts.month}</span>
              <span className="date-plaque__medallion">
                <span className="date-plaque__mandala-ring" aria-hidden="true" />
                <span className="date-plaque__day">{dateParts.day}</span>
              </span>
              <span className="date-plaque__side">{dateParts.year}</span>
            </div>

            <div className="date-plaque__footer">
              <span className="date-plaque__muhurtham">
                &#10022; Muhurtham at {dateParts.timeFormatted} &#10022;
              </span>
              <span className="date-plaque__tap">
                {showered ? 'Blossoms & Sparkles Released!' : 'Tap to shower blossoms'}
              </span>
            </div>
          </button>
        </div>

        {/* Live Countdown Arches */}
        {timeLeft.expired ? (
          <div className="countdown-celebration" role="status">
            The celebration has begun!
          </div>
        ) : (
          <div className="countdown-grid" aria-live="polite">
            <div className="countdown-arch">
              <span className="countdown-arch__value">{pad(timeLeft.days)}</span>
              <span className="countdown-arch__label">Days</span>
            </div>
            <div className="countdown-arch">
              <span className="countdown-arch__value">
                {pad(timeLeft.hours)}
              </span>
              <span className="countdown-arch__label">Hours</span>
            </div>
            <div className="countdown-arch">
              <span className="countdown-arch__value">{pad(timeLeft.mins)}</span>
              <span className="countdown-arch__label">Mins</span>
            </div>
            <div className="countdown-arch">
              <span className="countdown-arch__value">{pad(timeLeft.secs)}</span>
              <span className="countdown-arch__label">Secs</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
