import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getOwnerSummary } from '../../services/ownerApi.js';

function CountList({ items }) {
  const entries = Object.entries(items || {});

  if (entries.length === 0) {
    return <p className="owner-muted">No records yet.</p>;
  }

  return (
    <dl className="owner-count-list">
      {entries.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function StatusValue({ active, activeLabel, inactiveLabel }) {
  return (
    <strong className={active ? 'owner-status-ok' : 'owner-status-muted'}>
      {active ? activeLabel : inactiveLabel}
    </strong>
  );
}

export default function OwnerDashboard() {
  const [summary, setSummary] = useState(null);
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadSummary() {
      try {
        const loadedSummary = await getOwnerSummary();

        if (isMounted) {
          setSummary(loadedSummary);
          setStatus('loaded');
          setMessage('');
        }
      } catch (error) {
        if (isMounted) {
          setStatus('error');
          setMessage(error.message || 'Owner summary is unavailable.');
        }
      }
    }

    loadSummary();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="owner-dashboard" aria-labelledby="owner-title">
      <header className="owner-header">
        <div>
          <p className="eyebrow">Owner</p>
          <h1 id="owner-title">Control Panel</h1>
          <p className="review-note">Read-only local training system summary</p>
        </div>
      </header>

      {status === 'loading' ? <p>Loading owner summary...</p> : null}
      {message ? <p className="review-note">{message}</p> : null}

      {summary ? (
        <>
          <section className="owner-grid" aria-label="System overview">
            <article className="owner-panel">
              <span>System Overview</span>
              <strong>{summary.systemOverview.persistenceType}</strong>
              <p>Generated {new Date(summary.systemOverview.generatedAt).toLocaleString()}</p>
            </article>

            <article className="owner-panel">
              <span>Users</span>
              <strong>{summary.users.total} total</strong>
              <p>{summary.users.traineeCount} trainees configured</p>
              <CountList items={summary.users.byRole} />
            </article>

            <article className="owner-panel">
              <span>Assignments</span>
              <strong>{summary.assignments.total} total</strong>
              <CountList items={summary.assignments.byStatus} />
            </article>

            <article className="owner-panel">
              <span>Submissions</span>
              <strong>{summary.submissions.total} total</strong>
              <CountList items={summary.submissions.byReviewStatus} />
            </article>

            <article className="owner-panel">
              <span>AI Status</span>
              <div className="owner-status-list">
                <div>
                  <small>AI_ENABLED</small>
                  <StatusValue
                    active={summary.ai.enabled}
                    activeLabel="Enabled"
                    inactiveLabel="Disabled"
                  />
                </div>
                <div>
                  <small>API key</small>
                  <StatusValue
                    active={summary.ai.apiKeyConfigured}
                    activeLabel="Configured"
                    inactiveLabel="Missing"
                  />
                </div>
              </div>
            </article>

            <article className="owner-panel">
              <span>Persistence</span>
              <strong>{summary.database.persistenceType}</strong>
              <p>{summary.database.path}</p>
            </article>
          </section>

          <section className="owner-quick-links" aria-labelledby="owner-links-title">
            <h2 id="owner-links-title">Quick Links</h2>
            <div>
              <Link className="secondary-action" to="/manager">
                Manager Dashboard
              </Link>
              <Link className="secondary-action" to="/manager/submissions">
                Manager Submissions
              </Link>
              <Link className="secondary-action" to="/manager/trainee-profile">
                Trainee Profile
              </Link>
              <Link className="secondary-action" to="/manager/assign">
                Assignment Page
              </Link>
              <Link className="secondary-action" to="/owner/users">
                User Roles
              </Link>
              <Link className="secondary-action" to="/owner/reset-history">
                Reset History
              </Link>
            </div>
          </section>
        </>
      ) : null}
    </section>
  );
}
