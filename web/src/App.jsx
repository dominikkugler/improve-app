import { useEffect, useRef, useState } from 'react';
import apiClient from './api/client';

function App() {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const [page, setPage] = useState('home');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginStatus, setLoginStatus] = useState(null);
  const [registerStatus, setRegisterStatus] = useState(null);

  const didRestoreSession = useRef(false);

  useEffect(() => {
    if (didRestoreSession.current) {
      return;
    }

    didRestoreSession.current = true;

    async function restoreSession() {
      try {
        const refreshResponse = await apiClient.post('/auth/web/refresh');

        const newAccessToken = refreshResponse.data.accessToken;

        const userResponse = await apiClient.get('/users/me', {
          headers: {
            Authorization: `Bearer ${newAccessToken}`,
          },
        });

        setAccessToken(newAccessToken);
        setUser(userResponse.data);
      } catch (error) {
        if (error.response?.status !== 401) {
          console.error('Error restoring session:', error);
        }

        setAccessToken(null);
        setUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    }

    restoreSession();
  }, []);

  const changePage = (newPage) => {
    setEmail('');
    setPassword('');
    setLoginStatus(null);
    setRegisterStatus(null);
    setPage(newPage);
  };

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    setLoginStatus(null);

    try {
      const response = await apiClient.post('/auth/web/login', {
        email,
        password,
      });

      setAccessToken(response.data.accessToken);
      setUser(response.data.user);
      setLoginStatus(response.data.message);
      setEmail('');
      setPassword('');
      setPage('home');
    } catch (error) {
      console.error('Error during login:', error);

      setLoginStatus(
        error.response?.data?.error ?? 'Login failed',
      );
    }
  };

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setRegisterStatus(null);

    try {
      const response = await apiClient.post('/auth/register', {
        email,
        password,
      });

      setRegisterStatus(response.data.message);
      setEmail('');
      setPassword('');
    } catch (error) {
      console.error('Error during registration:', error);

      setRegisterStatus(
        error.response?.data?.error ?? 'Registration failed',
      );
    }
  };

  const handleLogout = async () => {
    try {
      await apiClient.post('/auth/web/logout');
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setAccessToken(null);
      setUser(null);
      changePage('home');
    }
  };

  const renderLoginPage = () => {
    return (
      <>
        <h2>Login</h2>

        <form onSubmit={handleLoginSubmit}>
          <label htmlFor="login-email">Email:</label>
          <input
            id="login-email"
            type="email"
            name="email"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="login-password">Password:</label>
          <input
            id="login-password"
            type="password"
            name="password"
            value={password}
            required
            onChange={(event) => setPassword(event.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        {loginStatus && (
          <p role="status">{loginStatus}</p>
        )}
      </>
    );
  };

  const renderRegisterPage = () => {
    return (
      <>
        <h2>Register</h2>

        <form onSubmit={handleRegisterSubmit}>
          <label htmlFor="register-email">Email:</label>
          <input
            id="register-email"
            type="email"
            name="email"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="register-password">Password:</label>
          <input
            id="register-password"
            type="password"
            name="password"
            value={password}
            required
            onChange={(event) => setPassword(event.target.value)}
          />

          <button type="submit">Register</button>
        </form>

        {registerStatus && (
          <p role="status">{registerStatus}</p>
        )}
      </>
    );
  };

  if (isAuthLoading) {
    return <p>Loading...</p>;
  }

  const isHomePage = page === 'home';
  const isLoginPage = page === 'login';
  const isRegisterPage = page === 'register';

  return (
    <>
      <h1>Improve App</h1>

      <nav>
        <button onClick={() => changePage('home')}>
          Home
        </button>

        {!user && (
          <>
            <button onClick={() => changePage('login')}>
              Login
            </button>

            <button onClick={() => changePage('register')}>
              Register
            </button>
          </>
        )}

        {accessToken && user && (
          <button onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>

      {accessToken && user && (
        <p>
          Logged in as {user.email}
        </p>
      )}

      {isHomePage && (
        <p>Welcome to the Improve App!</p>
      )}

      {!user && isLoginPage && renderLoginPage()}
      {!user && isRegisterPage && renderRegisterPage()}
    </>
  );
}

export default App;