import { useState } from 'react';

export default function HabitForm({ initial = {}, submitLabel, onSubmit }) {
  const [form, setForm] = useState({ title: '', frequency: 'daily', goal: '', ...initial });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return setError('Give your habit a title');
    setError(''); setBusy(true);
    try { await onSubmit(form); } catch (err) { setError(err); setBusy(false); }
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <label>Title
        <input value={form.title} onChange={set('title')} placeholder="e.g. Read for 30 minutes" />
      </label>
      <label>Frequency
        <select value={form.frequency} onChange={set('frequency')}>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
      </label>
      <label>Goal
        <input value={form.goal} onChange={set('goal')} placeholder="e.g. 30 pages every evening" />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : submitLabel}</button>
    </form>
  );
}
