import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../../api.js';
import { useAuth } from '../../auth.jsx';
import { Callout } from '../../components/Callout.jsx';
import { IconArrowLeft, IconCalendar, IconFileText, IconUpload, IconUsers } from '../../components/Icons.jsx';
import { StatusBadge } from '../../components/StatusBadge.jsx';
import { CampaignTime, Denied, EmptyState, ErrorState, Resource, useResource } from '../../ui.jsx';
import './apply.css';

const MIN_WINDOWS = 3;
const MAX_WORDS = 300;
const MAX_CV_BYTES = 5 * 1024 * 1024;
const identityFields = [
  ['studentName', 'Full name'],
  ['studentNumber', 'Student number'],
  ['faculty', 'Faculty']
];

const trimText = value => value.replace(/^[\s\u0085]+|[\s\u0085]+$/gu, '');
const wordCount = value => value ? value.split(/[\s\u0085]+/u).length : 0;
const fieldId = name => 'apply-' + name;

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function validEmail(value) {
  const [local, domain, extra] = value.split('@');
  const atom = /^[\p{L}\p{M}\p{N}!#$%&'*+/=?^_\x60{|}~-]+$/u;
  if ([...value].length > 254 || extra !== undefined || !domain ||
      !local.split('.').every(part => atom.test(part)) || !/^[\p{L}\p{M}\p{N}.-]+$/u.test(domain)) {
    return false;
  }
  try {
    const labels = new URL('http://' + domain).hostname.split('.');
    return labels.length >= 2 && labels.every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label));
  } catch {
    return false;
  }
}

async function cvError(file) {
  if (!file?.size) return 'Choose a nonempty PDF CV.';
  if (file.size > MAX_CV_BYTES) return 'The CV must be no larger than 5 MB.';
  const invalidPdf = 'Choose a file with a valid PDF signature.';
  try {
    if (await file.slice(0, 5).text() !== '%PDF-') return invalidPdf;
  } catch {
    return 'The CV could not be read. Choose the file again.';
  }
}

function fieldProps(name, errors, hintId) {
  return {
    ...describedField(name, errors, hintId),
    'aria-invalid': errors[name] ? true : undefined
  };
}

function describedField(name, errors, hintId) {
  const describedBy = [hintId, errors[name] && fieldId(name) + '-error'].filter(Boolean).join(' ');
  return { id: fieldId(name), 'aria-describedby': describedBy || undefined };
}

function FieldError({ name, errors }) {
  return errors[name] && <p className="field-error" id={fieldId(name) + '-error'}>{errors[name]}</p>;
}

function ApplicationForm({ position, profile, windows }) {
  const navigate = useNavigate();
  const [words, setWords] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);
  const [cvFile, setCvFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState(null);
  const formRef = useRef(null);
  const active = useRef(null);
  const errors = failure?.fields ?? {};

  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    if (!failure || pending) return;
    const target = formRef.current.querySelector('[aria-invalid="true"], [data-invalid]') ??
      formRef.current.querySelector('[role="alert"]');
    target?.focus();
  }, [failure, pending]);

  function clearFieldError(name) {
    setFailure(current => {
      if (!current?.fields?.[name]) return current;
      const nextFields = { ...current.fields };
      delete nextFields[name];
      if (!Object.keys(nextFields).length && current.message === 'Check the highlighted fields.') return null;
      return { ...current, fields: nextFields };
    });
  }

  function updateSelectedWindows() {
    if (!formRef.current) return;
    const count = formRef.current.querySelectorAll('input[name="availabilityWindowIds"]:checked').length;
    setSelectedCount(count);
    if (count >= MIN_WINDOWS) clearFieldError('availabilityWindowIds');
  }

  async function submit(event) {
    event.preventDefault();
    if (active.current) return;

    const input = new FormData(event.currentTarget);
    const phone = trimText(input.get('phone'));
    const email = trimText(input.get('email'));
    const motivation = trimText(input.get('motivation'));
    const chosen = input.getAll('availabilityWindowIds');
    const cv = input.get('cv');
    const offered = new Set(windows.map(window => window.id));
    const fields = {};

    if (!validEmail(email)) fields.email = 'Enter a valid email address of up to 254 characters.';
    if (!/^\+?\d{7,15}$/.test(phone)) fields.phone = 'Enter 7 to 15 digits, with an optional leading +.';
    if (!motivation || wordCount(motivation) > MAX_WORDS) fields.motivation = 'Enter 1 to 300 words.';
    if (chosen.length < MIN_WINDOWS || new Set(chosen).size !== chosen.length || chosen.some(id => !offered.has(id))) {
      fields.availabilityWindowIds = 'Select at least three different offered windows.';
    }

    const controller = new AbortController();
    active.current = controller;
    setPending(true);
    setFailure(null);
    try {
      const invalidCv = await cvError(cv);
      controller.signal.throwIfAborted();
      if (invalidCv) fields.cv = invalidCv;
      if (Object.keys(fields).length) {
        setFailure({ fields, message: 'Check the highlighted fields.' });
        return;
      }

      const body = new FormData();
      body.set('positionId', position.id);
      body.set('phone', phone);
      body.set('email', email);
      body.set('motivation', motivation);
      body.set('cv', cv);
      for (const id of chosen) body.append('availabilityWindowIds', id);
      const { id } = await apiRequest('/api/applications', { method: 'POST', body, signal: controller.signal });
      controller.signal.throwIfAborted();
      navigate('/me/applications/' + encodeURIComponent(id));
    } catch (error) {
      if (controller.signal.aborted) return;
      const applicationId = error.fields?.applicationId;
      if (error.status === 409 && error.code === 'DUPLICATE_APPLICATION' &&
          typeof applicationId === 'string' && /^A\d+$/.test(applicationId)) {
        navigate('/me/applications/' + encodeURIComponent(applicationId));
        return;
      }
      setFailure({ fields: error.fields, message: error.message });
    } finally {
      active.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  const wordTone = words > MAX_WORDS ? 'danger' : words >= 270 ? 'warning' : 'neutral';

  return (
    <form ref={formRef} className="apply-form" noValidate onSubmit={submit}>
      <fieldset className="apply-controls" disabled={pending}>
        <legend className="sr-only">Application details</legend>
        {errors.positionId && (
          <div tabIndex={-1} data-invalid="" {...describedField('positionId', errors)}>
            <FieldError name="positionId" errors={errors} />
          </div>
        )}

        <section className="apply-section">
          <div className="apply-section-head">
            <h2>1. Applicant profile</h2>
            <p className="field-help">Student record fields are prefilled from your account. Email and phone changes apply to this application only.</p>
          </div>
          <div className="apply-identity-grid">
            {identityFields.map(([name, label]) => (
              <div className="apply-field" key={name}>
                <label htmlFor={fieldId(name)}>{label}</label>
                <input {...fieldProps(name, errors)} value={profile[name]} readOnly />
                <FieldError name={name} errors={errors} />
              </div>
            ))}
          </div>
          <div className="apply-profile">
            <div className="apply-field">
              <label htmlFor={fieldId('email')}>Email address</label>
              <input
                {...fieldProps('email', errors)}
                name="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                defaultValue={profile.email}
                required
                onChange={() => clearFieldError('email')}
              />
              <FieldError name="email" errors={errors} />
            </div>
            <div className="apply-field">
              <label htmlFor={fieldId('phone')}>Phone number</label>
              <input
                {...fieldProps('phone', errors)}
                name="phone"
                type="tel"
                autoComplete="tel"
                defaultValue={profile.phone}
                required
                onChange={() => clearFieldError('phone')}
              />
              <FieldError name="phone" errors={errors} />
            </div>
          </div>
        </section>

        <fieldset
          className="apply-section apply-windows"
          tabIndex={-1}
          data-invalid={errors.availabilityWindowIds ? '' : undefined}
          {...describedField('availabilityWindowIds', errors, 'apply-windows-hint')}
        >
          <legend>2. Interview availability</legend>
          <div className="apply-windows-subhead">
            <p className="field-help" id="apply-windows-hint">Choose at least three windows. All times are UTC+7.</p>
            <StatusBadge tone={selectedCount >= MIN_WINDOWS ? 'success' : 'neutral'} icon={IconCalendar}>
              {selectedCount} / {MIN_WINDOWS} min selected
            </StatusBadge>
          </div>
          <FieldError name="availabilityWindowIds" errors={errors} />
          <div className="apply-window-options" onChange={updateSelectedWindows}>
            {windows.map(({ id, date, start, end }) => (
              <label key={id} className="apply-window-card">
                <input type="checkbox" name="availabilityWindowIds" value={id} />
                <span className="apply-window-copy">
                  <time className="apply-window-date" dateTime={date}>{date}</time>
                  <span className="apply-window-time mono">{start}–{end}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <section className="apply-section">
          <div className="apply-section-head apply-section-head--row">
            <div>
              <h2>3. Statement &amp; CV</h2>
              <p className="field-help">Share why you want to join this position and attach your CV as a PDF file.</p>
            </div>
            <StatusBadge tone={wordTone} icon={false}>
              {words} / {MAX_WORDS} words
            </StatusBadge>
          </div>

          <div className="apply-field">
            <label htmlFor={fieldId('motivation')}>Motivation</label>
            <textarea
              {...fieldProps('motivation', errors, 'apply-word-count')}
              name="motivation"
              rows={5}
              placeholder="Describe your relevant experience, interests, and what you hope to contribute to the club..."
              required
              onChange={event => {
                setWords(wordCount(trimText(event.target.value)));
                clearFieldError('motivation');
              }}
            />
            <p className="field-help tabular" id="apply-word-count">{words} / {MAX_WORDS} words</p>
            <FieldError name="motivation" errors={errors} />
          </div>

          <div className="apply-field">
            <label htmlFor={fieldId('cv')}>CV</label>
            <div
              className={'apply-file-drop' + (isDragging ? ' is-dragging' : '') + (errors.cv ? ' has-error' : cvFile ? ' has-file' : '')}
              onDragEnter={() => { if (!pending) setIsDragging(true); }}
              onDragOver={() => { if (!pending) setIsDragging(true); }}
              onDragLeave={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsDragging(false);
              }}
              onDrop={() => setIsDragging(false)}
            >
              <input
                {...fieldProps('cv', errors, 'apply-cv-hint')}
                className="apply-file-native"
                name="cv"
                type="file"
                required
                onChange={event => {
                  setCvFile(event.target.files?.[0] ?? null);
                  setIsDragging(false);
                  clearFieldError('cv');
                }}
              />
              <div className="apply-file-visual" aria-hidden="true">
                <span className="apply-file-icon">
                  {cvFile ? <IconFileText size={20} /> : <IconUpload size={20} />}
                </span>
                <div className="apply-file-copy">
                  {cvFile ? (
                    <>
                      <strong className="apply-file-name">{cvFile.name}</strong>
                      <span className="field-help">{formatBytes(cvFile.size)} · Click or drop to replace file</span>
                    </>
                  ) : (
                    <>
                      <strong className="apply-file-name">Choose a PDF CV</strong>
                      <span className="field-help">Click or drop a PDF file here</span>
                    </>
                  )}
                </div>
                <span className="button button--sm apply-file-btn">{cvFile ? 'Replace PDF' : 'Browse PDF'}</span>
              </div>
            </div>
            <p className="field-help" id="apply-cv-hint">PDF only, up to 5 MB (5,242,880 bytes).</p>
            <FieldError name="cv" errors={errors} />
          </div>
        </section>
      </fieldset>

      {failure && (
        <Callout tone="danger" role="alert" tabIndex={-1}>
          <p>{failure.message}</p>
        </Callout>
      )}

      <div className="apply-footer">
        <Link className="button" to="/">
          <IconArrowLeft size={14} />
          <span>View campaign</span>
        </Link>
        <button className="button primary" type="submit" disabled={pending}>
          {pending ? 'Submitting…' : 'Submit application'}
        </button>
      </div>
    </form>
  );
}

export function ApplyPage() {
  const { positionId } = useParams();
  const { user } = useAuth();
  const applicant = user?.role === 'Applicant';
  const resource = useResource(applicant ? '/api/campaign' : null);
  if (!applicant) return <Denied />;

  const { campaign, acceptingApplications, profile, availabilityWindows = [] } = resource.data ?? {};
  const position = campaign?.departments.flatMap(department => department.positions).find(p => p.id === positionId);
  const department = campaign?.departments.find(d => d.positions.some(p => p.id === positionId));
  const title = position ? 'Apply for ' + position.name : 'Apply for a position';
  let unavailable;
  if (!campaign) {
    unavailable = <EmptyState message="No recruitment campaign has been published yet." />;
  } else if (!position) {
    unavailable = <EmptyState message="This position is unavailable in the current campaign." />;
  } else if (!acceptingApplications) {
    unavailable = (
      <Callout tone="neutral" title="Applications are currently closed">
        <p>The campaign is currently closed to applications.</p>
        <dl className="apply-intake">
          <dt>Opens</dt><dd><CampaignTime value={campaign.opensAt} /></dd>
          <dt>Closes</dt><dd><CampaignTime value={campaign.closesAt} /></dd>
        </dl>
      </Callout>
    );
  } else if (!profile) {
    unavailable = <ErrorState message="Your applicant profile could not be loaded." onRetry={resource.reload} />;
  } else if (new Set(availabilityWindows.map(window => window.id)).size < MIN_WINDOWS) {
    unavailable = <EmptyState message="Applications require three interview windows. The campaign has not offered enough windows yet." />;
  }

  return (
    <Resource title={title} resource={resource}>
      {() => (
        <section className="panel apply-page">
          <header className="apply-header">
            <div className="apply-header-copy">
              {department && <p className="overline">{department.name}</p>}
              <h1>{title}</h1>
              {position && <p className="muted">{campaign.name}</p>}
            </div>
            {position && (
              <div className="apply-position-meta">
                <span className="apply-meta-pill"><IconUsers size={13} /> Quota {position.quota}</span>
                {position.requirements && (
                  <p className="field-help"><strong>Requirements:</strong> {position.requirements}</p>
                )}
              </div>
            )}
          </header>
          {unavailable ?? <ApplicationForm key={position.id} position={position} profile={profile} windows={availabilityWindows} />}
          {unavailable && <Link className="button" to="/">View campaign</Link>}
        </section>
      )}
    </Resource>
  );
}
