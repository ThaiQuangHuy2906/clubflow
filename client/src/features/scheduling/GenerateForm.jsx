import React, { useRef, useState } from 'react';
import { Callout } from '../../components/Callout.jsx';
import { Field } from './Field.jsx';
import { windowFitsSlot } from './scheduleText.js';

const durations = [15, 20, 30];
const fieldIds = { start: 'schedule-start', end: 'schedule-end', duration: 'schedule-duration' };
const serverFieldMap = {
  'window.start': 'start', 'window.end': 'end', 'window.date': 'start', window: 'start', durationMinutes: 'duration'
};

function validate(values, settings) {
  const errors = {};
  const duration = Number(values.duration);
  if (!durations.includes(duration)) errors.duration = 'Choose 15, 20 or 30 minutes.';
  if (!values.start) errors.start = 'Enter a start time.';
  else if (values.start < settings.start || values.start >= settings.end) errors.start = `Start between ${settings.start} and ${settings.end}.`;
  if (!values.end) errors.end = 'Enter an end time.';
  else if (values.end > settings.end) errors.end = `End at or before ${settings.end}.`;
  else if (values.start && values.end <= values.start) errors.end = 'End after the start time.';
  if (!errors.start && !errors.end && !errors.duration && !windowFitsSlot(settings, duration, values.start, values.end)) {
    errors.end = `The window must contain at least one whole ${duration}-minute slot counted from ${settings.start}.`;
  }
  return errors;
}

// The page owns the typed values, so confirmation knows about settings that were not generated yet.
// `onGenerate` resolves to the request error, or null on success.
export function GenerateForm({ values, settings, disabled, busy, generating, blockedByEdit, emphasize = false, onChange, onGenerate }) {
  const [tried, setTried] = useState(false);
  const [serverErrors, setServerErrors] = useState({});
  const [failure, setFailure] = useState(null);
  const form = useRef(null);

  const errors = { ...(tried ? validate(values, settings) : {}), ...serverErrors };

  function change(name, value) {
    onChange({ ...values, [name]: value });
    setServerErrors(({ [name]: _, ...rest }) => rest);
  }

  async function submit(event) {
    event.preventDefault();
    if (busy || disabled || blockedByEdit) return;
    setTried(true);
    const local = validate(values, settings);
    if (Object.keys(local).length) {
      form.current.querySelector('#' + fieldIds[Object.keys(fieldIds).find(k => local[k])])?.focus();
      return;
    }
    setFailure(null);
    setServerErrors({});
    const error = await onGenerate({ start: values.start, end: values.end, durationMinutes: Number(values.duration) });
    if (!error) return;
    const mapped = {};
    for (const [key, message] of Object.entries(error.fields ?? {})) {
      const field = serverFieldMap[key];
      if (field && !mapped[field]) mapped[field] = message;
    }
    setServerErrors(mapped);
    setFailure(error.message);
  }

  return (
    <form ref={form} className="schedule-form" noValidate onSubmit={submit} aria-labelledby="generate-title">
      <div className="schedule-form-head">
        <div>
          <h2 id="generate-title">Generate a draft</h2>
          <p className="field-help">
            Setup allows <span className="mono">{settings.start}–{settings.end}</span>. Generating replaces the preview. Use Save Changes to keep the assignments.
          </p>
        </div>
        <button
          type="submit"
          className={'button' + (emphasize ? ' primary' : '')}
          disabled={disabled || busy || blockedByEdit}
          aria-describedby={blockedByEdit ? 'unapplied-help' : undefined}
        >
          {generating ? 'Generating…' : 'Generate Draft'}
        </button>
      </div>
      <div className="schedule-fields">
        <Field id="schedule-date" label="Interview date" help="Set in interview setup.">
          <input type="date" value={settings.date} readOnly />
        </Field>
        <Field id={fieldIds.start} label="Window start" error={errors.start}>
          <input type="time" step="60" value={values.start} disabled={disabled || busy} onChange={e => change('start', e.target.value)} />
        </Field>
        <Field id={fieldIds.end} label="Window end" error={errors.end}>
          <input type="time" step="60" value={values.end} disabled={disabled || busy} onChange={e => change('end', e.target.value)} />
        </Field>
        <Field id={fieldIds.duration} label="Slot duration" error={errors.duration} help="Updates campaign setup.">
          <select value={values.duration} disabled={disabled || busy} onChange={e => change('duration', e.target.value)}>
            {durations.map(d => <option key={d} value={d}>{d} minutes</option>)}
          </select>
        </Field>
      </div>
      {generating && <p role="status" className="field-help">Generating the draft…</p>}
      {failure && <Callout tone="danger" role="alert"><p>{failure}</p></Callout>}
    </form>
  );
}
