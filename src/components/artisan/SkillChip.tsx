import { borderRadius, colors, spacing } from '@/constants';
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

interface SkillChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export const SkillChip: React.FC<SkillChipProps> = ({
  label,
  selected,
  onPress,
}) => {
  return (
    <Pressable
      testID={`skill-chip-${label}`}
      style={[styles.chip, selected && styles.chipSelected]}
      onPress={onPress}
    >
      <Text style={[styles.label, selected && styles.labelSelected]}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.textSecondary,
    borderWidth: 2,
    borderColor: colors.textSecondary,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.white,
  },
  labelSelected: {
    color: colors.black,
  },
});
