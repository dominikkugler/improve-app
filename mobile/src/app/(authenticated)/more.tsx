import { useState } from 'react';
import { Link, router } from 'expo-router';
import { Button, Text, View } from 'react-native';

import apiClient from '../../api/client';
import useAuth from '../../auth/useAuth';
import {
  deleteRefreshToken,
  getRefreshToken,
} from '../../auth/tokenStorage';
import ScreenContainer from '../../components/ScreenContainer';

export default function More() {
  const { user, setAccessToken, setUser } = useAuth();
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
      router.replace('/login');
    }
  };

  return (
    <ScreenContainer>
      <Text>More</Text>

      <View>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/habits">Habits</Link>
        <Link href="/profile">Profile</Link>
      </View>

      <View>
        <Text>Workouts</Text>
        <Text>Nutrition</Text>
        <Text>Recovery</Text>
        <Text>Journal</Text>
        <Text>Groups</Text>
        <Text>Settings</Text>
        {user?.role === 'admin' && (
          <Text>Manage users</Text>
        )}
      </View>

      <Button
        title={isLoggingOut ? 'Logging out...' : 'Logout'}
        disabled={isLoggingOut}
        onPress={handleLogout}
      />
    </ScreenContainer>
  );
}
