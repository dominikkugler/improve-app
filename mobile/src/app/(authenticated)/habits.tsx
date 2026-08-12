import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import HabitCard from '../../components/HabitCard';
import ScreenContainer from '../../components/ScreenContainer';
import { fetchTodaysHabits } from '../../helpers/habits';
import type { Habit } from '../../models/habit';

export default function Habits() {
  const [todaysHabits, setTodaysHabits] = useState<Habit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  async function refreshTodaysHabits() {
    try {
      const habits = await fetchTodaysHabits();
      setTodaysHabits(habits);
    } catch (error) {
      console.error("Error fetching today's habits:", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    refreshTodaysHabits();
  }, []);

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Habits</Text>
        <Button
          title="Add Habit"
          onPress={() => router.push('/new-habit')}
        />
      </View>

      {isLoading ? (
        <Text>Loading habits...</Text>
      ) : (
        <FlatList
          data={todaysHabits}
          keyExtractor={(habit) => habit.id}
          ListEmptyComponent={<Text>No habits for today.</Text>}
          renderItem={({ item }) => (
            <HabitCard
              habit={item}
              onHabitChanged={refreshTodaysHabits}
            />
          )}
        />
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: 8,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
});
