import { NavLink, Outlet, useNavigate } from 'react-router';
import apiClient from '../api/client';
import useAuth from '../../auth/useAuth';

export default function AuthLayout() {
    const navigate = useNavigate();
    const { user, setAccessToken, setUser } = useAuth();

    const handleLogout = async () => {
        try {
            await apiClient.post('/auth/web/logout');
        } finally {
            setAccessToken(null);
            setUser(null);
            navigate('/login');
        }
    };

    return (
        <div>
            <aside>
                <NavLink to="/dashboard">Dashboard</NavLink>
                <NavLink to="/profile">Profile</NavLink>
                {user?.role === 'admin' && (
                    <NavLink to="/manage-users">Manage users</NavLink>
                )}
            </aside>
            <div>
                <header>
                    <span>Welcome back, {user?.email}</span>
                    <button onClick={handleLogout}>Logout</button>
                </header>

                <main>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}