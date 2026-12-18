import React, { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { apiRequest } from './api.js';
import { roleHomes, useAuth } from './auth.jsx';
import { IconAlertTriangle, IconInfo, IconShield } from './components/Icons.jsx';

export function LoadingState({ label = 'Loading…' }) {
  return (
    <div role="status" className="state-loading">
      <span className="cf-spinner" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function ErrorState({ message, onRetry, retryLabel = 'Retry' }) {
  return (
    <div className="state-box state-box--error">
      <p role="alert">{message}</p>
      <button type="button" className="button button--sm" onClick={onRetry}>{retryLabel}</button>
    </div>
  );
}

export function EmptyState({ message }) {
  return (
    <div className="state-box">
      <p className="state">{message}</p>
    </div>
  );
}

export function PageTitle({ title }) {
  useEffect(() => { document.title = title + ' · ClubFlow'; }, [title]);
  return null;
}

export function useResource(path) {
  const entry = useLocation();
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const reload = useCallback(() => setAttempt(n => n + 1), []);
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    apiRequest(path, { signal: controller.signal }).then(
      data => { if (!controller.signal.aborted) setResult({ path, entry, attempt, data }); },
      error => { if (!controller.signal.aborted) setResult({ path, entry, attempt, error }); }
    );
    return () => controller.abort();
  }, [path, entry, attempt]);
  const current = result?.path === path && result?.entry === entry ? result : null;
  if (current?.attempt === attempt) return { data: current.data, error: current.error, refreshing: false, reload };
  return { data: current?.data, refreshing: true, reload };
}

export function Denied() {
  const { user } = useAuth();
  return (
    <section className="panel status-page">
      <PageTitle title="Access denied" />
      <div className="status-page-icon status-page-icon--danger"><IconShield size={22} /></div>
      <h1>Access denied</h1>
      <p className="muted">This account cannot open that page.</p>
      <Link className="button" to={roleHomes[user?.role] ?? '/'}>Return to workspace</Link>
    </section>
  );
}

export function Resource({ title, resource, children }) {
  const { user } = useAuth();
  const location = useLocation();
  const { error, data, reload } = resource;
  if (location.state?.afterSignIn && [403, 404].includes(error?.status)) {
    return <Navigate replace to={roleHomes[user?.role] ?? '/'} />;
  }
  if (error?.status === 403) return <Denied />;
  if (error?.status === 404) {
    return (
      <section className="panel status-page">
        <PageTitle title="Record not found" />
        <div className="status-page-icon"><IconInfo size={22} /></div>
        <h1>Record not found</h1>
        <p className="muted">{error.message}</p>
        <Link className="button" to={roleHomes[user?.role] ?? '/'}>Return to workspace</Link>
      </section>
    );
  }
  return (
    <>
      <PageTitle title={title} />
      {data !== undefined ? children(data) : (
        <section className="panel">
          <h1>{title}</h1>
          {error ? <ErrorState message={error.message} onRetry={reload} /> : <LoadingState />}
        </section>
      )}
    </>
  );
}

export function FeaturePage({ title, children, note }) {
  return (
    <section className="panel feature">
      <h1>{title}</h1>
      {children}
      {note && <p className="stage-note">{note}</p>}
    </section>
  );
}

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh'
});

export function CampaignTime({ value }) {
  return <time dateTime={value}>{timeFormat.format(new Date(value))} (UTC+7)</time>;
}

export function FieldErrorAlert({ id, message }) {
  if (!message) return null;
  return (
    <p className="field-error" id={id}>
      <IconAlertTriangle size={14} />
      <span>{message}</span>
    </p>
  );
}
