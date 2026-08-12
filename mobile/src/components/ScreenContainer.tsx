import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenContainerProps = {
  children: ReactNode;
};

export default function ScreenContainer({
  children,
}: ScreenContainerProps) {
  return (
      <SafeAreaView style={styles.content}>
        {children}
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
  },
});
