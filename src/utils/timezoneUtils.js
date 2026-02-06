import { fromZonedTime, toZonedTime, formatInTimeZone } from 'date-fns-tz';
import { format } from 'date-fns';

// Convert a local time (in a specific timezone) to a UTC Date.
// Example: localToUtc('2026-02-10', 540, 'America/New_York')
//   9:00 AM EST -> 2026-02-10T14:00:00Z (UTC)
export function localToUtc(dateStr, minuteOfDay, timezone) {
  const hours = Math.floor(minuteOfDay / 60);
  const minutes = minuteOfDay % 60;
  const localStr = `${dateStr}T${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`;
  return fromZonedTime(localStr, timezone);
}

// Convert a UTC Date to local time in a specific timezone.
// Returns the date string, minute of day, and formatted time.
export function utcToLocal(utcDate, timezone) {
  const zoned = toZonedTime(new Date(utcDate), timezone);
  return {
    date: format(zoned, 'yyyy-MM-dd'),
    minute: zoned.getHours() * 60 + zoned.getMinutes(),
    formatted: formatInTimeZone(new Date(utcDate), timezone, 'HH:mm'),
  };
}

// Get the user's local timezone automatically
export function detectTimezone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    return 'America/New_York'; // fallback
  }
}

// Format a timezone for display (e.g., "EST" or "UTC-5")
export function formatTimezoneShort(timezone) {
  try {
    const now = new Date();
    return formatInTimeZone(now, timezone, 'zzz');
  } catch {
    return timezone;
  }
}
