import { router } from 'expo-router';
import { useState } from 'react';
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import ScreenContainer from '../../components/ScreenContainer';
import { createHabit } from '../../helpers/habits';
import type {
  HabitCategory,
  HabitTrackingType,
  HabitTrackingUnit,
  HabitWeekday,
} from '../../models/habit';

const categories: HabitCategory[] = [
  'HEALTH',
  'LEARNING',
  'WORK',
  'HOBBY',
  'PRODUCTIVITY',
  'OTHER',
];

const trackingUnits: HabitTrackingUnit[] = [
  'MINUTES',
  'HOURS',
  'TIMES',
  'KILOMETERS',
  'PAGES',
  'OTHER',
];

const weekdays: HabitWeekday[] = [
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
];

function getNextItem<T>(items: T[], currentItem: T) {
  const currentIndex = items.indexOf(currentItem);
  return items[(currentIndex + 1) % items.length];
}

export default function NewHabit() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<HabitCategory>('OTHER');
  const [selectedWeekdays, setSelectedWeekdays] = useState<HabitWeekday[]>([]);
  const [trackingType, setTrackingType] =
    useState<HabitTrackingType>('BINARY');
  const [trackingUnit, setTrackingUnit] =
    useState<HabitTrackingUnit>('OTHER');
  const [trackingUnitGoal, setTrackingUnitGoal] = useState('1');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  function toggleWeekday(weekday: HabitWeekday) {
    setSelectedWeekdays((currentWeekdays) => {
      if (currentWeekdays.includes(weekday)) {
        return currentWeekdays.filter((item) => item !== weekday);
      }

      return [...currentWeekdays, weekday];
    });
  }

  async function handleSubmit() {
    setStatusMessage('');

    if (selectedWeekdays.length === 0) {
      setStatusMessage('Choose at least one weekday.');
      return;
    }

    const numericGoal = Number(trackingUnitGoal);

    if (
      trackingType === 'NUMERIC' &&
      (!Number.isFinite(numericGoal) || numericGoal < 1)
    ) {
      setStatusMessage('Numeric goal must be at least 1.');
      return;
    }

    setIsSubmitting(true);

    try {
      await createHabit({
        name,
        description,
        category,
        weekdays: selectedWeekdays,
        trackingType,
        trackingUnit: trackingType === 'NUMERIC' ? trackingUnit : null,
        trackingUnitGoal: trackingType === 'NUMERIC' ? numericGoal : null,
      });

      router.replace('/habits');
    } catch (error: any) {
      setStatusMessage(error.response?.data?.error ?? 'Could not create habit.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ScreenContainer>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Add Habit</Text>

        <Text>Name</Text>
        <TextInput
          onChangeText={setName}
          placeholder="Habit name"
          style={styles.input}
          value={name}
        />

        <Text>Description</Text>
        <TextInput
          multiline
          onChangeText={setDescription}
          placeholder="Description"
          style={styles.input}
          value={description}
        />

        <Button
          title={`Category: ${category}`}
          onPress={() => setCategory(getNextItem(categories, category))}
        />

        <Text>Weekdays</Text>
        <View style={styles.options}>
          {weekdays.map((weekday) => (
            <Button
              key={weekday}
              title={`${selectedWeekdays.includes(weekday) ? '✓ ' : ''}${weekday}`}
              onPress={() => toggleWeekday(weekday)}
            />
          ))}
        </View>

        <Button
          title={`Tracking: ${trackingType}`}
          onPress={() =>
            setTrackingType((currentType) =>
              currentType === 'BINARY' ? 'NUMERIC' : 'BINARY',
            )
          }
        />

        {trackingType === 'NUMERIC' && (
          <>
            <Button
              title={`Unit: ${trackingUnit}`}
              onPress={() =>
                setTrackingUnit(getNextItem(trackingUnits, trackingUnit))
              }
            />

            <Text>Goal</Text>
            <TextInput
              keyboardType="numeric"
              onChangeText={setTrackingUnitGoal}
              placeholder="Goal"
              style={styles.input}
              value={trackingUnitGoal}
            />
          </>
        )}

        {statusMessage ? <Text>{statusMessage}</Text> : null}

        <Button
          disabled={isSubmitting}
          title={isSubmitting ? 'Creating...' : 'Create Habit'}
          onPress={handleSubmit}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
    paddingBottom: 32,
  },
  input: {
    borderColor: '#aaa',
    borderRadius: 6,
    borderWidth: 1,
    padding: 8,
  },
  options: {
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
});
