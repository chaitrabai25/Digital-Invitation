/**
 * Formats a Date object into ICS UTC timestamp: YYYYMMDDTHHMMSSZ
 */
function toICSDate(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

/**
 * Escapes special ICS text characters per RFC 5545.
 */
function escapeICS(text = '') {
  return String(text)
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/**
 * Attempts to parse an event's date + time string (e.g. "Sunday, 14 February 2027" + "09:45 AM to 10:30 AM"),
 * falling back to muhurthamISO or current date if unparseable.
 */
function resolveEventDates(event, muhurthamISO) {
  const fallbackStart = muhurthamISO ? new Date(muhurthamISO) : new Date();
  const validFallback = Number.isNaN(fallbackStart.getTime())
    ? new Date()
    : fallbackStart;

  if (event.featured && muhurthamISO) {
    const start = validFallback;
    const end = new Date(start.getTime() + 90 * 60 * 1000);
    return { start, end };
  }

  // Strip weekday prefix like "Friday, " for clean Date.parse
  const cleanedDate = String(event.date || '').replace(/^[A-Za-z]+,\s*/, '');
  const timeMatch = String(event.time || '').match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);

  const baseDate = new Date(cleanedDate);
  if (!Number.isNaN(baseDate.getTime())) {
    if (timeMatch) {
      let hours = parseInt(timeMatch[1], 10);
      const minutes = parseInt(timeMatch[2], 10);
      const meridiem = (timeMatch[3] || '').toUpperCase();
      if (meridiem === 'PM' && hours < 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;
      baseDate.setHours(hours, minutes, 0, 0);
    } else {
      baseDate.setHours(10, 0, 0, 0);
    }
    const end = new Date(baseDate.getTime() + 2 * 60 * 60 * 1000);
    return { start: baseDate, end };
  }

  return {
    start: validFallback,
    end: new Date(validFallback.getTime() + 2 * 60 * 60 * 1000),
  };
}

/**
 * Generates and downloads a valid .ics calendar file for a wedding ceremony.
 */
export function downloadEventICS(event, coupleTitle, muhurthamISO) {
  const { start, end } = resolveEventDates(event, muhurthamISO);
  const now = new Date();
  const uid = `${event.id || 'wedding-event'}-${start.getTime()}@royal-invitation`;

  const summary = `${coupleTitle} — ${event.title}`;
  const description = [
    `${event.title} for ${coupleTitle}`,
    event.date ? `Date: ${event.date}` : '',
    event.time ? `Time: ${event.time}` : '',
    event.dressCode ? `Dress Code: ${event.dressCode}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Royal South Indian Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${toICSDate(now)}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${escapeICS(summary)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(event.venue || '')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const icsContent = lines.join('\r\n');
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeSlug = String(event.title || 'event')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-');

  link.href = url;
  link.download = `${safeSlug}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
