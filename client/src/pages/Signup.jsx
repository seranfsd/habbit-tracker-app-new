import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup, errMsg } from '../services/api';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Name is required');
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setError(''); setBusy(true);
    try {
      await signup({ name: form.name, email: form.email, password: form.password });
      nav('/login'); // flow: signup, then login
    } catch (err) { setError(errMsg(err)); setBusy(false); }
  };

  return (
    <main className="auth">
      <form className="card form" onSubmit={submit} noValidate>
        <h1>Create account</h1>
        <label>Name<input value={form.name} onChange={set('name')} autoComplete="name" /></label>
        <label>Email<input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
        <label>Password<input type="password" value={form.password} onChange={set('password')} autoComplete="new-password" /></label>
        <label>Confirm password<input type="password" value={form.confirm} onChange={set('confirm')} autoComplete="new-password" /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Creating…' : 'Sign up'}</button>
        <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </main>
  );
}
