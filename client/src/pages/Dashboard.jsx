import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lightbulb, Target, Flame, Award, Plus, Trophy } from 'lucide-react';
import { deleteHabit, toggleHabit, errMsg } from '../services/api';
import useHabits from '../hooks/useHabits';
import HabitCard from '../components/HabitCard';
import InsightBox from '../components/InsightBox';
import StatCard from '../components/StatCard';
import { achievements, currentStreak } from '../utils/aiInsights';
import { greeting, longDate, today } from '../utils/dateHelpers';

const TIPS = [
  'Be patient: Research shows it takes an average of 66 days to form a new habit.',
  'Prepare your environment: Make good habits easy and bad habits hard.',
  'Start small: A two-minute version of a habit is easier to repeat.',
  'Never miss twice: If you skip a day, get back on track the next day.',
  'Stack habits: Attach a new habit to one you already do every day.',
];

export default function Dashboard() {
  const { habits, setHabits, loading, error, setError } = useHabits();
  const [showRewards, setShowRewards] = useState(false);

  const onToggle = async (id, date) => {
    try { const u = await toggleHabit(id, date); setHabits((hs) => hs.map((h) => (h._id === id ? u : h))); }
    catch (e) { setError(errMsg(e)); }
  };
  const onDelete = async (habit) => {
    if (!window.confirm(`Delete "${habit.title}"? Its history will be lost.`)) return;
    try { await deleteHabit(habit._id); setHabits((hs) => hs.filter((h) => h._id !== habit._id)); }
    catch (e) { setError(errMsg(e)); }
  };

  const doneToday = habits.filter((h) => h.completions.includes(today())).length;
  const pct = habits.length ? Math.round((doneToday / habits.length) * 100) : 0;
  const streaks = habits.reduce((a, h) => a + currentStreak(h.completions), 0);
  const rewards = achievements(habits);
  const earned = rewards.filter((r) => r.earned).length;
  const tip = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];

  return (
    <main className="page">
      <div className="hero"><h1>{greeting()}!</h1><p className="subtitle">{longDate()}</p></div>
      {error && <p className="error" role="alert">{error}</p>}

      <div className="card callout"><Lightbulb size={22} /><div><strong>Daily Tip</strong><p>{tip}</p></div></div>

      <div className="grid-3">
        <StatCard icon={Target} color="#6366f1" value={`${doneToday}/${habits.length}`} label="Today's Progress" sub={`${pct}% complete`} />
        <StatCard icon={Flame} color="#f59e0b" value={streaks} label="Total Active Streaks" sub="Days of consistency" />
        <StatCard icon={Award} color="#10b981" value={earned} label="Achievements" sub={showRewards ? 'Hide rewards' : 'View all rewards'} onClick={() => setShowRewards(!showRewards)} />
      </div>

      {showRewards && (
        <div className="card">
          <h2><Trophy size={20} /> Rewards</h2>
          <ul className="rewards">{rewards.map((r) => <li key={r.title} className={r.earned ? 'earned' : ''}>{r.earned ? '✓' : '○'} {r.title}</li>)}</ul>
        </div>
      )}

      <div className="section-head">
        <h2>Today's Habits</h2>
        <Link to="/add" className="btn btn-primary"><Plus size={18} /> Add Habit</Link>
      </div>
      {loading ? <p className="muted">Loading your habits…</p>
        : habits.length === 0 ? (
          <div className="card empty"><p className="muted">No habits yet. Add one like "Meditate for 10 minutes".</p></div>
        ) : (
          <div className="stack">{habits.map((h, i) => <HabitCard key={h._id} habit={h} index={i} onToggle={onToggle} onDelete={onDelete} />)}</div>
        )}

      <h2>Recent Insights</h2>
      <InsightBox habits={habits} />
    </main>
  );
}
