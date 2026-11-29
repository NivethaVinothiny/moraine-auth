import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStudio } from '../context/StudioContext.jsx';
import { initials } from '../utils/format.js';

const Toggle = ({ id, label, description, checked, onChange }) => (
  <div className="setting-row">
    <div>
      <label htmlFor={id} className="setting-row__label">
        {label}
      </label>
      <p className="setting-row__desc">{description}</p>
    </div>
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      className={`switch ${checked ? 'switch--on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="switch__thumb" />
    </button>
  </div>
);

export default function Settings() {
  const { user, logout } = useAuth();
  const { prefs, updatePrefs, resetData } = useStudio();
  const navigate = useNavigate();
  const [resetting, setResetting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  const handleReset = async () => {
    setResetting(true);
    await resetData();
    setResetting(false);
  };

  const handleLogout = async () => {
    setSigningOut(true);
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="page page--narrow">
      <header className="page-head">
        <div>
          <p className="eyebrow">Settings</p>
          <h1>Studio settings</h1>
          <p className="page-head__sub">Your profile, dashboard preferences and demo data.</p>
        </div>
      </header>

      <section className="panel profile">
        <span className="avatar avatar--lg" aria-hidden="true">
          {initials(user.name)}
        </span>
        <div>
          <h2>{user.name}</h2>
          <p>{user.role}</p>
          <p className="profile__email">{user.email}</p>
        </div>
      </section>

      <section className="panel" aria-labelledby="prefs-heading">
        <div className="panel__head">
          <h2 id="prefs-heading">Dashboard preferences</h2>
          <span className="panel__hint">Saved in this browser</span>
        </div>
        <Toggle
          id="pref-completed"
          label="Show completed projects on the dashboard"
          description="Include delivered work in the dashboard project list."
          checked={prefs.showCompletedOnDashboard}
          onChange={(value) => updatePrefs({ showCompletedOnDashboard: value })}
        />
        <Toggle
          id="pref-due"
          label="Highlight projects due within 7 days"
          description="Adds a gold accent to projects with deadlines coming up."
          checked={prefs.highlightDueSoon}
          onChange={(value) => updatePrefs({ highlightDueSoon: value })}
        />
      </section>

      <section className="panel" aria-labelledby="data-heading">
        <div className="panel__head">
          <h2 id="data-heading">Demo data</h2>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-row__label">Reset sample projects and enquiries</p>
            <p className="setting-row__desc">Status changes are stored on the demo server and reset when it restarts.</p>
          </div>
          <button type="button" className="btn btn--outline btn--sm" onClick={handleReset} disabled={resetting}>
            <Icon name="refresh" size={15} /> {resetting ? 'Resetting…' : 'Reset data'}
          </button>
        </div>
      </section>

      <section className="panel" aria-labelledby="account-heading">
        <div className="panel__head">
          <h2 id="account-heading">Account</h2>
        </div>
        <div className="setting-row">
          <div>
            <p className="setting-row__label">Log out of Canvas Diaries Studio</p>
            <p className="setting-row__desc">Ends your session on this device.</p>
          </div>
          <button type="button" className="btn btn--danger btn--sm" onClick={handleLogout} disabled={signingOut}>
            <Icon name="logout" size={15} /> {signingOut ? 'Logging out…' : 'Log out'}
          </button>
        </div>
      </section>
    </div>
  );
}
