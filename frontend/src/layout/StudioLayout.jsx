import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';
import Icon from '../components/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useStudio } from '../context/StudioContext.jsx';
import { NAV_ITEMS } from '../data/constants.js';
import { initials } from '../utils/format.js';
import '../styles/studio.css';

export default function StudioLayout() {
  const { user, logout } = useAuth();
  const { stats, status, loadError, reload, toast, dismissToast } = useStudio();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // Close the mobile drawer whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleLogout = async () => {
    setSigningOut(true);
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className={`studio ${menuOpen ? 'studio--menu-open' : ''}`}>
      <header className="mobile-bar">
        <button
          type="button"
          className="icon-btn"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation"
          aria-expanded={menuOpen}
          aria-controls="studio-sidebar"
        >
          <Icon name="menu" />
        </button>
        <BrandMark />
        <span className="avatar avatar--sm" aria-hidden="true">
          {initials(user.name)}
        </span>
      </header>

      <div className="scrim" onClick={() => setMenuOpen(false)} aria-hidden="true" />

      <aside id="studio-sidebar" className="sidebar" aria-label="Studio navigation">
        <div className="sidebar__top">
          <BrandMark />
          <button type="button" className="icon-btn sidebar__close" onClick={() => setMenuOpen(false)} aria-label="Close navigation">
            <Icon name="close" />
          </button>
        </div>

        <nav className="sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="nav-link">
              <Icon name={item.icon} />
              <span>{item.label}</span>
              {item.icon === 'mail' && stats.newEnquiries > 0 && (
                <span className="nav-link__count" aria-label={`${stats.newEnquiries} new`}>
                  {stats.newEnquiries}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__quote">
          <Icon name="sparkle" size={18} />
          <p>Every celebration deserves a story told in colour.</p>
        </div>

        <div className="sidebar__user">
          <span className="avatar" aria-hidden="true">
            {initials(user.name)}
          </span>
          <span className="sidebar__who">
            <strong>{user.name}</strong>
            <small>{user.role}</small>
          </span>
          <button type="button" className="icon-btn icon-btn--logout" onClick={handleLogout} disabled={signingOut} aria-label="Log out" title="Log out">
            <Icon name="logout" />
          </button>
        </div>
      </aside>

      <main className="studio__main" id="main">
        {status === 'loading' && (
          <div className="state-panel" role="status">
            <span className="spinner spinner--dark" aria-hidden="true" />
            <p>Gathering your projects and enquiries…</p>
            <small>The first load can take up to a minute while the studio server wakes up.</small>
          </div>
        )}
        {status === 'error' && (
          <div className="state-panel state-panel--error" role="alert">
            <Icon name="alert" size={28} />
            <p>{loadError}</p>
            <button type="button" className="btn btn--primary" onClick={reload}>
              <Icon name="refresh" size={16} /> Try again
            </button>
          </div>
        )}
        {status === 'ready' && <Outlet />}
      </main>

      {toast && (
        <div className={`toast toast--${toast.tone}`} role={toast.tone === 'error' ? 'alert' : 'status'} key={toast.id}>
          <Icon name={toast.tone === 'error' ? 'alert' : 'check'} size={18} />
          <span>{toast.message}</span>
          <button type="button" onClick={dismissToast} aria-label="Dismiss">
            <Icon name="close" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
