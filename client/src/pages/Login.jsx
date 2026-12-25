import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login, errMsg } from '../services/api';

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email');
    if (!form.password) return setError('Enter your password');
    setError(''); setBusy(true);
    try { onAuth(await login(form)); nav('/'); }
    catch (err) { setError(errMsg(err)); setBusy(false); }
  };

  return (
    <main className="auth">
      <form className="card form" onSubmit={submit} noValidate>
        <h1>Log in</h1>
        <label>Email<input type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
        <label>Password<input type="password" value={form.password} onChange={set('password')} autoComplete="current-password" /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</button>
        <p className="muted">New here? <Link to="/signup">Create an account</Link></p>
      </form>
    </main>
  );
}
