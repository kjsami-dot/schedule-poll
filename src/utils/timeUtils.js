import {
  startOfWeek,
  addDays,
  format,
  startOfMonth,
  endOfMonth,
  getDay,
  addWeeks,
  subWeeks,
  addMonths,
  subMonths,
  isSameDay,
  isSameMonth,
} from 'date-fns';

// Generate hour labels for the left side of the calendar
// slotDuration = 30 gives 48 labels, slotDuration = 60 gives 24 labels
export function generateTimeSlots(slotDuration = 60) {
  const slots = [];
  for (let minutes = 0; minutes < 24 * 60; minutes += slotDuration) {
    slots.push({
      minutes, // total minutes from midnight (0, 30, 60, 90, ...)
      label: formatMinutes(minutes),
    });
  }
  return slots;
}

// Get 7 dates for the current week (Monday start)
export function getWeekDays(centerDate) {
  const weekStart = startOfWeek(new Date(centerDate), { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
}

// Get all days in a month grid (includes padding from prev/next month)
export function getMonthGrid(centerDate) {
  const date = new Date(centerDate);
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);

  // Find the Monday before or on the month start
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });

  // Build 6 weeks of days (42 days) to fill the grid
  const days = [];
  for (let i = 0; i < 42; i++) {
    const day = addDays(gridStart, i);
    days.push({
      date: day,
      isCurrentMonth: isSameMonth(day, date),
      isToday: isSameDay(day, new Date()),
    });
  }
  return days;
}

// Format a date for the week header (e.g., "Mon 2/10")
export function formatDayHeader(date) {
  return format(date, 'EEE M/d');
}

// Format a date as YYYY-MM-DD string (used as a key)
export function formatDateKey(date) {
  return format(date, 'yyyy-MM-dd');
}

// Format a month header (e.g., "February 2026")
export function formatMonthHeader(date) {
  return format(new Date(date), 'MMMM yyyy');
}

// Format minutes as 12-hour time (e.g., 12:00 AM, 9:30 AM, 2:00 PM)
export function formatMinutes(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const period = h < 12 ? 'AM' : 'PM';
  const hour12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  const minStr = String(m).padStart(2, '0');
  return `${hour12}:${minStr} ${period}`;
}

// Navigate to next/previous week
export function nextWeek(date) {
  return addWeeks(new Date(date), 1).toISOString();
}
export function prevWeek(date) {
  return subWeeks(new Date(date), 1).toISOString();
}

// Navigate to next/previous month
export function nextMonth(date) {
  return addMonths(new Date(date), 1).toISOString();
}
export function prevMonth(date) {
  return subMonths(new Date(date), 1).toISOString();
}
