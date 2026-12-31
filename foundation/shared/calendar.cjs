// Local calendar dates use wall time. Day arithmetic uses UTC calendar ordinals
// so daylight-saving transitions never turn a day into 23 or 25 hours.
function dateKey(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
function ordinal(key) {
  const [year, month, day] = key.split('-').map(Number);
  return Math.round(Date.UTC(year, month - 1, day) / 86400000);
}
function addDays(key, count) {
  return new Date((ordinal(key) + count) * 86400000).toISOString().slice(0, 10);
}
function validDate(key) {
  return /^\d{4}-\d{2}-\d{2}$/.test(key) && Number.isFinite(ordinal(key)) && addDays(key, 0) === key;
}
function occursOn(start, day, recurrence) {
  const distance = ordinal(day) - ordinal(start);
  if (distance < 0) return false;
  if (recurrence === 'daily') return true;
  if (recurrence === 'weekly') return distance % 7 === 0;
  if (recurrence === 'monthly') return start.slice(8) === day.slice(8);
  return distance === 0;
}
function occurrences(events, from, through) {
  if (!validDate(from) || !validDate(through) || from > through) return [];
  const result = [];
  for (const event of events) {
    const start = event.start.slice(0, 10);
    const end = event.end.slice(0, 10);
    if (!validDate(start) || !validDate(end)) continue;
    const span = ordinal(end) - ordinal(start);
    if (span < 0) continue;
    const first = event.recurrence && event.recurrence !== 'none' ? addDays(from, -span) : start;
    for (let day = first; day <= through; day = addDays(day, 1)) {
      if (day > end && (!event.recurrence || event.recurrence === 'none')) break;
      if (!occursOn(start, day, event.recurrence) || event.until && day > event.until) continue;
      const override = event.exceptions && Object.prototype.hasOwnProperty.call(event.exceptions, day)
        ? event.exceptions[day] : undefined;
      if (override === null) continue;
      const instance = override || {
        ...event, start: day + event.start.slice(10), end: addDays(day, span) + event.end.slice(10)
      };
      const instanceStart = instance.start.slice(0, 10);
      const instanceEnd = instance.end.slice(0, 10);
      // Timed and all-day end dates are exclusive.
      const lastDay = instance.end.endsWith('T00:00') || instance.allDay
        ? addDays(instanceEnd, -1) : instanceEnd;
      if (instanceStart <= through && lastDay >= from) result.push({ ...instance, seriesId: event.id, occurrence: day });
    }
    // Moved exceptions can land outside the original recurrence window.
    for (const [day, instance] of Object.entries(event.exceptions || {})) {
      if (!instance || day >= addDays(from, -span) && day <= through) continue;
      const lastDay = instance.end.endsWith('T00:00') || instance.allDay
        ? addDays(instance.end.slice(0, 10), -1) : instance.end.slice(0, 10);
      if (instance.start.slice(0, 10) <= through && lastDay >= from) {
        result.push({ ...instance, seriesId: event.id, occurrence: day });
      }
    }
  }
  return result.sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
}
module.exports = { dateKey, ordinal, addDays, validDate, occurrences };
