import { NavLink, useNavigate } from 'react-router';
import apiClient from '../api/client';
import useAuth from '../../auth/useAuth'; 
import { Outlet } from 'react-router';

export default function RootLayout() {
  const navigate = useNavigate();
  const { user, setAccessToken, setUser } = useAuth();

  const handleLogout = async () => {
    try {
      await apiClient.post('/auth/web/logout');
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setAccessToken(null);
      setUser(null);
      navigate('/');
    }
  };

  return (
    <>
    <nav>
      <NavLink to="/">Home</NavLink>

      {!user && (
        <>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </>
      )}

      {user && (
        <>
          <NavLink to="/profile">Profile</NavLink>
          <button onClick={handleLogout}>Logout</button>
        </>
      )}
    </nav>
    <main>
      <Outlet />
    </main>
    </>
  );
}