import { Redirect } from 'expo-router';
import useAuth from '../auth/useAuth';

export default function HomeScreen() {
  const { user, isAuthLoading } = useAuth();

  if (isAuthLoading) {
    return null;
  }

  return (
    <Redirect
      href={user ? '/dashboard' : '/login'}
    />
  );
}
