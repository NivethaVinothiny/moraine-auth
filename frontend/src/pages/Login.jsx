import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';
import Icon from '../components/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { parseApiError } from '../api/client.js';
import { validateEmail, validateLogin, validatePassword } from '../utils/validation.js';
import '../styles/login.css';

const DEMO = { email: 'studio@canvasdiaries.com', password: 'Canvas@2026' };

// Decorative composition: an invitation, a welcome board and a mural swatch
const StudioArtwork = () => (
  <svg className="artwork" viewBox="0 0 520 420" aria-hidden="true">
    <defs>
      <linearGradient id="mural" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d9cdf2" />
        <stop offset="1" stopColor="#8f7cc0" />
      </linearGradient>
      <linearGradient id="arch" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#efe8fb" />
        <stop offset="1" stopColor="#d8ccf0" />
      </linearGradient>
    </defs>

    {/* Mural swatch */}
    <g transform="rotate(-8 140 230)">
      <rect x="40" y="120" width="200" height="240" rx="14" fill="url(#mural)" />
      <path d="M40 300c40-30 80-10 120-40s60-60 80-50v150H40z" fill="#6a5a9c" opacity=".55" />
      <circle cx="190" cy="175" r="26" fill="#f3e6c4" opacity=".9" />
      <path d="M70 250c20-40 40-50 60-30s30 10 40-10" stroke="#fdfaf4" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
    </g>

    {/* Welcome board */}
    <g transform="translate(34 0) rotate(5 380 220)">
      <path d="M300 360V180a80 80 0 0 1 160 0v180z" fill="url(#arch)" stroke="#c3a15c" strokeWidth="2" />
      <path d="M314 356V182a66 66 0 0 1 132 0v174" fill="none" stroke="#c3a15c" strokeWidth="1" opacity=".6" />
      <text x="380" y="235" textAnchor="middle" className="artwork__script">Welcome</text>
      <text x="380" y="262" textAnchor="middle" className="artwork__small">WITH LOVE</text>
      <g fill="#8f7cc0">
        <circle cx="330" cy="330" r="7" />
        <circle cx="345" cy="340" r="5" opacity=".7" />
        <circle cx="430" cy="330" r="7" />
        <circle cx="416" cy="340" r="5" opacity=".7" />
      </g>
    </g>

    {/* Invitation card */}
    <g transform="rotate(-2 255 260)">
      <rect x="185" y="150" width="150" height="210" rx="6" fill="#fffdf8" stroke="#e6dcc6" />
      <rect x="196" y="161" width="128" height="188" rx="3" fill="none" stroke="#c3a15c" strokeWidth="1.4" />
      <rect x="201" y="166" width="118" height="178" rx="2" fill="none" stroke="#c3a15c" strokeWidth=".6" />
      <path d="M260 196c-8-12-22-10-22 2 0 10 12 16 22 26 10-10 22-16 22-26 0-12-14-14-22-2z" fill="#d9cdf2" stroke="#8f7cc0" strokeWidth="1" />
      <text x="260" y="262" textAnchor="middle" className="artwork__monogram">A &amp; R</text>
      <line x1="225" y1="276" x2="295" y2="276" stroke="#c3a15c" strokeWidth=".8" />
      <text x="260" y="296" textAnchor="middle" className="artwork__small">12 · 12 · 2026</text>
      <text x="260" y="312" textAnchor="middle" className="artwork__small">CHENNAI</text>
    </g>

    {/* Brushstroke + paint dots */}
    <path d="M60 395c90-30 210-36 400-20" stroke="#c3a15c" strokeWidth="5" strokeLinecap="round" fill="none" opacity=".75" />
    <g>
      <circle cx="430" cy="62" r="12" fill="#c3a15c" opacity=".85" />
      <circle cx="458" cy="86" r="8" fill="#8f7cc0" />
      <circle cx="432" cy="98" r="6" fill="#d9cdf2" />
    </g>
  </svg>
);

export default function Login() {
  const { login, status } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [values, setValues] = useState({ email: '', password: '' });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [slowServer, setSlowServer] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  // Tell the user when a sleeping free-tier server is waking up
  useEffect(() => {
    if (!submitting) {
      setSlowServer(false);
      return undefined;
    }
    const timer = setTimeout(() => setSlowServer(true), 4000);
    return () => clearTimeout(timer);
  }, [submitting]);

  if (status === 'authenticated') {
    return <Navigate to={location.state?.from || '/dashboard'} replace />;
  }

  const validators = { email: validateEmail, password: validatePassword };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setServerError(null);
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
    }
  };

  // Validate on blur only once the user has typed something. Flagging an
  // untouched empty field on blur would shift the layout mid-click (for
  // example when pressing "Use demo" right after the page loads).
  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!value && !touched[name]) return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validators[name](value) }));
  };

  const fillDemo = () => {
    setValues(DEMO);
    setErrors({});
    setServerError(null);
    setTouched({ email: true, password: true });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    const validation = validateLogin(values);
    setTouched({ email: true, password: true });
    setErrors(validation);
    setServerError(null);

    if (Object.keys(validation).length) {
      (validation.email ? emailRef : passwordRef).current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await login(values.email, values.password);
      navigate(location.state?.from || '/dashboard', { replace: true });
    } catch (error) {
      const parsed = parseApiError(error);
      setServerError(parsed.message);
      const highlighted = {};
      Object.entries(parsed.fieldErrors || {}).forEach(([field, msg]) => {
        highlighted[field] = typeof msg === 'string' ? msg : ' ';
      });
      setErrors(highlighted);
      if (highlighted.password) passwordRef.current?.select();
      else if (highlighted.email) emailRef.current?.focus();
      setSubmitting(false);
    }
  };

  const fieldClass = (name) => (errors[name] ? 'field field--error' : 'field');

  return (
    <main className="login">
      <section className="login__gallery" aria-hidden="true">
        <BrandMark />
        <div className="gallery__copy">
          <p className="eyebrow">Invitations · Murals · Welcome boards · Event art</p>
          <h2>
            Where every celebration
            <br />
            begins with a <em>brushstroke.</em>
          </h2>
        </div>
        <StudioArtwork />
        <ul className="gallery__crafts">
          <li>Hand-painted</li>
          <li>Made to order</li>
          <li>Since 2019</li>
        </ul>
      </section>

      <section className="login__panel">
        <div className="login__mobile-brand">
          <BrandMark />
        </div>

        <form className="login-card" onSubmit={handleSubmit} noValidate aria-describedby={serverError ? 'form-error' : undefined}>
          <header className="login-card__header">
            <span className="login-card__flourish" aria-hidden="true">
              <Icon name="sparkle" size={18} />
            </span>
            <h1>Welcome back to the studio</h1>
            <p>Sign in to manage your commissions, clients and creative calendar.</p>
          </header>

          {serverError && (
            <div id="form-error" className="alert" role="alert">
              <Icon name="alert" size={18} strokeWidth={2} />
              <span>{serverError}</span>
            </div>
          )}

          <div className={fieldClass('email')}>
            <label htmlFor="email">Email address</label>
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@studio.com"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email?.trim() ? 'email-error' : undefined}
              disabled={submitting}
            />
            {errors.email?.trim() && (
              <p id="email-error" className="field__error">
                {errors.email}
              </p>
            )}
          </div>

          <div className={fieldClass('password')}>
            <label htmlFor="password">Password</label>
            <div className="field__control">
              <input
                ref={passwordRef}
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="At least 8 characters"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password?.trim() ? 'password-error' : undefined}
                disabled={submitting}
              />
              <button
                type="button"
                className="field__toggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                aria-controls="password"
              >
                <Icon name={showPassword ? 'eye' : 'eyeOff'} size={20} />
              </button>
            </div>
            {errors.password?.trim() && (
              <p id="password-error" className="field__error">
                {errors.password}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner" aria-hidden="true" /> Opening your studio…
              </>
            ) : (
              'Sign in'
            )}
          </button>

          {slowServer && (
            <p className="login-card__notice" role="status">
              Waking up the studio server — the first request on free hosting can take up to a minute.
            </p>
          )}

          <div className="demo">
            <div>
              <span className="demo__label">Demo account</span>
              <code>{DEMO.email}</code>
              <code>{DEMO.password}</code>
            </div>
            <button type="button" className="btn btn--outline btn--sm" onClick={fillDemo} disabled={submitting}>
              Use demo
            </button>
          </div>
        </form>

        <p className="login__footnote">A portfolio demo with mock credentials and sample data.</p>
      </section>
    </main>
  );
}
