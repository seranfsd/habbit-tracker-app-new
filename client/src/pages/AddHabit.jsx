import { useNavigate } from 'react-router-dom';
import HabitForm from '../components/HabitForm';
import { createHabit, errMsg } from '../services/api';

export default function AddHabit() {
  const nav = useNavigate();
  return (
    <main className="page narrow">
      <h1>New habit</h1>
      <HabitForm submitLabel="Save habit" onSubmit={async (d) => {
        try { await createHabit(d); nav('/'); } catch (e) { throw errMsg(e); }
      }} />
    </main>
  );
}
