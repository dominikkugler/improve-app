import { Tabs } from 'expo-router';

export default function AuthLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="dashboard"
        options={{ title: 'Dashboard' }}
      />
      <Tabs.Screen
        name="habits"
        options={{ title: 'Habits' }}
      />
      <Tabs.Screen
        name="new-habit"
        options={{ title: 'New Habit' }}
      />
      <Tabs.Screen
        name="profile"
        options={{ title: 'Profile' }}
      />
      <Tabs.Screen
        name="more"
        options={{ title: 'More' }}
      />
    </Tabs>
  );
}
