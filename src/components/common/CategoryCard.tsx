import { ScaleButton } from '@/components/animations/ScaleButton';
import { borderRadius, colors, spacing, typography } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';

interface CategoryCardProps {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  backgroundColor: string;
  iconColor: string;
  onPress: () => void;
  style?: ViewStyle;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  icon,
  backgroundColor,
  iconColor,
  onPress,
  style,
}) => {
  return (
    <ScaleButton onPress={onPress} style={[styles.card, { backgroundColor }, style]}>
      <View style={styles.content}>
        <Ionicons name={icon} size={40} color={iconColor} />
        <Text style={styles.title}>{title}</Text>
      </View>
    </ScaleButton>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 120,
    height: 140,
    borderRadius: borderRadius.lg,
    marginRight: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.secondary,
    marginTop: spacing.sm,
  },
});

