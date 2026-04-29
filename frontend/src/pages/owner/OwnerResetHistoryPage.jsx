import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getOwnerResetHistory } from '../../services/ownerApi.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';

function formatAffectedSummary(summary) {
  if (!summary) {
    return 'No affected record summary available.';
  }

  return `${summary.submissionsRemoved || 0} submission(s) removed, ${summary.assignmentsReset || 0} assignment(s) reset`;
}

export default function OwnerResetHistoryPage() {
  const navigate = useNavigate();
  const user = getSessionUser();
  const [resetLogs, setResetLogs] = useState([]);
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadResetHistory() {
      try {
        const loadedLogs = await getOwnerResetHistory(user?.username);

        if (isMounted) {
          setResetLogs(loadedLogs);
          setStatus('loaded');
          setMessage('');
        }
      } catch (error) {
        if (isMounted) {
          setStatus('error');
          setMessage(error.message || 'Reset history is unavailable.');
        }
      }
    }

    loadResetHistory();

    return () => {
      isMounted = false;
    };
  }, [user?.username]);

  return (
    <section className="owner-dashboard" aria-labelledby="reset-history-title">
      <header className="owner-header">
        <p className="eyebrow">Owner</p>
        <h1 id="reset-history-title">Reset History</h1>
        <p className="review-note">Audit log for trainee data resets</p>
      </header>

      <div className="page-action-row">
        <button
          className="secondary-action"
          type="button"
          onClick={() => navigate('/owner')}
        >
          Back to Owner Dashboard
        </button>
      </div>

      {status === 'loading' ? <p>Loading reset history...</p> : null}
      {message ? <p className="form-error">{message}</p> : null}

      {status === 'loaded' && resetLogs.length === 0 ? (
        <p>No trainee resets have been recorded yet.</p>
      ) : null}

      {resetLogs.length > 0 ? (
        <div className="reset-history-list">
          {resetLogs.map((resetLog) => (
            <article className="reset-history-item" key={resetLog.resetId}>
              <div>
                <span>Trainee</span>
                <strong>
                  {resetLog.traineeName} ({resetLog.traineeUsername})
                </strong>
              </div>
              <div>
                <span>Performed By</span>
                <strong>
                  {resetLog.performedByUsername} ({resetLog.performedByRole})
                </strong>
              </div>
              <div>
                <span>Timestamp</span>
                <strong>{new Date(resetLog.createdAt).toLocaleString()}</strong>
              </div>
              <div>
                <span>Affected Records</span>
                <p>{formatAffectedSummary(resetLog.affectedSummary)}</p>
              </div>
              {resetLog.reason ? (
                <div>
                  <span>Reason</span>
                  <p>{resetLog.reason}</p>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
