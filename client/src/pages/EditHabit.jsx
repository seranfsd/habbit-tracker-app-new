import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import HabitForm from '../components/HabitForm';
import { getHabits, updateHabit, errMsg } from '../services/api';

export default function EditHabit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [habit, setHabit] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getHabits()
      .then((hs) => { const h = hs.find((x) => x._id === id); h ? setHabit(h) : setError('Habit not found'); })
      .catch((e) => setError(errMsg(e)));
  }, [id]);

  if (error) return <main className="page narrow"><p className="error">{error}</p></main>;
  if (!habit) return <main className="page narrow"><p className="muted">Loading…</p></main>;

  return (
    <main className="page narrow">
      <h1>Edit habit</h1>
      <HabitForm initial={habit} submitLabel="Update habit" onSubmit={async (d) => {
        try { await updateHabit(id, d); nav('/'); } catch (e) { throw errMsg(e); }
      }} />
    </main>
  );
}
