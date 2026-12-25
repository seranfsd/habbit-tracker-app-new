import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, Flame, Pencil, Trash2 } from 'lucide-react';
import { bestStreak, currentStreak } from '../utils/aiInsights';
import { today } from '../utils/dateHelpers';
import { habitColor } from '../utils/colors';

export default function HabitCard({ habit, index = 0, onToggle, onDelete }) {
  const done = habit.completions.includes(today());
  const Icon = done ? CheckCircle2 : Circle;
  return (
    <article className="card habit-row" style={{ '--hc': habitColor(index) }}>
      <button className="check" aria-pressed={done} aria-label={`Mark ${habit.title} as ${done ? 'not done' : 'done'}`} onClick={() => onToggle(habit._id, today())}>
        <Icon size={28} />
      </button>
      <div className="habit-main">
        <h3 className={done ? 'struck' : ''}>{habit.title}</h3>
        <p className="habit-meta">
          <span className="streak"><Flame size={16} /> {currentStreak(habit.completions)} day streak</span>
          <span>Best: {bestStreak(habit.completions)} days</span>
          {habit.goal && <span>Goal: {habit.goal}</span>}
        </p>
      </div>
      <div className="habit-actions">
        <Link to={`/edit/${habit._id}`} className="icon-btn" aria-label="Edit habit"><Pencil size={18} /></Link>
        <button className="icon-btn danger" aria-label="Delete habit" onClick={() => onDelete(habit)}><Trash2 size={18} /></button>
        <span className="dot-accent" />
      </div>
    </article>
  );
}
