import React, { useEffect, useRef, useState } from 'react';
import { apiRequest } from '../../api.js';
import { Callout } from '../../components/Callout.jsx';
import { IconDownload, IconLock } from '../../components/Icons.jsx';
import { StatusBadge } from '../../components/StatusBadge.jsx';
import { CampaignTime, ErrorState, LoadingState } from '../../ui.jsx';
import { trimReviewText, useReviewResource } from './review-data.js';

function ReviewCv({ path, application }) {
  const cv = useReviewResource(path + '/cv', 'blob');
  const [preview, setPreview] = useState(null);
  useEffect(() => {
    if (cv.data?.type !== 'application/pdf') return;
    const downloadUrl = URL.createObjectURL(cv.data);
    const previewUrl = navigator.pdfViewerEnabled ? URL.createObjectURL(cv.data) : null;
    setPreview({ source: cv.data, downloadUrl, previewUrl });
    return () => {
      URL.revokeObjectURL(downloadUrl);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [cv.data]);

  let content = <LoadingState label="Loading CV PDF…" />;
  if (cv.error) {
    content = <ErrorState message={cv.error.message} onRetry={cv.reload} />;
  } else if (cv.data && cv.data.type !== 'application/pdf') {
    content = <ErrorState message="The server did not return a PDF CV." onRetry={cv.reload} />;
  } else if (preview && preview.source === cv.data) {
    content = (
      <>
        <div className="review-cv-actions">
          <a className="button button--sm" href={preview.downloadUrl} download={application.cvFileName || 'cv.pdf'}>
            <IconDownload size={14} />
            <span>Download CV PDF</span>
          </a>
        </div>
        {preview.previewUrl && (
          <div className="review-cv-frame">
            <iframe title={'CV preview for ' + application.id} src={preview.previewUrl + '#view=FitH&toolbar=0&navpanes=0'} />
          </div>
        )}
      </>
    );
  }
  return (
    <section className="review-cv" aria-label="CV">
      <h3>CV</h3>
      {content}
    </section>
  );
}

function reviewDraft(application) {
  return {
    status: application.status,
    privateNote: application.privateNote ?? '',
    applicantReason: application.applicantReason ?? ''
  };
}

function statusTone(status) {
  if (status === 'Shortlisted') return 'success';
  if (status === 'Rejected') return 'danger';
  return 'neutral';
}

function ScreeningForm({ application, path, locked, onWritingChange, onSaved, onLocked }) {
  const [saved, setSaved] = useState(application);
  const [draft, setDraft] = useState(() => reviewDraft(application));
  const [pending, setPending] = useState('');
  const [failure, setFailure] = useState(null);
  const [conflict, setConflict] = useState(null);
  const [success, setSuccess] = useState('');
  const [serverLocked, setServerLocked] = useState(false);
  const form = useRef(null);
  const alert = useRef(null);
  const conflictAlert = useRef(null);
  const active = useRef(null);
  const fields = failure?.fields ?? {};
  const refreshRequired = conflict?.latest === null;
  const readOnly = locked || saved.locked || serverLocked || refreshRequired;

  const changes = {};
  const note = trimReviewText(draft.privateNote);
  const reason = draft.status === 'Rejected' ? trimReviewText(draft.applicantReason) || null : null;
  if (draft.status !== saved.status) changes.status = draft.status;
  if (note !== (saved.privateNote ?? '')) changes.privateNote = note;
  if (reason !== (saved.applicantReason ?? null)) changes.applicantReason = reason;
  const changed = Object.keys(changes).length > 0;
  const publication = saved.publishedScreening;
  const publishedCurrent = publication?.status === saved.status && publication.applicantReason === saved.applicantReason;
  const canPublish = !refreshRequired && saved.status !== 'Submitted' && !publishedCurrent;

  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    if (pending) return;
    if (failure) {
      const invalid = form.current.querySelector('[aria-invalid="true"]:not(:disabled)');
      (invalid ?? alert.current)?.focus();
    } else if (conflict) {
      conflictAlert.current?.focus();
    }
  }, [conflict, failure, pending]);

  function draftField(name) {
    return {
      id: 'review-' + name,
      value: draft[name],
      onChange: event => {
        const value = event.target.value;
        setDraft(current => ({ ...current, [name]: value }));
        setSuccess('');
      },
      'aria-invalid': fields[name] ? true : undefined,
      'aria-describedby': fields[name] ? 'review-' + name + '-error' : undefined
    };
  }

  function fieldError(name) {
    return fields[name] && <p className="field-error" id={'review-' + name + '-error'}>{fields[name]}</p>;
  }

  async function write(action) {
    const saving = action === 'save';
    const refreshing = action === 'refresh';
    if (active.current || (refreshing ? !refreshRequired : saving ? readOnly || !changed : !canPublish)) return;
    setSuccess('');
    setFailure(null);
    if (saving) {
      const invalid = {};
      if ([...note].length > 2000) invalid.privateNote = 'Enter at most 2,000 characters.';
      if (reason && [...reason].length > 2000) invalid.applicantReason = 'Enter at most 2,000 characters.';
      if (Object.keys(invalid).length) {
        setFailure({ message: 'Check the highlighted fields.', fields: invalid });
        return;
      }
    }

    const controller = new AbortController();
    active.current = controller;
    onWritingChange(true);
    setPending(action);
    const { signal } = controller;

    function applyDetail(replacement) {
      const nextDraft = reviewDraft(replacement);
      if (!saving) {
        for (const field of Object.keys(changes)) nextDraft[field] = draft[field];
      }
      setSaved(replacement);
      setDraft(nextDraft);
    }

    async function refreshScreening(previous) {
      setConflict({ previous, latest: null });
      try {
        const latest = await apiRequest(path, { signal });
        signal.throwIfAborted();
        applyDetail(latest);
        setConflict({ previous, latest });
        onSaved();
      } catch (error) {
        if (!signal.aborted) setFailure({ message: error.message });
      }
    }

    try {
      if (refreshing) {
        await refreshScreening(conflict.previous);
        return;
      }
      const replacement = await apiRequest(path + (saving ? '/screening' : '/screening/publication'), {
        method: saving ? 'PATCH' : 'POST',
        body: saving ? changes : { revision: saved.revision },
        signal
      });
      signal.throwIfAborted();
      applyDetail(replacement);
      if (saving) onSaved();
      setConflict(null);
      setSuccess(saving ? 'Screening saved.' : 'Screening published to this applicant.');
    } catch (error) {
      if (signal.aborted) return;
      if (!saving && error.code === 'STALE_REVISION') await refreshScreening(saved);
      else {
        if (error.code === 'LOCKED') {
          setServerLocked(true);
          onLocked?.();
        }
        setFailure({ message: error.message, fields: error.fields });
      }
    } finally {
      active.current = null;
      if (!controller.signal.aborted) {
        setPending('');
        onWritingChange(false);
      }
    }
  }

  return (
    <section className="review-screening" aria-labelledby="review-screening-title">
      <h3 id="review-screening-title">Screening</h3>
      <dl className="review-screening-summary review-status-compare">
        <div>
          <dt>Saved status</dt>
          <dd><StatusBadge tone={statusTone(saved.status)}>{saved.status}</StatusBadge></dd>
        </div>
        <div>
          <dt>Published status</dt>
          <dd>
            {publication?.status ? (
              <StatusBadge tone={statusTone(publication.status)}>{publication.status}</StatusBadge>
            ) : (
              <StatusBadge tone={saved.status === 'Submitted' ? 'neutral' : 'warning'}>Pending publication</StatusBadge>
            )}
          </dd>
        </div>
        {saved.applicantReason && (
          <div className="summary-full"><dt>Saved applicant reason</dt><dd>{saved.applicantReason}</dd></div>
        )}
        {publication?.applicantReason && (
          <div className="summary-full"><dt>Published applicant reason</dt><dd>{publication.applicantReason}</dd></div>
        )}
      </dl>

      {(locked || saved.locked || serverLocked) && (
        <Callout tone="neutral">
          <p>The confirmed schedule locks screening edits.</p>
        </Callout>
      )}

      <form ref={form} noValidate onSubmit={event => { event.preventDefault(); write('save'); }}>
        <fieldset disabled={readOnly || !!pending}>
          <legend>Edit screening</legend>
          <div className="review-field">
            <label htmlFor="review-status">Decision</label>
            <select {...draftField('status')}>
              {saved.status === 'Submitted' && <option>Submitted</option>}
              <option>Shortlisted</option>
              <option>Rejected</option>
            </select>
            {fieldError('status')}
          </div>

          <div className="review-field review-private-box">
            <div className="review-private-label">
              <label htmlFor="review-privateNote">Private Executive note</label>
              <span className="review-private-pill"><IconLock size={11} /> Internal only</span>
            </div>
            <textarea
              {...draftField('privateNote')}
              rows={3}
              aria-describedby={['review-note-hint', fields.privateNote && 'review-privateNote-error'].filter(Boolean).join(' ')}
            />
            <p className="field-help" id="review-note-hint">Visible to Executives only. Up to 2,000 characters.</p>
            {fieldError('privateNote')}
          </div>

          {draft.status === 'Rejected' && (
            <div className="review-field">
              <label htmlFor="review-applicantReason">Reason for the applicant (optional)</label>
              <textarea
                {...draftField('applicantReason')}
                rows={3}
                aria-describedby={['review-reason-hint', fields.applicantReason && 'review-applicantReason-error'].filter(Boolean).join(' ')}
              />
              <p className="field-help" id="review-reason-hint">Visible to the applicant after publication. Up to 2,000 characters.</p>
              {fieldError('applicantReason')}
            </div>
          )}

          <button type="submit" className="button primary button--sm" disabled={!changed}>
            {pending === 'save' ? 'Saving…' : 'Save screening'}
          </button>
        </fieldset>
      </form>

      <div className="review-publication">
        <div className="review-publication-copy">
          <strong>Applicant visibility</strong>
          <p className="field-help">Publication sends the saved decision and applicant reason to this applicant.</p>
        </div>
        <button type="button" className="button button--sm" disabled={!!pending || !canPublish} onClick={() => write('publish')}>
          {pending === 'publish' ? 'Publishing…' : 'Publish saved screening'}
        </button>
      </div>

      {conflict && (
        <Callout tone="warning" ref={conflictAlert} tabIndex={-1} role="alert" title="Concurrent screening update detected">
          {conflict.latest ? (
            <>
              <p>Screening changed in another tab. Review the current decision and reason before publishing.</p>
              <ul className="review-diff-list">
                <li>Status: {conflict.previous.status} → {conflict.latest.status}</li>
                <li>Applicant reason: {conflict.previous.applicantReason ?? 'None'} → {conflict.latest.applicantReason ?? 'None'}</li>
              </ul>
            </>
          ) : (
            <>
              <p>Screening changed in another tab. Reload the current screening before publishing.</p>
              <button type="button" className="button button--sm" disabled={!!pending} onClick={() => write('refresh')}>
                {pending ? 'Reloading…' : 'Reload screening'}
              </button>
            </>
          )}
        </Callout>
      )}

      {failure && (
        <Callout tone="danger" ref={alert} tabIndex={-1} role="alert">
          <p>{failure.message}</p>
        </Callout>
      )}
      {success && (
        <Callout tone="success" role="status">
          <p className="review-success">{success}</p>
        </Callout>
      )}
    </section>
  );
}

export function ReviewDetail({ id, locked, writing, onWritingChange, onSaved, onLocked, onClose }) {
  const path = '/api/applications/' + encodeURIComponent(id);
  const detail = useReviewResource(path);
  const heading = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => heading.current?.focus(), []);
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !writing) closeRef.current();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [writing]);

  return (
    <aside className="panel review-detail" id="selected-application" aria-labelledby="review-detail-title">
      <header className="review-detail-header">
        <div className="review-detail-title-wrap">
          <p className="overline">Application Inspector</p>
          <h2 id="review-detail-title" tabIndex={-1} ref={heading}>Application {id}</h2>
        </div>
        <button type="button" className="button button--sm" onClick={onClose} disabled={writing}>Close details</button>
      </header>
      {detail.error && <ErrorState message={detail.error.message} onRetry={detail.reload} />}
      {!detail.error && !detail.data && <LoadingState />}
      {detail.data && (
        <>
          <dl className="review-screening-summary review-applicant-meta">
            <div><dt>Applicant</dt><dd>{detail.data.studentName} · <span className="mono">{detail.data.studentNumber}</span></dd></div>
            <div><dt>Position</dt><dd>{detail.data.positionName}</dd></div>
            <div className="summary-full"><dt>Submitted</dt><dd><CampaignTime value={detail.data.submittedAt} /></dd></div>
          </dl>
          <section className="review-motivation">
            <h3>Motivation</h3>
            <p>{detail.data.motivation}</p>
          </section>
          <ReviewCv path={path} application={detail.data} />
          <ScreeningForm
            application={detail.data}
            path={path}
            locked={locked}
            onWritingChange={onWritingChange}
            onSaved={onSaved}
            onLocked={onLocked}
          />
        </>
      )}
    </aside>
  );
}
