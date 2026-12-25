import { useState } from 'react';
import { TrendingUp, Award, Target, CalendarDays, BarChart3 } from 'lucide-react';
import useHabits from '../hooks/useHabits';
import StatCard from '../components/StatCard';
import ProgressChart from '../components/ProgressChart';
import { analysisMessage, currentStreak } from '../utils/aiInsights';
import { buildSeries, habitRate } from '../utils/stats';
import { habitColor } from '../utils/colors';

export default function Analytics() {
  const { habits, loading, error } = useHabits();
  const [range, setRange] = useState('week');

  const series = buildSeries(habits, range);
  const done = series.reduce((a, s) => a + s.done, 0);
  const possible = series.reduce((a, s) => a + s.possible, 0);
  const rate = possible ? Math.round((done / possible) * 100) : 0;
  const avgStreak = habits.length ? Math.round(habits.reduce((a, h) => a + currentStreak(h.completions), 0) / habits.length) : 0;
  const rows = habits.map((h) => ({ title: h.title, ...habitRate(h, range) }));
  const top = [...rows].sort((a, b) => b.rate - a.rate)[0];

  return (
    <main className="page">
      <h1>Analytics &amp; Insights</h1>
      <p className="subtitle">Visualize your habit trends and progress over time</p>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="row">
        {['week', 'month', 'year'].map((r) => (
          <button key={r} className={`btn ${range === r ? 'btn-primary' : 'btn-light'}`} onClick={() => setRange(r)}>{r[0].toUpperCase() + r.slice(1)}</button>
        ))}
      </div>
      {loading ? <p className="muted">Loading…</p> : (
        <>
          <div className="grid-4">
            <StatCard icon={TrendingUp} color="#6366f1" value={`${rate}%`} label="Completion Rate" sub={`${done} of ${possible}`} />
            <StatCard icon={Award} color="#f59e0b" value={avgStreak} label="Average Streak" sub="Days per habit" />
            <StatCard icon={Target} color="#10b981" value={top && top.done ? 1 : 0} label="Most Consistent" sub={top && top.done ? top.title : 'No data yet'} />
            <StatCard icon={CalendarDays} color="#ec4899" value={habits.length} label="Active Habits" sub="Total tracking" />
          </div>
          <section className="card"><h2>Completion Over Time</h2><ProgressChart series={series} /></section>
          <section className="card">
            <h2>Habit Comparison</h2>
            {rows.length === 0 && <p className="muted">Add a habit to compare.</p>}
            {rows.map((r, i) => (
              <div key={r.title} className="cmp">
                <span className="cmp-label" title={r.title}>{r.title}</span>
                <div className="cmp-track"><i style={{ width: `${r.rate}%`, background: habitColor(i) }} /></div>
                <span className="cmp-val">{r.rate}%</span>
              </div>
            ))}
          </section>
          <div className="card callout"><BarChart3 size={20} /><div><strong>AI Analysis</strong><p>{habits.length ? analysisMessage(rate) : 'Add habits to see your analysis.'}</p></div></div>
        </>
      )}
    </main>
  );
}
