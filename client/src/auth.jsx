import React, { createContext, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, getSession, setSession, subscribeSession } from './api.js';
import { Callout } from './components/Callout.jsx';
import { IconArrowLeft, IconLock } from './components/Icons.jsx';

const AuthContext = createContext(null);
export const roleHomes = {
  Executive: '/executive/campaign',
  Applicant: '/me/applications',
  Interviewer: '/interviewer/interviews'
};

async function signIn(email, password, signal) {
  const session = await apiRequest('/api/auth/login', { method: 'POST', body: { email, password }, signal });
  signal?.throwIfAborted();
  setSession(session);
  return session.user;
}

export function AuthProvider({ children }) {
  const session = useSyncExternalStore(subscribeSession, getSession);
  const navigate = useNavigate();
  useEffect(() => {
    function expired() {
      const { pathname, search, hash } = window.location;
      navigate('/sign-in', { replace: true, state: { returnTo: pathname + search + hash, expired: true } });
    }
    window.addEventListener('clubflow:session-expired', expired);
    return () => window.removeEventListener('clubflow:session-expired', expired);
  }, [navigate]);

  function signOut() {
    setSession(null);
    navigate('/', { replace: true });
  }
  return (
    <AuthContext.Provider value={{ user: session?.user ?? null, token: session?.token ?? null, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function SignInPage({ expired = false }) {
  const { signIn } = useAuth();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [fields, setFields] = useState({});
  const active = useRef(null);
  useEffect(() => () => active.current?.abort(), []);

  async function submit(event) {
    event.preventDefault();
    if (active.current) return;
    const form = event.currentTarget;
    const { email, password } = form.elements;
    const address = email.value.trim();
    const invalid = {};
    if (!address || email.validity.typeMismatch) invalid.email = 'Enter a valid email address.';
    else if ([...address].length > 254) invalid.email = 'Use 254 characters or fewer for your email address.';
    if (!password.value) invalid.password = 'Enter your password.';
    else if ([...password.value].length > 128) invalid.password = 'Use 128 characters or fewer for your password.';
    setFields(invalid);
    setError('');
    if (Object.keys(invalid).length) {
      form.elements[Object.keys(invalid)[0]].focus();
      return;
    }
    const controller = new AbortController();
    active.current = controller;
    setPending(true);
    try {
      await signIn(address, password.value, controller.signal);
    } catch (failure) {
      if (!controller.signal.aborted) {
        setError(failure.message);
        setFields(failure.fields ?? {});
        form.elements[Object.keys(failure.fields ?? {})[0]]?.focus();
      }
    } finally {
      if (!controller.signal.aborted) setPending(false);
      active.current = null;
    }
  }

  function clearEditedError(event) {
    setError('');
    const { name } = event.target;
    if (fields[name]) setFields(current => ({ ...current, [name]: undefined }));
  }

  return (
    <div className="signin-wrap">
      <section className="signin panel">
        <div className="signin-head">
          <p className="overline">ClubFlow Workspace</p>
          <h1>Sign in</h1>
          <p className="muted">Use your ClubFlow account to open your workspace.</p>
        </div>
        {expired && (
          <Callout tone="warning" role="status">
            <p>Your session has expired. Please sign in again.</p>
          </Callout>
        )}
        <form noValidate onSubmit={submit} onChange={clearEditedError} className="form-stack">
          <div className="form-field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              autoCapitalize="none"
              placeholder="name@clubflow.test"
              required={!pending}
              readOnly={pending}
              aria-invalid={!!fields.email}
              aria-describedby={fields.email ? 'email-error' : undefined}
            />
            {fields.email && <p className="field-error" id="email-error">{fields.email}</p>}
          </div>
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              required={!pending}
              readOnly={pending}
              aria-invalid={!!fields.password}
              aria-describedby={fields.password ? 'password-error' : undefined}
            />
            {fields.password && <p className="field-error" id="password-error">{fields.password}</p>}
          </div>
          {error && (
            <Callout tone="danger" role="alert">
              <p>{error}</p>
            </Callout>
          )}
          <button className="button primary signin-submit" disabled={pending}>
            <IconLock size={15} />
            <span>{pending ? 'Signing in…' : 'Sign in'}</span>
          </button>
        </form>
      </section>
      <p className="signin-footer">
        <Link to="/" className="button button--ghost button--sm">
          <IconArrowLeft size={14} />
          <span>Back to public campaign</span>
        </Link>
      </p>
    </div>
  );
}
