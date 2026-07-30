import { useState } from 'react';
import { useNavigate } from 'react-router';
import apiClient from '../../api/client';
import useAuth from '../../../auth/useAuth';
import { NavLink } from 'react-router';

export default function LoginPage() {
    const navigate = useNavigate();

    const { setAccessToken, setUser } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginStatus, setLoginStatus] = useState(null);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setLoginStatus(null);
        try {
            const response = await apiClient.post('/auth/web/login', {
                email,
                password,
            });
            setAccessToken(response.data.accessToken);
            setUser(response.data.user);
            navigate('/');
        } catch (error) {
            setLoginStatus(
                error.response?.data?.error ?? 'Login failed',
            );
        }
    };
    return (
        <div>
        <h2>Welcome back, please log in</h2>
        <form onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email:</label>
            <input
                id="login-email"
                type="email"
                value={email}
                required
                onChange={(event) => setEmail(event.target.value)}
            />

            <label htmlFor="login-password">Password:</label>
            <input
                id="login-password"
                type="password"
                value={password}
                required
                onChange={(event) => setPassword(event.target.value)}
            />
            <button type="submit">Login</button>
        </form>

        <p>Do not have an account? <NavLink to="/register">Join Improve App!</NavLink></p>

        {loginStatus && <p role="status">
            {loginStatus}
        </p>}
        </div>
    );
}