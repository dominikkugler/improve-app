import { useState } from 'react';
import { Link, router, Stack } from 'expo-router';
import { Button, View } from 'react-native';

import useAuth from '../../auth/useAuth';
import {
  deleteRefreshToken,
  getRefreshToken,
} from '../../auth/tokenStorage';
import apiClient from '../../api/client';

export default function AuthLayout() {
  const { setAccessToken, setUser } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      const refreshToken = await getRefreshToken();

      if (refreshToken) {
        await apiClient.post('/auth/mobile/logout', {
          refreshToken,
        });
      }
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      try {
        await deleteRefreshToken();
      } catch (error) {
        console.error('Error deleting refresh token:', error);
      }

      setAccessToken(null);
      setUser(null);
      setIsLoggingOut(false);

      router.replace('/');
    }
  };

  return (
    <>
      <View>
        <Link href="/(authenticated)/profile">
          Profile
        </Link>

        <Button
          title={isLoggingOut ? 'Logging out...' : 'Logout'}
          disabled={isLoggingOut}
          onPress={handleLogout}
        />
      </View>

      <View>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </View>
    </>
  );
}