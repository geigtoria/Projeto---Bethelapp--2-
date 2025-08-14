import React from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BeautifulView({ children, style }: { children: React.ReactNode, style?: StyleProp<ViewStyle> }) {
  return (
    <SafeAreaView style={[styles.safeArea, style]} children={children} />
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    overflow: 'visible',
    backgroundColor: '#C8AEEB',
  },
});

