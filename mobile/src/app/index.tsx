import { Link } from 'expo-router';
import { Text } from 'react-native';
import useAuth from '../auth/useAuth';
import ScreenContainer from '../components/ScreenContainer';

export default function HomeScreen() {
  const { user } = useAuth();

  return (
    <ScreenContainer>
      <Text>Improve App</Text>
      <Text>
        Track your habits, workouts, nutrition, recovery, journal, and plans in
        one place.
      </Text>

      {user ? (
        <Link href="/(authenticated)/profile">
          Go to profile
        </Link>
      ) : (
        <>
        <Link href="/login">
          Login
        </Link>
        <Link href="/register">
          Register
        </Link>
        </>
      )}
    </ScreenContainer>
  );
}
