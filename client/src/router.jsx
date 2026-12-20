import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, Route, Routes, matchPath, useLocation } from 'react-router-dom';
import { apiRequest } from './api.js';
import { SignInPage, roleHomes, useAuth } from './auth.jsx';
import { Callout } from './components/Callout.jsx';
import { IconArrowRight, IconChevronDown, IconClock, IconInfo, IconSliders } from './components/Icons.jsx';
import { StatusBadge } from './components/StatusBadge.jsx';
import { CampaignTime, Denied, ErrorState, PageTitle, useResource } from './ui.jsx';
import { PublicCampaignPage, CampaignEditorPage, InterviewSetupPage } from './features/campaign/index.jsx';
import { ApplyPage, MyApplicationsPage, MyApplicationPage, ReviewPage, ResultsPage } from './features/applications/index.jsx';
import { SchedulePage, MyInterviewsPage, InterviewPage } from './features/scheduling/index.jsx';

const pages = [
  { path: '/', title: 'Public campaign', Page: PublicCampaignPage },
  { path: '/executive/campaign', role: 'Executive', title: 'Campaign editor', step: 1, Page: CampaignEditorPage },
  { path: '/executive/interview-setup', role: 'Executive', title: 'Interview setup', step: 2, Page: InterviewSetupPage },
  { path: '/executive/applications', role: 'Executive', title: 'Application review', step: 3, Page: ReviewPage },
  { path: '/executive/schedule', role: 'Executive', title: 'Interview schedule', step: 4, Page: SchedulePage },
  { path: '/executive/results', role: 'Executive', title: 'Results', step: 5, Page: ResultsPage },
  { path: '/apply/:positionId', role: 'Applicant', title: 'Apply for a position', Page: ApplyPage },
  { path: '/me/applications', role: 'Applicant', title: 'My applications', Page: MyApplicationsPage },
  { path: '/me/applications/:id', role: 'Applicant', title: 'Application details', Page: MyApplicationPage },
  { path: '/interviewer/interviews', role: 'Interviewer', title: 'My interviews', Page: MyInterviewsPage },
  { path: '/interviewer/interviews/:id', role: 'Interviewer', title: 'Interview details', Page: InterviewPage }
];

function returnPath(raw, role) {
  if (typeof raw !== 'string' || !raw.startsWith('/') || raw.startsWith('//') || /[\\\u0000-\u001f]/.test(raw)) return roleHomes[role];
  const url = new URL(raw, window.location.origin);
  const page = pages.find(p => matchPath(p.path, url.pathname));
  if (url.origin !== window.location.origin || !page || (page.role && page.role !== role)) return roleHomes[role];
  return url.pathname + url.search + url.hash;
}

function SignInRoute() {
  const { user } = useAuth();
  const { state } = useLocation();
  if (user) return <Navigate replace to={returnPath(state?.returnTo, user.role)} state={{ afterSignIn: true }} />;
  return <><PageTitle title="Sign in" /><SignInPage expired={state?.expired} /></>;
}

function Guard({ role, children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!role) return children;
  if (!user) return <Navigate replace to="/sign-in" state={{ returnTo: location.pathname + location.search + location.hash }} />;
  return user.role === role ? children : <Denied />;
}

function DemoControls({ resource, refresh, draftPage }) {
  const [failure, setFailure] = useState(null);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState('');
  const summary = useRef(null);
  const active = useRef(null);
  useEffect(() => () => active.current?.abort(), []);
  async function advance(action) {
    if (active.current || resource.refreshing) return;
    const controller = new AbortController();
    active.current = controller;
    summary.current?.focus();
    setFailure(null);
    setPending(action);
    try {
      await apiRequest('/api/demo/steps', { method: 'POST', body: { action }, signal: controller.signal });
      refresh();
    } catch (error) {
      if (!controller.signal.aborted) {
        setFailure(error.message);
        if (error.status === 409) resource.reload();
      }
    } finally {
      if (!controller.signal.aborted) setPending('');
      active.current = null;
    }
  }
  if (resource.error) {
    return draftPage ? null : (
      <ErrorState
        message={'Demo controls could not be loaded. ' + resource.error.message}
        onRetry={resource.reload}
        retryLabel="Retry demo controls"
      />
    );
  }
  const data = resource.data;
  if (!data?.demo.enabled) return null;
  const busy = !!pending || resource.refreshing;
  return (
    <details className="demo" open={open} onToggle={event => setOpen(event.currentTarget.open)}>
      <summary ref={summary}>
        <span className="demo-summary-left">
          <IconSliders size={15} />
          <span>Demo controls</span>
        </span>
        <span className="demo-summary-left">
          <span className="demo-clock">
            <IconClock size={13} /> <CampaignTime value={data.serverTime} />
          </span>
          <IconChevronDown size={15} className="icon demo-chevron" />
        </span>
      </summary>
      <div className="demo-body">
        <p>Server time: <strong><CampaignTime value={data.serverTime} /></strong></p>
        <p className="muted">Begin creation clears the demo records. Advancing the clock preserves them.</p>
        <div className="actions">
          <button type="button" className="button button--sm" disabled={busy || !data.demo.canBegin} onClick={() => advance('beginCreation')}>
            Begin creation walkthrough
          </button>
          <button type="button" className="button button--sm" disabled={busy || !data.published} onClick={() => advance('pastClose')}>
            Advance past close
          </button>
          <button type="button" className="button button--sm" disabled={busy} onClick={() => advance('pastInterviews')}>
            Advance past interviews
          </button>
        </div>
        {pending && <p role="status" className="muted">Updating demo…</p>}
        {failure && <Callout tone="danger" role="alert"><p>{failure}</p></Callout>}
      </div>
    </details>
  );
}

function ExecutiveStatusChip({ snapshot }) {
  if (!snapshot) return null;
  if (snapshot.locked) return <StatusBadge tone="locked">Schedule locked</StatusBadge>;
  if (snapshot.published) return <StatusBadge tone="success">Published</StatusBadge>;
  if (snapshot.draft) return <StatusBadge tone="warning">Unpublished draft</StatusBadge>;
  return <StatusBadge tone="neutral">No campaign yet</StatusBadge>;
}

function Shell() {
  const { user, signOut } = useAuth();
  const { pathname } = useLocation();
  const workspace = user && pages.find(p => p.role === user.role && matchPath(p.path, pathname));
  const executive = workspace && user.role === 'Executive';
  const focusedWorkspace = workspace && !executive;
  const campaignDraft = useResource(executive ? '/api/campaign/draft' : null, { scope: 'pathname' });
  const [generation, setGeneration] = useState(0);
  const signInPage = matchPath('/sign-in', pathname);
  const main = useRef(null);

  function skipToContent(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    main.current.focus();
    main.current.scrollIntoView({ block: 'start' });
  }

  function refreshDemo() {
    campaignDraft.reload();
    setGeneration(n => n + 1);
  }

  const navItems = user ? pages.filter(p => p.role === user.role && !p.path.includes(':')) : [];

  return (
    <>
      <a className="skip" href="#main" onClick={skipToContent}>Skip to content</a>
      <header className="topbar">
        <div className="frame bar-inner">
          <Link to="/" className="brand" aria-label="ClubFlow home">
            <span aria-hidden="true" className="mark">CF</span>
            <span>ClubFlow</span>
            <span className="brand-meta" aria-hidden="true">Club Recruitment</span>
          </Link>
          {(user || !signInPage) && (
            <nav aria-label="Main navigation" className="bar-nav">
              {user ? (
                <>
                  {!workspace && (
                    <span className="topbar-user">
                      <span className="topbar-user-role">{user.role}</span>
                      <span>{user.name}</span>
                    </span>
                  )}
                  {workspace ? (
                    <Link to="/">Public campaign</Link>
                  ) : (
                    <Link to={roleHomes[user.role]}>
                      <span>My workspace</span>
                      <IconArrowRight size={14} />
                    </Link>
                  )}
                  <button type="button" className="button button--sm" onClick={signOut}>Sign out</button>
                </>
              ) : (
                <Link className="button primary button--sm" to="/sign-in">Sign in</Link>
              )}
            </nav>
          )}
        </div>
      </header>

      <div className={'frame page-layout' + (executive ? ' workspace' : focusedWorkspace ? ' workspace--focused' : '')}>
        {executive && (
          <aside className="sidebar">
            <div className="account">
              <span className="overline">{user.role}</span>
              <strong className="account-name">{user.name}</strong>
              {campaignDraft.data && (
                <div className="sidebar-stage-status">
                  <ExecutiveStatusChip snapshot={campaignDraft.data} />
                </div>
              )}
            </div>
            <p className="sidebar-section-label" aria-hidden="true">Recruitment stages</p>
            <nav aria-label="Workspace navigation">
              {navItems.map(p => (
                <NavLink key={p.path} to={p.path}>
                  <span className="nav-step-num" aria-hidden="true">{p.step}</span>
                  <span>{p.title}</span>
                </NavLink>
              ))}
            </nav>
          </aside>
        )}

        {focusedWorkspace && (
          <aside className="workspace-bar" aria-label="Workspace account">
            <div className="account">
              <span className="account-role">{user.role}</span>
              <strong className="account-name">{user.name}</strong>
            </div>
            <nav aria-label="Workspace navigation">
              {navItems.map(p => (
                <NavLink key={p.path} to={p.path}>{p.title}</NavLink>
              ))}
            </nav>
          </aside>
        )}

        <main ref={main} id="main" tabIndex="-1">
          <Outlet key={generation} context={{ campaignDraft }} />
          {executive && (
            <DemoControls
              resource={campaignDraft}
              refresh={refreshDemo}
              draftPage={workspace.path === roleHomes.Executive}
            />
          )}
        </main>
      </div>
    </>
  );
}

export function AppRouter() {
  const { token } = useAuth();
  return (
    <Routes>
      <Route element={<Shell key={token ?? 'visitor'} />}>
        <Route path="/sign-in" element={<SignInRoute />} />
        {pages.map(({ path, role, Page }) => (
          <Route key={path} path={path} element={<Guard role={role}><Page /></Guard>} />
        ))}
        <Route
          path="*"
          element={
            <section className="panel status-page">
              <PageTitle title="Page not found" />
              <div className="status-page-icon"><IconInfo size={22} /></div>
              <h1>Page not found</h1>
              <p className="muted">There is no ClubFlow page at this address.</p>
              <Link className="button" to="/">View campaign</Link>
            </section>
          }
        />
      </Route>
    </Routes>
  );
}
