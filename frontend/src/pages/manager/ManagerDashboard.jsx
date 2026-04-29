import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OwnerDashboardBackLink from '../../components/OwnerDashboardBackLink.jsx';
import OwnerViewingNotice from '../../components/OwnerViewingNotice.jsx';
import { ROLES } from '../../roles/roles.js';
import { getManagerDashboard } from '../../services/managerApi.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';

export default function ManagerDashboard() {
  const navigate = useNavigate();
  const user = getSessionUser();
  const isOwner = user?.role === ROLES.owner;
  const [dashboard, setDashboard] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadDashboard() {
      try {
        const loadedDashboard = await getManagerDashboard();

        if (!isMounted) {
          return;
        }

        setDashboard(loadedDashboard);
        setStatus('loaded');
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setDashboard(null);
        setStatus('error');
        setErrorMessage(error.message || 'Manager dashboard unavailable.');
      }
    }

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="manager-dashboard-page">
      <p className="eyebrow">Manager</p>
      <h1>Manager Dashboard</h1>
      <OwnerViewingNotice />
      {isOwner ? (
        <div className="page-action-row">
          <OwnerDashboardBackLink />
        </div>
      ) : null}
      {status === 'loaded' ? (
        <p className="assignment-source-label">Loaded from backend</p>
      ) : null}
      {status === 'loading' ? <p>Loading dashboard...</p> : null}
      {status === 'error' ? (
        <div className="submission-list-message">
          <p>{errorMessage || 'Backend dashboard unavailable.'}</p>
          <p>Manager dashboard data could not be loaded from backend.</p>
        </div>
      ) : null}

      {status === 'loaded' && dashboard ? (
        <>
          <section className="manager-dashboard-grid" aria-label="Dashboard summary">
            <article className="manager-dashboard-card">
              <span>Trainees</span>
              <strong>{dashboard.traineeCount}</strong>
            </article>
            <article className="manager-dashboard-card">
              <span>Current Status</span>
              <strong>{dashboard.currentTrainingStatus}</strong>
            </article>
            <article className="manager-dashboard-card">
              <span>Pending Reviews</span>
              <strong>{dashboard.pendingReviewCount}</strong>
            </article>
            <article className="manager-dashboard-card">
              <span>Reviewed Submissions</span>
              <strong>{dashboard.reviewedCount}</strong>
            </article>
            <article className="manager-dashboard-card">
              <span>Active Assignments</span>
              <strong>{dashboard.activeAssignmentCount}</strong>
            </article>
            <article className="manager-dashboard-card">
              <span>Completed Assignments</span>
              <strong>{dashboard.assignmentStatusSummary.completed}</strong>
            </article>
          </section>

          <section className="manager-dashboard-panel" aria-label="Recent submissions">
            <h2>Recent Submissions</h2>
            {dashboard.recentSubmissions.length > 0 ? (
              <div className="manager-dashboard-submission-list">
                {dashboard.recentSubmissions.map((submission) => (
                  <article
                    className="manager-dashboard-submission-item"
                    key={submission.id}
                  >
                    <div>
                      <span>Submission ID</span>
                      <strong>{submission.id}</strong>
                    </div>
                    <div>
                      <span>Trainee</span>
                      <strong>
                        <Link
                          className="inline-nav-link"
                          to={
                            submission.traineeUsername
                              ? `/manager/trainee-profile?traineeUsername=${encodeURIComponent(submission.traineeUsername)}`
                              : `/manager/trainee-profile?traineeName=${encodeURIComponent(submission.traineeName)}`
                          }
                        >
                          {submission.traineeName}
                        </Link>
                        {submission.traineeUsername
                          ? ` (${submission.traineeUsername})`
                          : ''}
                      </strong>
                    </div>
                    <div>
                      <span>Exam</span>
                      <strong>{submission.examTitle}</strong>
                    </div>
                    <div>
                      <span>Review Status</span>
                      <strong>{submission.reviewStatus}</strong>
                    </div>
                    <div>
                      <span>Submitted</span>
                      <strong>{new Date(submission.createdAt).toLocaleString()}</strong>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p>No submissions yet.</p>
            )}
          </section>
        </>
      ) : null}

      <div className="manager-dashboard-actions">
        <button
          className="primary-action"
          type="button"
          onClick={() => navigate('/manager/assign')}
        >
          Assign Exam
        </button>
        <button
          className="secondary-action"
          type="button"
          onClick={() => navigate('/manager/submissions')}
        >
          Review Submissions
        </button>
        <button
          className="secondary-action"
          type="button"
          onClick={() => navigate('/manager/trainee-profile')}
        >
          View Trainee Profile
        </button>
      </div>
    </section>
  );
}
