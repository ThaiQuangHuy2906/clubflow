// Times are zero-padded HH:mm strings on one interview date, so string order is time order.
// Intervals are half open: one ending at 09:20 leaves 09:20 free.

export const isTime = (value) => typeof value === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);

export const isDate = (value) =>
  typeof value === 'string' &&
  /^[1-9]\d{3}-\d{2}-\d{2}$/.test(value) &&
  new Date(value + 'T00:00:00Z').toJSON()?.slice(0, 10) === value;

export const toMinutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

const toTime = (minutes) =>
  String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');

// IDs are compared by code point, which matches COLLATE "C" in PostgreSQL.
export function compareText(left, right) {
  if (left === right) return 0;
  return left < right ? -1 : 1;
}

export function intervalId(date, start, end, prefix = '') {
  return prefix + date + '_' + start.replace(':', '') + '_' + end.replace(':', '');
}

export const compareIntervals = (left, right) =>
  compareText(left.start, right.start) || compareText(left.end, right.end);

export const contains = (outer, inner) => outer.start <= inner.start && inner.end <= outer.end;

export const overlaps = (left, right) => left.start < right.end && right.start < left.end;

// True when the union of the intervals covers the whole slot. Adjacent intervals merge.
export function covers(intervals, slot) {
  let cursor = slot.start;
  for (const interval of [...intervals].sort(compareIntervals)) {
    if (interval.start > cursor) break;
    if (interval.end > cursor) cursor = interval.end;
    if (cursor >= slot.end) return true;
  }
  return false;
}

// The interview grid: step from the setup start by the duration and drop a trailing partial slot.
export function slotGrid(setup) {
  const slots = [];
  if (!setup) return slots;
  const { date, durationMinutes } = setup;
  const last = toMinutes(setup.end) - durationMinutes;
  for (let minute = toMinutes(setup.start); minute <= last; minute += durationMinutes) {
    const start = toTime(minute);
    const end = toTime(minute + durationMinutes);
    slots.push({ id: intervalId(date, start, end), date, start, end });
  }
  return slots;
}
