import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../auth.jsx';
import { IconArrowRight, IconCalendar, IconClock, IconFileText, IconUsers } from '../../components/Icons.jsx';
import { StatusBadge } from '../../components/StatusBadge.jsx';
import { EmptyState, FeaturePage, Resource, useResource } from '../../ui.jsx';
import { formatCampaignDeadline } from './campaignDeadline.js';
import './public-campaign.css';

function IntakeTime({ value }) {
  if (!value) return 'Not set';
  const { text, dateTime } = formatCampaignDeadline(value);
  return dateTime ? <time dateTime={dateTime}>{text}</time> : <data value={value}>{text}</data>;
}

function positionNameKey(name) {
  return name.normalize().trim().replace(/\s+/g, ' ').toLowerCase();
}

function CampaignPositions({ departments, canApply }) {
  const positions = departments.flatMap(department => department.positions);
  const nameCounts = new Map();
  for (const { name } of positions) {
    const key = positionNameKey(name);
    nameCounts.set(key, (nameCounts.get(key) ?? 0) + 1);
  }
  return (
    <section className="panel position-panel">
      <div className="panel-header">
        <div className="panel-header-copy">
          <h2>Positions ({positions.length})</h2>
          <p className="muted">Explore open roles by department and review each position&apos;s requirements before applying.</p>
        </div>
      </div>
      {departments.length === 0 && <EmptyState message="No positions are listed for this campaign." />}
      {departments.map(department => (
        <section className="department" key={department.id}>
          <div className="department-head">
            <h3>{department.name || 'Unnamed department'}</h3>
            <span className="department-count">{department.positions.length} {department.positions.length === 1 ? 'role' : 'roles'}</span>
          </div>
          {department.positions.length === 0 ? (
            <EmptyState message="No positions are listed for this department." />
          ) : (
            <ul className="position-list">
              {department.positions.map(position => (
                <li className="position-row" key={position.id}>
                  <div className="position-main">
                    <div className="position-title-row">
                      <h4>{position.name || 'Unnamed position'}</h4>
                      <span className="position-quota-pill" aria-hidden="true">
                        <IconUsers size={13} />
                        <span>Quota {position.quota || 'Not set'}</span>
                      </span>
                    </div>
                    {position.description && <p className="campaign-copy position-desc">{position.description}</p>}
                    <dl className="position-details">
                      <div className="sr-only"><dt>Quota</dt><dd>{position.quota || 'Not set'}</dd></div>
                      <div>
                        <dt>Requirements</dt>
                        <dd className="campaign-copy">{position.requirements || 'Not specified'}</dd>
                      </div>
                    </dl>
                  </div>
                  {canApply && (
                    <Link
                      className="button primary position-apply"
                      to={'/apply/' + encodeURIComponent(position.id)}
                      aria-label={
                        nameCounts.get(positionNameKey(position.name)) > 1
                          ? `Apply for ${position.name}, ${department.name} (${position.id})`
                          : 'Apply for ' + position.name
                      }
                    >
                      <span>Apply</span>
                      <IconArrowRight size={14} />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </section>
  );
}

export function PublicCampaignPage() {
  const resource = useResource('/api/campaign');
  const { user } = useAuth();
  const title = resource.data?.campaign?.name ?? 'Recruitment campaign';
  return (
    <Resource title={title} resource={resource}>
      {({ campaign, acceptingApplications }) => {
        if (!campaign) {
          return (
            <FeaturePage title={title}>
              <EmptyState message="No campaign has been published yet. Check back here for recruitment dates and positions." />
            </FeaturePage>
          );
        }
        return (
          <CampaignDetails
            campaign={campaign}
            acceptingApplications={acceptingApplications}
            canApply={acceptingApplications && (!user || user.role === 'Applicant')}
            isVisitor={!user}
          />
        );
      }}
    </Resource>
  );
}

export function CampaignDetails({ campaign, acceptingApplications, canApply = false, isVisitor = false }) {
  const allPositions = campaign.departments.flatMap(d => d.positions);
  const totalQuota = allPositions.reduce((sum, p) => sum + (Number.isFinite(Number(p.quota)) && Number(p.quota) > 0 ? Number(p.quota) : 0), 0);

  return (
    <div className="public-campaign">
      <header className="panel campaign-hero">
        <div className="campaign-hero-meta">
          <p className="overline">{campaign.hostClub}</p>
          {typeof acceptingApplications === 'boolean' && (
            <StatusBadge tone={acceptingApplications ? 'success' : 'neutral'}>
              {acceptingApplications ? 'Open for applications' : 'Intake closed'}
            </StatusBadge>
          )}
        </div>
        <h1>{campaign.name}</h1>
        <p className="intro campaign-copy">{campaign.description}</p>
        <dl className="campaign-highlights" aria-label="Campaign overview">
          <div>
            <dt>Departments</dt>
            <dd>{campaign.departments.length}</dd>
          </div>
          <div>
            <dt>Positions</dt>
            <dd>{allPositions.length}</dd>
          </div>
          {totalQuota > 0 && (
            <div>
              <dt>Total quota</dt>
              <dd>{totalQuota}</dd>
            </div>
          )}
          <div>
            <dt>Closes</dt>
            <dd className="highlight-time"><IntakeTime value={campaign.closesAt} /></dd>
          </div>
        </dl>
      </header>

      <div className="campaign-columns">
        <CampaignPositions departments={campaign.departments} canApply={canApply} />
        <aside className="panel intake" aria-labelledby="intake-heading">
          <div className="intake-header">
            <h2 id="intake-heading">Application window</h2>
          </div>
          <dl className="intake-timeline">
            <div className="intake-row">
              <dt><IconCalendar size={14} /> <span>Opens</span></dt>
              <dd><IntakeTime value={campaign.opensAt} /></dd>
            </div>
            <div className="intake-row">
              <dt><IconClock size={14} /> <span>Closes</span></dt>
              <dd><IntakeTime value={campaign.closesAt} /></dd>
            </div>
          </dl>
          <div className="intake-instructions">
            <h3><IconFileText size={15} /> <span>How to apply</span></h3>
            <p className="muted campaign-copy">{campaign.instructions}</p>
          </div>
          {isVisitor && acceptingApplications && (
            <p className="intake-note muted">
              Choose any open position to sign in and complete your application with a PDF CV.
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
