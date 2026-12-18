import React from 'react';
import { Link } from 'react-router-dom';
import { IconArrowRight, IconCalendar, IconClock, IconMapPin } from '../../components/Icons.jsx';
import { StatusBadge } from '../../components/StatusBadge.jsx';
import { CampaignTime, EmptyState, Resource, useResource } from '../../ui.jsx';
import './scheduling.css';

export const interviewPath = id => '/interviewer/interviews/' + encodeURIComponent(id);

export function assessmentState(interview) {
  if (interview.assessment) return { label: 'Assessment recorded', tone: 'success' };
  if (interview.canAssess) return { label: 'Ready for assessment', tone: 'info' };
  return { label: 'Assessment not open', tone: 'neutral' };
}

export function MyInterviewsPage() {
  const interviews = useResource('/api/interviews');
  return (
    <Resource title="My interviews" resource={interviews}>
      {({ items, total, confirmed, serverTime }) => (
        <section className="panel scheduling" aria-labelledby="interviews-title">
          <header className="panel-header">
            <div className="panel-header-copy">
              <p className="overline">Interviewer Workspace</p>
              <h1 id="interviews-title">My interviews</h1>
              <p className="muted">Assigned interviews: <strong className="tabular">{total}</strong></p>
            </div>
            {serverTime && (
              <div className="interviewer-clock">
                <IconClock size={14} />
                <span>Server time <CampaignTime value={serverTime} /></span>
              </div>
            )}
          </header>

          {items.length === 0 ? (
            <EmptyState
              message={
                confirmed
                  ? 'No interviews are assigned to you.'
                  : 'Your assignments will appear after the Executive confirms the schedule.'
              }
            />
          ) : (
            <ul className="interview-list">
              {items.map(interview => {
                const state = assessmentState(interview);
                return (
                  <li key={interview.id} className="interview-card">
                    <div className="interview-card-top">
                      <div>
                        <h2>{interview.applicantName} · {interview.positionName}</h2>
                        <p className="field-help">Application <span className="mono">{interview.applicationId}</span></p>
                      </div>
                      <StatusBadge tone={state.tone}>{state.label}</StatusBadge>
                    </div>
                    <dl className="interview-facts">
                      <div>
                        <dt>Application</dt>
                        <dd className="mono">{interview.applicationId}</dd>
                      </div>
                      <div>
                        <dt><IconCalendar size={13} /> Date</dt>
                        <dd className="mono">{interview.date}</dd>
                      </div>
                      <div>
                        <dt><IconClock size={13} /> Time</dt>
                        <dd className="mono">{interview.start}–{interview.end} (UTC+7)</dd>
                      </div>
                      <div>
                        <dt><IconMapPin size={13} /> Room</dt>
                        <dd>{interview.roomName}</dd>
                      </div>
                    </dl>
                    <div className="interview-card-footer">
                      <Link className="button button--sm primary" to={interviewPath(interview.id)}>
                        <span>Open interview</span>
                        <span className="visually-hidden"> {interview.id}</span>
                        <IconArrowRight size={14} />
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      )}
    </Resource>
  );
}
