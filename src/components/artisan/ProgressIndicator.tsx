import { colors, spacing } from '@/constants';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentStep,
  totalSteps,
}) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: totalSteps }, (_, index) => {
        const stepNumber = index + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <React.Fragment key={stepNumber}>
            {/* Step Circle */}
            <View
              testID={`circle-${stepNumber}`}
              style={[
                styles.circle,
                isCompleted && styles.circleCompleted,
                isCurrent && styles.circleCurrent,
              ]}
            >
              <View
                testID={`inner-circle-${stepNumber}`}
                style={[
                  styles.innerCircle,
                  (isCompleted || isCurrent) && styles.innerCircleActive,
                ]}
              />
            </View>

            {/* Connecting Line (not after last step) */}
            {stepNumber < totalSteps && (
              <View
                testID={`line-${stepNumber}`}
                style={[
                  styles.line,
                  isCompleted && styles.lineCompleted,
                ]}
              />
            )}
          </React.Fragment>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  circleCompleted: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  circleCurrent: {
    borderColor: colors.primary,
    backgroundColor: 'transparent',
  },
  innerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.textSecondary,
  },
  innerCircleActive: {
    backgroundColor: colors.primary,
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: colors.textSecondary,
    marginHorizontal: spacing.xs,
  },
  lineCompleted: {
    backgroundColor: colors.primary,
  },
});
