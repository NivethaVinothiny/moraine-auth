import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import BrandMark from '../components/BrandMark.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { parseApiError } from '../api/client.js';
import { validateEmail, validateLogin, validatePassword } from '../utils/validation.js';
import '../styles/login.css';

const DEMO = { email: 'demo@moraine.app', password: 'Summit@2026' };

const EyeIcon = ({ open }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
    {!open && <path d="M4 4l16 16" />}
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

  const handleBlur = (event) => {
    const { name, value } = event.target;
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
      const fieldErrors = parsed.fieldErrors || {};
      // Mark the offending field so it is visually highlighted
      const highlighted = {};
      Object.entries(fieldErrors).forEach(([field, msg]) => {
        highlighted[field] = typeof msg === 'string' ? msg : ' ';
      });
      setErrors(highlighted);
      if (fieldErrors.password) passwordRef.current?.select();
      else if (fieldErrors.email) emailRef.current?.focus();
      setSubmitting(false);
    }
  };

  const fieldState = (name) => (errors[name] ? 'field field--error' : 'field');

  return (
    <main className="login">
      <section className="login__story" aria-hidden="true">
        <BrandMark light />
        <div className="story__copy">
          <p className="story__eyebrow">Field journals for teams who explore</p>
          <h2 className="story__title">
            Every route,
            <br />
            every ridge,
            <br />
            <em>remembered.</em>
          </h2>
          <p className="story__body">
            Moraine keeps your expedition notes, elevation logs and crew check-ins in one quiet place — even when the
            signal drops.
          </p>
        </div>
        <svg className="story__contours" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 11 }).map((_, i) => (
            <ellipse
              key={i}
              cx="420"
              cy="470"
              rx={60 + i * 42}
              ry={38 + i * 30}
              transform={`rotate(${-18 + i * 2} 420 470)`}
            />
          ))}
        </svg>
        <div className="story__stats">
          <div>
            <strong>4,812 m</strong>
            <span>logged this week</span>
          </div>
          <div>
            <strong>37</strong>
            <span>crews in the field</span>
          </div>
        </div>
      </section>

      <section className="login__panel">
        <div className="login__mobile-brand">
          <BrandMark />
        </div>

        <form className="card" onSubmit={handleSubmit} noValidate aria-describedby={serverError ? 'form-error' : undefined}>
          <header className="card__header">
            <h1>Welcome back to basecamp</h1>
            <p>Sign in to pick up where your crew left off.</p>
          </header>

          {serverError && (
            <div id="form-error" className="alert" role="alert">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7.5v5.5M12 16.5h.01" />
              </svg>
              <span>{serverError}</span>
            </div>
          )}

          <div className={fieldState('email')}>
            <label htmlFor="email">Email address</label>
            <input
              ref={emailRef}
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@crew.com"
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

          <div className={fieldState('password')}>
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
                <EyeIcon open={showPassword} />
              </button>
            </div>
            {errors.password?.trim() && (
              <p id="password-error" className="field__error">
                {errors.password}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner" aria-hidden="true" /> Signing in…
              </>
            ) : (
              'Sign in'
            )}
          </button>

          {slowServer && (
            <p className="card__notice" role="status">
              Waking up the server — the first request on free hosting can take up to a minute.
            </p>
          )}

          <div className="demo">
            <div>
              <span className="demo__label">Demo account</span>
              <code>{DEMO.email}</code>
              <code>{DEMO.password}</code>
            </div>
            <button type="button" className="btn btn--ghost" onClick={fillDemo} disabled={submitting}>
              Use demo
            </button>
          </div>
        </form>

        <p className="login__footnote">A portfolio demo with mock credentials. No real accounts are stored.</p>
      </section>
    </main>
  );
}
