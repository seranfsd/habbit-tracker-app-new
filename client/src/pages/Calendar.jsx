import { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import useHabits from '../hooks/useHabits';
import TrackerBoard from '../components/TrackerBoard';
import { monthLabel } from '../utils/dateHelpers';

export default function Calendar() {
  const { habits, loading, error } = useHabits();
  const now = new Date();
  const [cur, setCur] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const shift = (n) => { const d = new Date(cur.y, cur.m + n, 1); setCur({ y: d.getFullYear(), m: d.getMonth() }); };

  return (
    <main className="page">
      <h1>Calendar View</h1>
      <p className="subtitle">Track your habits across the month</p>
      {error && <p className="error" role="alert">{error}</p>}
      <section className="card">
        <div className="section-head">
          <h2>{monthLabel(cur.y, cur.m)}</h2>
          <div className="row">
            <button className="btn btn-light" aria-label="Previous month" onClick={() => shift(-1)}><ChevronLeft size={18} /></button>
            <button className="btn btn-light" onClick={() => setCur({ y: now.getFullYear(), m: now.getMonth() })}>Today</button>
            <button className="btn btn-light" aria-label="Next month" onClick={() => shift(1)}><ChevronRight size={18} /></button>
          </div>
        </div>
        {loading ? <p className="muted">Loading…</p> : <TrackerBoard habits={habits} year={cur.y} month={cur.m} />}
        <div className="legend legend-line">
          <span><i className="sq today" /> Today</span>
          <span style={{ color: '#10b981' }}><CheckCircle2 size={16} /> Completed habits</span>
          <span><i className="sq bar" /> Progress bar</span>
        </div>
      </section>
      <section className="card">
        <h2>Active Habits</h2>
        <div className="chips">{habits.map((h) => <span key={h._id} className="chip"><i className="dot-accent" /> {h.title}</span>)}</div>
      </section>
    </main>
  );
}
