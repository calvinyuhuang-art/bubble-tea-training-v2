import { Navigate, Route, Routes } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout.jsx';
import RoleLayout from '../layouts/RoleLayout.jsx';
import AccountSettingsPage from '../pages/AccountSettingsPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import AssignmentPage from '../pages/manager/AssignmentPage.jsx';
import ManagerDashboard from '../pages/manager/ManagerDashboard.jsx';
import ReviewPage from '../pages/manager/ReviewPage.jsx';
import SubmissionListPage from '../pages/manager/SubmissionListPage.jsx';
import TraineeProfilePage from '../pages/manager/TraineeProfilePage.jsx';
import OwnerDashboard from '../pages/owner/OwnerDashboard.jsx';
import OwnerResetHistoryPage from '../pages/owner/OwnerResetHistoryPage.jsx';
import OwnerUsersPage from '../pages/owner/OwnerUsersPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import ExamPage from '../pages/trainee/ExamPage.jsx';
import ExamSubmissionPage from '../pages/trainee/ExamSubmissionPage.jsx';
import TraineeHome from '../pages/trainee/TraineeHome.jsx';
import { ROLE_HOME_PATHS, ROLES } from '../roles/roles.js';
import { getSessionUser } from '../services/sessionStorageAuth.js';

function RequireRole({ allowedRoles, children }) {
  const user = getSessionUser();

  if (!user) {
    return <Navigate to="/" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={ROLE_HOME_PATHS[user.role] || '/'} replace />;
  }

  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<RoleLayout />}>
        <Route
          path="/trainee"
          element={
            <RequireRole allowedRoles={[ROLES.trainee]}>
              <TraineeHome />
            </RequireRole>
          }
        />
        <Route
          path="/trainee/exam"
          element={
            <RequireRole allowedRoles={[ROLES.trainee]}>
              <ExamPage />
            </RequireRole>
          }
        />
        <Route
          path="/trainee/exam/submission"
          element={
            <RequireRole allowedRoles={[ROLES.trainee]}>
              <ExamSubmissionPage />
            </RequireRole>
          }
        />
        <Route
          path="/trainee/exam/submission/:submissionId"
          element={
            <RequireRole allowedRoles={[ROLES.trainee]}>
              <ExamSubmissionPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager"
          element={
            <RequireRole allowedRoles={[ROLES.manager, ROLES.owner]}>
              <ManagerDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/manager/review"
          element={
            <RequireRole allowedRoles={[ROLES.manager, ROLES.owner]}>
              <ReviewPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/review/:submissionId"
          element={
            <RequireRole allowedRoles={[ROLES.manager, ROLES.owner]}>
              <ReviewPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/submissions"
          element={
            <RequireRole allowedRoles={[ROLES.manager, ROLES.owner]}>
              <SubmissionListPage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/trainee-profile"
          element={
            <RequireRole allowedRoles={[ROLES.manager, ROLES.owner]}>
              <TraineeProfilePage />
            </RequireRole>
          }
        />
        <Route
          path="/manager/assign"
          element={
            <RequireRole allowedRoles={[ROLES.manager, ROLES.owner]}>
              <AssignmentPage />
            </RequireRole>
          }
        />
        <Route
          path="/owner"
          element={
            <RequireRole allowedRoles={[ROLES.owner]}>
              <OwnerDashboard />
            </RequireRole>
          }
        />
        <Route
          path="/owner/users"
          element={
            <RequireRole allowedRoles={[ROLES.owner]}>
              <OwnerUsersPage />
            </RequireRole>
          }
        />
        <Route
          path="/owner/reset-history"
          element={
            <RequireRole allowedRoles={[ROLES.owner]}>
              <OwnerResetHistoryPage />
            </RequireRole>
          }
        />
        <Route
          path="/account"
          element={
            <RequireRole allowedRoles={[ROLES.trainee, ROLES.manager, ROLES.owner]}>
              <AccountSettingsPage />
            </RequireRole>
          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
