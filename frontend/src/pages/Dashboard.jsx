import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/dashboard.css';

const STATS = [
  { label: 'Active expeditions', value: '3', note: '1 starts Friday' },
  { label: 'Field notes this month', value: '28', note: '+6 vs. last month' },
  { label: 'Elevation gained', value: '12,940 m', note: 'Across all crews' },
];

const ENTRIES = [
  { title: 'Kestrel Pass — day 2 descent', meta: 'Noor · 2 hours ago', tag: 'Route' },
  { title: 'Water source near Granite Tarn confirmed', meta: 'Ari · yesterday', tag: 'Supply' },
  { title: 'Weather window: Thursday 06:00–14:00', meta: 'Basecamp · yesterday', tag: 'Weather' },
  { title: 'Gear check complete for Silt Ridge team', meta: 'Theo · 3 days ago', tag: 'Crew' },
];

const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);

  const initials = user.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = async () => {
    setSigningOut(true);
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="dash">
      <header className="dash__bar">
        <BrandMark />
        <div className="dash__user">
          <span className="avatar" aria-hidden="true">
            {initials}
          </span>
          <span className="dash__who">
            <strong>{user.name}</strong>
            <small>{user.role}</small>
          </span>
          <button type="button" className="btn btn--outline" onClick={handleLogout} disabled={signingOut}>
            {signingOut ? 'Signing out…' : 'Log out'}
          </button>
        </div>
      </header>

      <main className="dash__main">
        <section className="dash__hero">
          <p className="dash__eyebrow">Basecamp overview</p>
          <h1>
            {greeting()}, {user.name.split(' ')[0]}.
          </h1>
          <p>You&rsquo;re signed in as <strong>{user.email}</strong>. Here&rsquo;s what your crews logged recently.</p>
        </section>

        <section className="dash__stats" aria-label="Summary">
          {STATS.map((stat) => (
            <article key={stat.label} className="stat">
              <span className="stat__label">{stat.label}</span>
              <strong className="stat__value">{stat.value}</strong>
              <span className="stat__note">{stat.note}</span>
            </article>
          ))}
        </section>

        <section className="dash__panel" aria-labelledby="recent-heading">
          <h2 id="recent-heading">Recent field notes</h2>
          <ul className="entries">
            {ENTRIES.map((entry) => (
              <li key={entry.title} className="entry">
                <div>
                  <p className="entry__title">{entry.title}</p>
                  <p className="entry__meta">{entry.meta}</p>
                </div>
                <span className={`tag tag--${entry.tag.toLowerCase()}`}>{entry.tag}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
