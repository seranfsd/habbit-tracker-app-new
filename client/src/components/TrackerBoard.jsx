import { CheckCircle2 } from 'lucide-react';
import { daysInMonth, firstWeekday, today } from '../utils/dateHelpers';

// Month calendar: each day shows completed/total habits and a progress bar
export default function TrackerBoard({ habits, year, month }) {
  const dim = daysInMonth(year, month), blanks = firstWeekday(year, month);
  const iso = (d) => `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  return (
    <div className="cal">
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d} className="cal-head">{d}</div>)}
      {Array.from({ length: blanks }, (_, i) => <div key={`b${i}`} />)}
      {Array.from({ length: dim }, (_, i) => {
        const d = i + 1, key = iso(d);
        const done = habits.filter((h) => h.completions.includes(key)).length;
        const pct = habits.length ? (done / habits.length) * 100 : 0;
        return (
          <div key={d} className={`cal-day ${key === today() ? 'is-today' : ''} ${done > 0 ? (done === habits.length ? 'all-done' : 'has-done') : ''}`}>
            <span className="cal-num">{d}</span>
            {done > 0 && <div className="cal-done"><CheckCircle2 size={22} /><small>{done}/{habits.length}</small></div>}
            <div className="cal-bar"><i style={{ width: `${pct}%` }} /></div>
          </div>
        );
      })}
    </div>
  );
}
