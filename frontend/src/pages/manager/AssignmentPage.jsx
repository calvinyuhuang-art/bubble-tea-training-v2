import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OwnerDashboardBackLink from '../../components/OwnerDashboardBackLink.jsx';
import OwnerViewingNotice from '../../components/OwnerViewingNotice.jsx';
import { ROLES } from '../../roles/roles.js';
import {
  createAssignment,
  getCurrentAssignment,
} from '../../services/assignmentsApi.js';
import { getTrainees } from '../../services/managerApi.js';
import { getSessionUser } from '../../services/sessionStorageAuth.js';

export default function AssignmentPage() {
  const navigate = useNavigate();
  const user = getSessionUser();
  const isOwner = user?.role === ROLES.owner;
  const assignmentTemplate = useMemo(
    () => ({
      assignmentStatus: 'active',
      assignedExam: {
        examId: 'manual-next-exam',
        status: 'Ready',
      },
    }),
    [],
  );
  const [trainees, setTrainees] = useState([]);
  const [selectedTraineeUsername, setSelectedTraineeUsername] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [savedAssignment, setSavedAssignment] = useState(null);
  const [currentAssignment, setCurrentAssignment] = useState(null);
  const [loadStatus, setLoadStatus] = useState('loading');

  const selectedTrainee =
    trainees.find((trainee) => trainee.username === selectedTraineeUsername) || null;

  useEffect(() => {
    let isMounted = true;

    async function loadTrainees() {
      try {
        const loadedTrainees = await getTrainees();

        if (!isMounted) {
          return;
        }

        setTrainees(loadedTrainees);
        setSelectedTraineeUsername(
          loadedTrainees[0]?.username || '',
        );
        setLoadStatus('loaded');
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setLoadStatus('error');
        setErrorMessage(error.message || 'Unable to load trainees.');
      }
    }

    loadTrainees();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadCurrentAssignment() {
      if (!selectedTraineeUsername) {
        setCurrentAssignment(null);
        return;
      }

      try {
        const assignment = await getCurrentAssignment(selectedTraineeUsername);

        if (isMounted) {
          setCurrentAssignment(assignment);
        }
      } catch {
        if (isMounted) {
          setCurrentAssignment(null);
        }
      }
    }

    loadCurrentAssignment();

    return () => {
      isMounted = false;
    };
  }, [selectedTraineeUsername]);

  async function handleAssign() {
    setConfirmation('');
    setErrorMessage('');

    if (!selectedTrainee) {
      setErrorMessage('Select a trainee before assigning an exam.');
      return;
    }

    try {
      const response = await createAssignment({
        ...assignmentTemplate,
        traineeUsername: selectedTrainee.username,
      });
      setSavedAssignment(response);
      setCurrentAssignment(response);
      setConfirmation(
        `${response.assignedExam.examTitle} assigned to ${response.traineeName}.`,
      );
    } catch (error) {
      setSavedAssignment(null);
      setErrorMessage(error.message || 'Unable to save assignment to backend.');
    }
  }

  const assignmentDetails = savedAssignment || currentAssignment;

  return (
    <section className="assignment-page" aria-labelledby="assignment-title">
      <header className="assignment-header">
        <p className="eyebrow">Assignment</p>
        <h1 id="assignment-title">Assign Next Exam</h1>
        <OwnerViewingNotice />
        <p className="review-note">
          This assignment is stored in the local SQLite training database.
        </p>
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

      {loadStatus === 'loading' ? <p>Loading trainees...</p> : null}
      {loadStatus === 'error' ? <p className="form-error">{errorMessage}</p> : null}

      {loadStatus === 'loaded' ? (
        <label className="assignment-select">
          Trainee
          <select
            value={selectedTraineeUsername}
            onChange={(event) => {
              setSelectedTraineeUsername(event.target.value);
              setSavedAssignment(null);
              setConfirmation('');
              setErrorMessage('');
            }}
          >
            {trainees.map((trainee) => (
              <option key={trainee.username} value={trainee.username}>
                {trainee.displayName} ({trainee.username})
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <section className="assignment-summary" aria-label="Assignment summary">
        <div>
          <span>Trainee</span>
          <strong>
            {selectedTrainee
              ? `${selectedTrainee.displayName} (${selectedTrainee.username})`
              : 'No trainee selected'}
          </strong>
        </div>
        <div>
          <span>Username</span>
          <strong>{selectedTrainee?.username || 'Not available'}</strong>
        </div>
        <div>
          <span>Next Exam Number</span>
          <strong>
            {assignmentDetails?.assignedExam?.examTitle ||
              'Based on trainee history'}
          </strong>
        </div>
        <div>
          <span>Assigned Next Exam</span>
          <strong>
            {assignmentDetails?.assignedExam?.examTitle ||
              'Next exam number will be based on trainee history'}
          </strong>
        </div>
        <div>
          <span>Status</span>
          <strong>{assignmentTemplate.assignedExam.status}</strong>
        </div>
        <div>
          <span>Assignment State</span>
          <strong>{assignmentDetails?.assignmentStatus || 'No active assignment'}</strong>
        </div>
        {assignmentDetails?.completedSubmissionId ? (
          <div>
            <span>Completed Submission</span>
            <strong>{assignmentDetails.completedSubmissionId}</strong>
          </div>
        ) : null}
        {assignmentDetails?.completedAt ? (
          <div>
            <span>Completed At</span>
            <strong>{new Date(assignmentDetails.completedAt).toLocaleString()}</strong>
          </div>
        ) : null}
      </section>

      <button
        className="primary-action"
        type="button"
        onClick={handleAssign}
        disabled={!selectedTrainee || loadStatus !== 'loaded'}
      >
        Assign Next Exam
      </button>

      {confirmation ? <p className="assignment-message">{confirmation}</p> : null}
      {errorMessage && loadStatus !== 'error' ? (
        <p className="form-error">{errorMessage}</p>
      ) : null}
    </section>
  );
}
