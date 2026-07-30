import { useState } from 'react';
import { useNavigate } from 'react-router';
import apiClient from '../../api/client';
import { NavLink } from 'react-router';

export default function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registerStatus, setRegisterStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleRegisterSubmit = async (event) => {
    event.preventDefault();
    setRegisterStatus(null);
    setIsSubmitting(true);

    try {
      await apiClient.post('/auth/register', {
        email,
        password,
      });

      navigate('/login', {
        state: {
          message: 'Account created successfully. You can now log in.',
        },
      });
    } catch (error) {
      console.error('Error during registration:', error);

      setRegisterStatus(
        error.response?.data?.error ?? 'Registration failed',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Join Improve App</h2>

      <form onSubmit={handleRegisterSubmit}>
        <label htmlFor="register-email">Email:</label>
        <input
          id="register-email"
          type="email"
          name="email"
          value={email}
          autoComplete="email"
          required
          onChange={(event) => setEmail(event.target.value)}
        />

        <label htmlFor="register-password">Password:</label>
        <input
          id="register-password"
          type="password"
          name="password"
          value={password}
          autoComplete="new-password"
          minLength={8}
          required
          onChange={(event) => setPassword(event.target.value)}
        />

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Registering...' : 'Register'}
        </button>
      </form>

      <p>Already have an account? <NavLink to="/login">Log in here</NavLink></p>

      {registerStatus && (
        <p role="alert">
          {registerStatus}
        </p>
      )}
    </div>
  );
}