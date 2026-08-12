import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import {
  createHabitLog,
  saveNumericHabitProgress,
} from '../helpers/habits';
import type { Habit } from '../models/habit';

type HabitCardProps = {
  habit: Habit;
  onHabitChanged: () => void;
};

export default function HabitCard({
  habit,
  onHabitChanged,
}: HabitCardProps) {
  const [progressValue, setProgressValue] = useState(
    habit.current_value?.toString() ?? '',
  );
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setProgressValue(habit.current_value?.toString() ?? '');
  }, [habit.current_value]);

  async function handleCompleteBinaryHabit() {
    setIsSaving(true);

    try {
      await createHabitLog(habit.id);
      onHabitChanged();
    } catch (error) {
      console.error('Error completing binary habit:', error);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleSaveNumericProgress(value: number) {
    if (!Number.isFinite(value) || value < 0) {
      return;
    }

    setIsSaving(true);

    try {
      await saveNumericHabitProgress(habit, value);
      onHabitChanged();
    } catch (error) {
      console.error('Error saving numeric habit progress:', error);
    } finally {
      setIsSaving(false);
    }
  }

  const numericProgressValue = Number(progressValue);

  return (
    <View style={styles.card}>
      <Text style={styles.habitName}>{habit.name}</Text>
      {habit.category && <Text>{habit.category}</Text>}
      {habit.description && <Text>{habit.description}</Text>}
      <Text>{habit.completed ? 'Completed today' : 'Not completed today'}</Text>

      {habit.tracking_type === 'NUMERIC' && (
        <View style={styles.numericControls}>
          <Text>
            Goal: {habit.tracking_unit_goal} {habit.tracking_unit}
          </Text>
          <Text>Current progress: {habit.current_value ?? 0}</Text>
          <TextInput
            keyboardType="numeric"
            onChangeText={setProgressValue}
            placeholder="Progress"
            style={styles.input}
            value={progressValue}
          />
          <Button
            disabled={isSaving}
            title={habit.log_id === null ? 'Log Progress' : 'Update Progress'}
            onPress={() => handleSaveNumericProgress(numericProgressValue)}
          />
          <Button
            disabled={isSaving || habit.tracking_unit_goal === null}
            title="Set to goal"
            onPress={() => {
              if (habit.tracking_unit_goal !== null) {
                handleSaveNumericProgress(habit.tracking_unit_goal);
              }
            }}
          />
        </View>
      )}

      {habit.tracking_type === 'BINARY' && !habit.completed && (
        <Button
          disabled={isSaving}
          title="Mark as Completed"
          onPress={handleCompleteBinaryHabit}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderColor: '#ddd',
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    marginBottom: 12,
    padding: 12,
  },
  habitName: {
    fontSize: 18,
    fontWeight: '600',
  },
  input: {
    borderColor: '#aaa',
    borderRadius: 6,
    borderWidth: 1,
    padding: 8,
  },
  numericControls: {
    gap: 8,
  },
});
