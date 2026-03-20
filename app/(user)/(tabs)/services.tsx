import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DARK } from '@/constants/theme';

export default function ServicesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Services (Coming Soon)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: DARK.white,
    fontFamily: 'DMSans-Medium',
  },
});
