import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

type ScreenContainerProps = {
  children: ReactNode;
};

export default function ScreenContainer({
  children,
}: ScreenContainerProps) {
  return (
      <View style={[styles.content]}>
        {children}
      </View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
});
