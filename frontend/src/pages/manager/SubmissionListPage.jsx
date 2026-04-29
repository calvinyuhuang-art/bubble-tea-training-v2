import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OwnerDashboardBackLink from '../../components/OwnerDashboardBackLink.jsx';
import OwnerViewingNotice from '../../components/OwnerViewingNotice.jsx';
import { ROLES } from '../../roles/roles.js';
import { getTrainees } from '../../services/managerApi.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';
import { listSubmissions } from '../../services/submissionsApi.js';

export default function SubmissionListPage() {
  const navigate = useNavigate();
  const user = getSessionUser();
  const isOwner = user?.role === ROLES.owner;
  const [submissions, setSubmissions] = useState([]);
  const [trainees, setTrainees] = useState([]);
  const [selectedTrainee, setSelectedTrainee] = useState('all');
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let isMounted = true;

    async function loadSubmissions() {
      try {
        const [loadedSubmissions, loadedTrainees] = await Promise.allSettled([
          listSubmissions(),
          getTrainees(),
        ]);

        if (isMounted) {
          if (loadedSubmissions.status === 'fulfilled') {
            setSubmissions(loadedSubmissions.value);
            setStatus('loaded');
          } else {
            setStatus('error');
          }

          if (loadedTrainees.status === 'fulfilled') {
            setTrainees(loadedTrainees.value);
          } else {
            setTrainees([]);
          }
        }
      } catch {
        if (isMounted) {
          setStatus('error');
        }
      }
    }

    loadSubmissions();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredSubmissions =
    selectedTrainee === 'all'
      ? submissions
      : submissions.filter(
          (submission) => submission.traineeUsername === selectedTrainee,
        );

  return (
    <section className="submission-list-page" aria-labelledby="submissions-title">
      <header className="profile-header">
        <p className="eyebrow">Manager review</p>
        <h1 id="submissions-title">Saved Submissions</h1>
        <OwnerViewingNotice />
      </header>

      <div className="page-action-row">
        <OwnerDashboardBackLink />
        {!isOwner ? (
          <button
            className="secondary-action"
            type="button"
            onClick={() => navigate('/manager')}
          >
            Back to Manager Dashboard
          </button>
        ) : null}
      </div>

      {status === 'loading' ? <p>Loading submissions...</p> : null}

      {status === 'error' ? (
        <div className="submission-list-message">
          <p>Unable to load backend submissions.</p>
          <button
            className="primary-action"
            type="button"
            onClick={() => navigate('/manager/review')}
          >
            Open Mock Review
          </button>
        </div>
      ) : null}

      {status === 'loaded' && submissions.length === 0 ? (
        <p>No backend submissions yet. Submit an exam as a trainee first.</p>
      ) : null}

      {status === 'loaded' && submissions.length > 0 ? (
        <>
          <label className="submission-filter" htmlFor="trainee-filter">
            <span>Filter by trainee</span>
            <select
              id="trainee-filter"
              value={selectedTrainee}
              onChange={(event) => setSelectedTrainee(event.target.value)}
            >
              <option value="all">All trainees</option>
              {trainees.map((trainee) => (
                <option key={trainee.username} value={trainee.username}>
                  {trainee.displayName}
                </option>
              ))}
            </select>
          </label>

          {filteredSubmissions.length === 0 ? (
            <p>No submissions match the selected trainee.</p>
          ) : null}

          <div className="backend-submission-list">
            {filteredSubmissions.map((submission) => (
            <article className="backend-submission-item" key={submission.id}>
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
                </strong>
              </div>
              <div>
                <span>Exam</span>
                <strong>{submission.examTitle}</strong>
              </div>
              <div>
                <span>Assignment ID</span>
                <strong>{submission.assignmentId || 'Direct / unassigned'}</strong>
              </div>
              <div>
                <span>Submitted</span>
                <strong>
                  {submission.createdAt
                    ? new Date(submission.createdAt).toLocaleString()
                    : 'Unknown'}
                </strong>
              </div>
              <div>
                <span>Review Status</span>
                <strong>{submission.reviewStatus || 'pending'}</strong>
              </div>
              <button
                className="primary-action"
                type="button"
                onClick={() => navigate(`/manager/review/${submission.id}`)}
              >
                Open Review
              </button>
            </article>
            ))}
          </div>
        </>
      ) : null}
    </section>
  );
}
