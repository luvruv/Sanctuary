const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = [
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
const DAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function createSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export function formatShortDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = MONTHS_SHORT[date.getMonth()];
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function formatTime12h(date: Date): string {
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const suffix = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}:${minutes} ${suffix}`;
}

export function formatDateTimeLabel(date: Date): string {
  return `${formatShortDate(date)} · ${formatTime12h(date)}`;
}

export function formatFullDateLabel(date: Date): string {
  const dayName = DAYS_LONG[date.getDay()];
  const day = String(date.getDate()).padStart(2, '0');
  const monthName = MONTHS_LONG[date.getMonth()];
  const year = date.getFullYear();
  return `${dayName}, ${day} ${monthName} ${year} · ${formatTime12h(date)}`;
}

export function formatInputDateToDisplay(dateStr: string, timeStr: string): string {
  if (!dateStr) return '14 Dec 2026';
  const parsed = new Date(`${dateStr}T${timeStr || '21:00'}:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return `${formatShortDate(parsed)}, ${formatTime12h(parsed)}`;
}

export function formatInputDateOnly(dateStr: string): string {
  if (!dateStr) return '25 Dec 2026';
  const parsed = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return formatShortDate(parsed);
}

export function parseUnlockTimestamp(dateStr: string, timeStr: string): number {
  const dt = new Date(`${dateStr}T${timeStr || '21:00'}:00`);
  return Number.isNaN(dt.getTime()) ? Date.now() + 86400000 : dt.getTime();
}

export function formatCountdown(targetMs: number, nowMs: number): string {
  const diff = Math.max(0, targetMs - nowMs);
  if (diff <= 0) return 'Ready to open';
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return `${String(days).padStart(2, '0')}d ${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m left`;
}
