import React, { useState } from 'react';
import { apiRequest } from '../../api.js';
import { IconDownload } from '../../components/Icons.jsx';
import { saveBlob } from './download.js';
import { useExclusiveRequest } from './useExclusiveRequest.js';

export function ExportButton({ unsaved }) {
  const [pending, run] = useExclusiveRequest();
  const [failure, setFailure] = useState(null);

  function download() {
    run('export', async signal => {
      setFailure(null);
      try {
        saveBlob(await apiRequest('/api/schedule/export', { responseType: 'blob', signal }), 'schedule.csv');
      } catch (error) {
        if (!signal.aborted) setFailure(error.message);
      }
    });
  }

  return (
    <div className="schedule-export">
      <button
        type="button"
        className="button button--sm"
        onClick={download}
        disabled={unsaved || !!pending}
        aria-describedby="export-help"
      >
        <IconDownload size={14} />
        <span>{pending ? 'Exporting…' : 'Export CSV'}</span>
      </button>
      <p className="field-help" id="export-help">
        {unsaved
          ? 'Save or discard your changes before exporting: the file contains the saved schedule.'
          : 'Exports the saved schedule.'}
      </p>
      {failure && <p className="field-error" role="alert">{failure}</p>}
    </div>
  );
}
