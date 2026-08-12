import { router } from 'expo-router';
import { Button, StyleSheet, Text } from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';

export default function Dashboard() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.copy}>
        Your habit tracking is available in the Habits tab.
      </Text>
      <Button
        title="Go to Habits"
        onPress={() => router.push('/habits')}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  copy: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
});
