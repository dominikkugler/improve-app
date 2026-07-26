import { NavLink, useNavigate } from 'react-router';
import apiClient from '../api/client';
import useAuth from '../../auth/useAuth'; 
import { Outlet } from 'react-router';
import '../../index.css';
import './rootLayout.css';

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
    <nav className="topNavbar">
      <NavLink className="navLink" role="menuitem" to="/">
        Home
      </NavLink>

      {!user && (
        <>
          <NavLink className="navLink" role="menuitem" to="/login">
            Login
          </NavLink>
          <NavLink className="navLink" role="menuitem" to="/register">
            Register
          </NavLink>
        </>
      )}

      {user && (
        <>
          <NavLink role="menuitem" className="navLink" to="/profile">
            Profile
          </NavLink>
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        </>
      )}
    </nav>
    <main>
      <Outlet />
    </main>
    </>
  );
}