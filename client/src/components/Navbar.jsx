import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Sparkles, LayoutGrid, CalendarDays, BarChart3, Settings, LogOut } from 'lucide-react';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
];

export default function Navbar({ user, onLogout }) {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand"><span className="logo"><Sparkles size={20} /></span>HabitTrack</Link>
        {user && (
          <>
            <nav className="tabs">
              {links.map(({ to, label, icon: Icon, end }) => (
                <NavLink key={to} to={to} end={end} className={({ isActive }) => `tab ${isActive ? 'active' : ''}`}>
                  <Icon size={18} /><span>{label}</span>
                </NavLink>
              ))}
            </nav>
            <div className="nav-right">
              <span className="avatar" title={user.name}>{user.name[0].toUpperCase()}</span>
              <div className="menu-wrap">
                <button className="icon-btn" aria-label="Settings" onClick={() => setOpen(!open)}><Settings size={20} /></button>
                {open && (
                  <div className="menu">
                    <button onClick={() => { onLogout(); nav('/login'); }}><LogOut size={16} /> Log out</button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
