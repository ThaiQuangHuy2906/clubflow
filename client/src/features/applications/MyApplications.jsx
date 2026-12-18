import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { IconArrowLeft, IconArrowRight, IconBell, IconCalendar, IconMapPin } from '../../components/Icons.jsx';
import { StatusBadge } from '../../components/StatusBadge.jsx';
import { CampaignTime, EmptyState, ErrorState, LoadingState, Resource, useResource } from '../../ui.jsx';
import './my-applications.css';

function InterviewSlot({ interview }) {
  const { date, start, end, roomName } = interview;
  return (
    <div className="application-interview-slot">
      <span className="slot-line">
        <IconCalendar size={14} />
        <span>
          <time dateTime={date}>{date}</time> · <span className="application-time-range mono">
            <time dateTime={start}>{start}</time>–<time dateTime={end}>{end}</time>
          </span> (UTC+7)
        </span>
      </span>
      <span className="slot-line application-room">
        <IconMapPin size={14} />
        <span>{roomName}</span>
      </span>
    </div>
  );
}

function screeningTone(status) {
  if (status === 'Shortlisted') return 'success';
  if (status === 'Rejected') return 'danger';
  return 'neutral';
}

function ApplicationProgress({ application, showPending = false }) {
  const { status, applicantReason, interview, result } = application;
  const rejected = status === 'Rejected';
  const showUnreleased = showPending && !rejected;
  return (
    <dl className="application-progress">
      <div className="progress-cell">
        <dt>Screening status</dt>
        <dd>
          <StatusBadge tone={screeningTone(status)} data-screening={status}>
            {rejected ? 'Rejected at CV screening' : status}
          </StatusBadge>
          {rejected && applicantReason && <p className="application-reason">{applicantReason}</p>}
        </dd>
      </div>
      {(interview || showUnreleased) && (
        <div className="progress-cell">
          <dt>Interview</dt>
          <dd>
            {interview ? <InterviewSlot interview={interview} /> : <span className="muted">Awaiting schedule confirmation.</span>}
          </dd>
        </div>
      )}
      {(result || showUnreleased) && (
        <div className="progress-cell">
          <dt>Final result</dt>
          <dd>
            {result ? (
              <StatusBadge tone={result === 'Pass' ? 'success' : 'danger'} data-result={result}>
                {result}
              </StatusBadge>
            ) : (
              <span className="muted">Awaiting final results publication.</span>
            )}
          </dd>
        </div>
      )}
    </dl>
  );
}

function ApplicationNotifications({ applications }) {
  const { data, error, reload } = useResource('/api/notifications');
  const positions = new Map(applications.map(application => [application.id, application.positionName]));
  return (
    <section className="application-notifications" aria-labelledby="application-notifications-title">
      <div className="notifications-head">
        <h2 id="application-notifications-title">
          <IconBell size={17} />
          <span>Notifications</span>
        </h2>
        {data && data.items.length > 0 && (
          <StatusBadge tone="info" icon={false}>{data.items.length} {data.items.length === 1 ? 'update' : 'updates'}</StatusBadge>
        )}
      </div>
      {error && <ErrorState message={error.message} onRetry={reload} />}
      {!error && !data && <LoadingState />}
      {data && (
        data.items.length ? (
          <ul className="record-list notification-feed">
            {data.items.map(notice => (
              <li key={notice.id} className="notification-item">
                <div className="notification-item-main">
                  <StatusBadge tone={notice.result === 'Pass' ? 'success' : 'danger'}>{notice.result}</StatusBadge>
                  <Link className="notification-link" to={'/me/applications/' + encodeURIComponent(notice.applicationId)}>
                    Final result for {positions.get(notice.applicationId) ?? notice.applicationId} · {notice.result}
                  </Link>
                </div>
                <p className="field-help"><CampaignTime value={notice.createdAt} /></p>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState message="You have no notifications yet." />
        )
      )}
    </section>
  );
}

export function MyApplicationsPage() {
  const applications = useResource('/api/applications');
  return (
    <Resource title="My applications" resource={applications}>
      {({ items, total }) => (
        <section className="panel my-applications">
          <header className="panel-header">
            <div className="panel-header-copy">
              <p className="overline">Applicant Portal</p>
              <h1>My applications</h1>
              <p className="muted tabular">{total} {total === 1 ? 'application' : 'applications'}</p>
            </div>
            <Link className="button button--sm" to="/">
              <span>Browse open positions</span>
              <IconArrowRight size={14} />
            </Link>
          </header>

          {items.length ? (
            <ul className="record-list application-records">
              {items.map(application => (
                <li key={application.id} className="application-card">
                  <div className="application-card-head">
                    <h2>
                      <Link className="application-card-link" to={'/me/applications/' + encodeURIComponent(application.id)}>
                        <span>{application.positionName} · <span className="mono">{application.id}</span></span>
                        <span className="application-open-cue" aria-hidden="true">
                          <span>View details</span>
                          <IconArrowRight size={14} />
                        </span>
                      </Link>
                    </h2>
                  </div>
                  <ApplicationProgress application={application} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState message="You have no applications yet." />
          )}

          <ApplicationNotifications applications={items} />
        </section>
      )}
    </Resource>
  );
}

export function MyApplicationPage() {
  const { id } = useParams();
  const resource = useResource('/api/applications/' + encodeURIComponent(id));
  const title = resource.data ? resource.data.positionName + ' application' : 'Application details';
  return (
    <Resource title={title} resource={resource}>
      {application => (
        <section className="panel my-applications">
          <header className="panel-header">
            <div className="panel-header-copy">
              <p className="overline">Applicant Portal</p>
              <h1>{title}</h1>
              <p className="muted">Application <span className="mono">{application.id}</span></p>
            </div>
            <Link className="button button--sm" to="/me/applications">
              <IconArrowLeft size={14} />
              <span>Back to my applications</span>
            </Link>
          </header>

          <ApplicationProgress application={application} showPending />

          <section className="application-submission">
            <h2>Submitted information</h2>
            <dl className="application-snapshot">
              <div><dt>Submitted on</dt><dd><CampaignTime value={application.submittedAt} /></dd></div>
              <div><dt>Full name</dt><dd>{application.studentName}</dd></div>
              <div><dt>Student number</dt><dd className="mono">{application.studentNumber}</dd></div>
              <div><dt>Faculty</dt><dd>{application.faculty}</dd></div>
              <div><dt>Email address</dt><dd>{application.email}</dd></div>
              <div><dt>Phone number</dt><dd className="mono">{application.phone}</dd></div>
              <div><dt>CV file</dt><dd className="mono">{application.cvFileName}</dd></div>
              <div className="application-motivation"><dt>Motivation</dt><dd>{application.motivation}</dd></div>
            </dl>
          </section>
        </section>
      )}
    </Resource>
  );
}
