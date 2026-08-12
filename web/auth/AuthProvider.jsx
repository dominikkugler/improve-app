import { useEffect, useRef, useState } from 'react';
import apiClient from '../src/api/client';
import AuthContext from './AuthContext';

export default function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const didRestoreSession = useRef(false);

  useEffect(() => {
    if (accessToken) {
      apiClient.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
    } else {
      delete apiClient.defaults.headers.common.Authorization;
    }
  }, [accessToken]);

  useEffect(() => {
    if (didRestoreSession.current) {
      return;
    }

    didRestoreSession.current = true;

    async function restoreSession() {
      try {
        const refreshResponse =
          await apiClient.post('/auth/web/refresh');

        const newAccessToken =
          refreshResponse.data.accessToken;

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

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        user,
        isAuthLoading,
        setAccessToken,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
