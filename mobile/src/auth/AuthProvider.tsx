import { useState, useEffect, useRef } from 'react';
import type { User } from '../types/user';
import apiClient from '../api/client';
import { saveRefreshToken, getRefreshToken, deleteRefreshToken } from './tokenStorage';
import AuthContext from './AuthContext';

export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);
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
            const storedRefreshToken = await getRefreshToken();

            if (!storedRefreshToken) {
            return;
            }

            const refreshResponse = await apiClient.post('/auth/mobile/refresh', {
            refreshToken: storedRefreshToken,
            });

            const newAccessToken = refreshResponse.data.accessToken;
            const newRefreshToken = refreshResponse.data.refreshToken;

            await saveRefreshToken(newRefreshToken);
            setAccessToken(newAccessToken);

            const userResponse = await apiClient.get('/users/me', {
            headers: {
                Authorization: `Bearer ${newAccessToken}`,
            },
            });

            setUser(userResponse.data);
        } catch (error) {
            console.error('Could not restore session:', error);
            await deleteRefreshToken();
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
    )
}
