import { lastNDays, shortDay } from './dateHelpers';

// Buckets for the analytics chart: week = 7 days, month = 30 days, year = 12 months
export function buildSeries(habits, range) {
  const n = habits.length;
  const pt = (label, done, possible) => ({ label, done, possible, rate: possible ? Math.round((done / possible) * 100) : 0 });
  if (range === 'year') {
    const now = new Date();
    return Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() - 11 + i, 1);
      const prefix = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      const done = habits.reduce((a, h) => a + h.completions.filter((c) => c.startsWith(prefix)).length, 0);
      return pt(d.toLocaleDateString('en-US', { month: 'short' }), done, n * dim);
    });
  }
  return lastNDays(range === 'week' ? 7 : 30).map((d) => {
    const done = habits.filter((h) => h.completions.includes(d)).length;
    return pt(range === 'week' ? shortDay(d) : String(Number(d.slice(8))), done, n);
  });
}

export const rangeDays = (range) => (range === 'week' ? 7 : range === 'month' ? 30 : 365);

export function habitRate(habit, range) {
  const days = lastNDays(rangeDays(range));
  const done = days.filter((d) => habit.completions.includes(d)).length;
  return { done, possible: days.length, rate: Math.round((done / days.length) * 100) };
}
