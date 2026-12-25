// All dates are local-time 'YYYY-MM-DD' strings (avoids UTC off-by-one bugs)
export const toISO = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export const today = () => toISO(new Date());

export const lastNDays = (n) =>
  Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return toISO(d);
  });

const parse = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
export const weekdayIndex = (iso) => parse(iso).getDay();
export const weekdayName = (i) => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][i];
export const shortDay = (iso) => parse(iso).toLocaleDateString('en-US', { weekday: 'short' });

export const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'; };
export const longDate = () => new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
export const monthLabel = (y, m) => new Date(y, m, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
export const daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
export const firstWeekday = (y, m) => new Date(y, m, 1).getDay();
