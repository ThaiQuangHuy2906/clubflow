import React from 'react';
import { Link } from 'react-router-dom';
import { StatusBadge } from '../../components/StatusBadge.jsx';
import { describeIssue, nameOf, slotLabel } from './scheduleText.js';

const actionLabels = { Conflict: 'Resolve', Unassigned: '+ Assign Slot' };
const statusTones = {
  Proposed: 'info',
  Conflict: 'danger',
  Unassigned: 'warning',
  Confirmed: 'success'
};

export const rowActionId = applicationId => 'row-action-' + applicationId;

export function Counts({ counts }) {
  const items = [
    ['Total', counts.total, ''],
    ['Proposed', counts.proposed, counts.proposed > 0 ? 'info' : ''],
    ['Conflict', counts.conflict, counts.conflict > 0 ? 'danger' : ''],
    ['Unassigned', counts.unassigned, counts.unassigned > 0 ? 'warning' : ''],
    ['Confirmed', counts.confirmed, counts.confirmed > 0 ? 'success' : '']
  ];
  return (
    <dl className="kpi-grid schedule-counts">
      {items.map(([label, value, tone]) => (
        <div key={label} className={'kpi-tile' + (tone ? ` kpi-tile--${tone}` : '')}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ScheduleTable({ view, catalog, editable, actionsDisabled, editingId, labelledBy, onEdit }) {
  if (view.rows.length === 0) {
    return (
      <div className="state-box">
        <p className="state">
          No applications are shortlisted yet, so there is nothing to schedule.{' '}
          <Link to="/executive/applications">Open application review</Link> to shortlist candidates.
        </p>
      </div>
    );
  }
  return (
    <>
      <p className="table-scroll-hint field-help">Scroll table horizontally to view time, interviewer, room, and status.</p>
      <div className="table-scroll" role="region" aria-labelledby={labelledBy} tabIndex="0">
        <table className="schedule-table">
        <thead>
          <tr>
            <th scope="col">Application</th>
            <th scope="col">Applicant and position</th>
            <th scope="col">Time</th>
            <th scope="col">Interviewer</th>
            <th scope="col">Room</th>
            <th scope="col">Status and reason</th>
          </tr>
        </thead>
        <tbody>
          {view.rows.map(row => {
            const isEditing = editingId === row.applicationId;
            const statusKey = row.status.toLowerCase();
            const actionTone = row.status === 'Conflict' ? ' button--danger' : '';
            return (
              <tr
                key={row.applicationId}
                className={`row-status-${statusKey}${isEditing ? ' editing' : ''}`}
              >
                <th scope="row">
                  <span className="row-id mono">{row.applicationId}</span>
                  <button
                    type="button"
                    className={`button button--sm row-action${actionTone}`}
                    id={rowActionId(row.applicationId)}
                    disabled={!editable || actionsDisabled}
                    onClick={() => onEdit(row.applicationId)}
                  >
                    {actionLabels[row.status] ?? 'Edit'}
                    <span className="visually-hidden"> {row.applicationId}</span>
                  </button>
                </th>
                <td>
                  <span className="cell-primary">{row.applicantName}</span>
                  <span className="cell-detail">{row.positionName}</span>
                </td>
                <td className="nowrap mono">{row.slotId ? slotLabel(row.slotId) : '—'}</td>
                <td>{row.interviewerId ? nameOf(catalog.interviewers, row.interviewerId) : '—'}</td>
                <td className="nowrap">{row.roomId ? nameOf(catalog.rooms, row.roomId) : '—'}</td>
                <td className="status-cell">
                  <StatusBadge tone={statusTones[row.status] ?? 'neutral'} className={'badge-' + statusKey}>
                    {row.status}
                  </StatusBadge>
                  {row.issues.length > 0 && (
                    <ul className="issue-list">
                      {row.issues.map(issue => (
                        <li key={issue.code + issue.resourceId + issue.applicationIds.join()}>
                          {describeIssue(issue, row, view, catalog)}
                        </li>
                      ))}
                    </ul>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
        </table>
      </div>
    </>
  );
}
