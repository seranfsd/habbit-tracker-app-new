import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddHabit from './pages/AddHabit';
import EditHabit from './pages/EditHabit';
import Calendar from './pages/Calendar';
import Analytics from './pages/Analytics';

const stored = () => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } };

export default function App() {
  const [user, setUser] = useState(stored());

  const onAuth = ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  };
  const onLogout = () => { localStorage.clear(); setUser(null); };

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login onAuth={onAuth} />} />
        <Route path="/signup" element={user ? <Navigate to="/" replace /> : <Signup />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/calendar" element={<ProtectedRoute><Calendar /></ProtectedRoute>} />
        <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/add" element={<ProtectedRoute><AddHabit /></ProtectedRoute>} />
        <Route path="/edit/:id" element={<ProtectedRoute><EditHabit /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
