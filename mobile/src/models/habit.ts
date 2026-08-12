export type Habit = {
  id: string;
  name: string;
  description: string | null;
  category: string | null;
  tracking_type: 'BINARY' | 'NUMERIC';
  tracking_unit: string | null;
  tracking_unit_goal: number | null;
  completed: boolean;
  log_id: string | null;
  current_value: number | null;
};

export type HabitCategory =
  | 'HEALTH'
  | 'LEARNING'
  | 'WORK'
  | 'HOBBY'
  | 'PRODUCTIVITY'
  | 'OTHER';

export type HabitWeekday =
  | 'MONDAY'
  | 'TUESDAY'
  | 'WEDNESDAY'
  | 'THURSDAY'
  | 'FRIDAY'
  | 'SATURDAY'
  | 'SUNDAY';

export type HabitTrackingType = 'BINARY' | 'NUMERIC';

export type HabitTrackingUnit =
  | 'MINUTES'
  | 'HOURS'
  | 'TIMES'
  | 'KILOMETERS'
  | 'PAGES'
  | 'OTHER';
