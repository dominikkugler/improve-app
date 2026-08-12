import apiClient from '../api/client';
import type {
  Habit,
  HabitCategory,
  HabitTrackingType,
  HabitTrackingUnit,
  HabitWeekday,
} from '../models/habit';

type CreateHabitPayload = {
  name: string;
  description: string;
  category: HabitCategory;
  weekdays: HabitWeekday[];
  trackingType: HabitTrackingType;
  trackingUnit: HabitTrackingUnit | null;
  trackingUnitGoal: number | null;
};

export async function fetchTodaysHabits() {
  const response = await apiClient.get<Habit[]>('/habits/today');
  return response.data;
}

export async function createHabit(payload: CreateHabitPayload) {
  const response = await apiClient.post('/habits/create', payload);
  return response.data;
}

export async function createHabitLog(
  habitId: string,
  trackingUnitCurrentValue?: number,
) {
  const body =
    trackingUnitCurrentValue === undefined
      ? undefined
      : { trackingUnitCurrentValue };

  const response = await apiClient.post(
    `/habitLogs/create/${habitId}`,
    body,
  );

  return response.data;
}

export async function updateHabitLog(
  logId: string,
  trackingUnitCurrentValue: number,
) {
  const response = await apiClient.patch(`/habitLogs/${logId}`, {
    trackingUnitCurrentValue,
  });

  return response.data;
}

export async function saveNumericHabitProgress(
  habit: Habit,
  trackingUnitCurrentValue: number,
) {
  if (habit.log_id === null) {
    return createHabitLog(habit.id, trackingUnitCurrentValue);
  }

  return updateHabitLog(habit.log_id, trackingUnitCurrentValue);
}
