import { useState } from 'react'
import apiClient from './api/client';

function App() {
  const [page, setPage] = useState('home');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginStatus, setLoginStatus] = useState(null);
  const [registerStatus, setRegisterStatus] = useState(null);

  const changePage = (newPage) => {
    setEmail('');
    setPassword('');
    setLoginStatus(null);
    setRegisterStatus(null);
    setPage(newPage);
  }

  const handleLoginSubmit = async (event) => {
    event.preventDefault();
    
    try {
      const response = await apiClient.post('/auth/login', {
        email,
        password,
      });
      setLoginStatus(response.data.message);
    } catch (error) {
      console.error('Error during login:', error);
      setLoginStatus(error.response?.data?.error ?? 'Login failed');
    }
  }

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await apiClient.post('/auth/register', {
        email,
        password,
      });
      setRegisterStatus(response.data.message);
    } catch (error) {
      console.error('Error during registration:', error);
      setRegisterStatus(error.response?.data?.error ?? 'Registration failed');
    }
  }

  const isHomePage = page === 'home';
  const isLoginPage = page === 'login';
  const isRegisterPage = page === 'register';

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
            required 
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="login-password">Password:</label>
          <input 
            id="login-password"
            type="password" 
            name="password"
            required 
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Login</button>
        </form>
        {loginStatus && <p role="status">{loginStatus}</p>}
      </>
    );
  }

  const renderRegisterPage = () => {
    return (
      <>
        <h2>Register</h2>
        <form onSubmit={handleRegisterSubmit}>
          <label>Email:</label>
          <input 
            type="email" 
            name="email" 
            required 
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Password:</label>
          <input 
            type="password" 
            name="password"
            required 
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Register</button>
        </form>
        {registerStatus && <p role="status">{registerStatus}</p>}
      </>
    )
  }

  return (
    <>
      <h1>Improve App</h1>
      <nav>
        <button onClick={() => changePage('home')}>Home</button>
        <button onClick={() => changePage('login')}>Login</button>
        <button onClick={() => changePage('register')}>Register</button>
      </nav>

      {isHomePage && <p>Welcome to the Improve App!</p>}
      {isLoginPage && renderLoginPage()}
      {isRegisterPage && renderRegisterPage()}
    </>
  )
}

export default App
