import { useState } from 'react'

function App() {
  const [page, setPage] = useState('home');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    setEmail(formData.get('email'));
    setPassword(formData.get('password'));
    console.log('Login submitted:', { email, password });
  }

  const handleRegisterSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    setEmail(formData.get('email'));
    setPassword(formData.get('password'));
    console.log('Register submitted:', { email, password });
  }

  const isHomePage = page === 'home';
  const isLoginPage = page === 'login';
  const isRegisterPage = page === 'register';

  const renderLoginPage = () => {
    return (
      <>
        <h2>Login</h2>
        <form onSubmit={handleLoginSubmit}>
          <label>Email:</label>
          <input type="email" name="email" required />
          <label>Password:</label>
          <input type="password" name="password" required />
          <button type="submit">Login</button>
        </form>
      </>
    );
  }

  const renderRegisterPage = () => {
    return (
      <>
        <h2>Register</h2>
        <form onSubmit={handleRegisterSubmit}>
          <label>Email:</label>
          <input type="email" name="email" required />
          <label>Password:</label>
          <input type="password" name="password" required />
          <button type="submit">Register</button>
        </form>
      </>
    )
  }

  return (
    <>
      <h1>Improve App</h1>
      <nav>
        <button onClick={() => setPage('home')}>Home</button>
        <button onClick={() => setPage('login')}>Login</button>
        <button onClick={() => setPage('register')}>Register</button>
      </nav>

      {isHomePage && <p>Welcome to the Improve App!</p>}
      {isLoginPage && renderLoginPage()}
      {isRegisterPage && renderRegisterPage()}
    </>
  )
}

export default App
