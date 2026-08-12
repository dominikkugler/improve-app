import { Routes, Route } from 'react-router';
import GuestRoute from '../auth/GuestRoute';
import ProtectedRoute from '../auth/ProtectedRoute';
import RootLayout from './layouts/RootLayout';
import DashboardPage from './pages/dashboardPage/DashboardPage';
import LoginPage from './pages/loginPage/LoginPage';
import RegisterPage from './pages/registerPage/RegisterPage';
import ProfilePage from './pages/profilePage/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';
import DefaultRedirect from '../auth/DefaultRedirect';
import AuthLayout from './layouts/AuthLayout';
import HabitForm from './pages/habitForm/HabitForm';

function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<DefaultRedirect />} />
        <Route element={<GuestRoute />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/new-habit" element={<HabitForm />} />
        </Route>        
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;