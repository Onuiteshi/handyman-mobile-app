import { FadeIn, SlideIn } from '@/components/animations';
import { ProgressIndicator } from '@/components/artisan/ProgressIndicator';
import { borderRadius, colors, spacing, typography } from '@/constants';
import { clearRegistrationData } from '@/utils/artisanRegistrationStorage';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withRepeat,
    withSequence,
    withSpring,
    withTiming,
} from 'react-native-reanimated';

// Balloon component with floating animation
const Balloon = ({ delay, color, left }: { delay: number; color: string; left: string }) => {
  const translateY = useSharedValue(0);
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-20, { duration: 2000 }),
          withTiming(0, { duration: 2000 })
        ),
        -1,
        true
      )
    );
    translateX.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(10, { duration: 1500 }),
          withTiming(-10, { duration: 1500 })
        ),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { translateX: translateX.value },
    ],
  }));

  return (
    <Animated.View style={[styles.balloon, { left, backgroundColor: color }, animatedStyle]}>
      <View style={[styles.balloonString, { backgroundColor: color }]} />
    </Animated.View>
  );
};

// Confetti particle component
const ConfettiParticle = ({ delay, color, left }: { delay: number; color: string; left: string }) => {
  const translateY = useSharedValue(-50);
  const rotate = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withTiming(600, { duration: 3000 })
    );
    rotate.value = withDelay(
      delay,
      withRepeat(
        withTiming(360, { duration: 1000 }),
        -1,
        false
      )
    );
    opacity.value = withDelay(
      delay + 2000,
      withTiming(0, { duration: 1000 })
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.confetti,
        { left, backgroundColor: color },
        animatedStyle,
      ]}
    />
  );
};

export default function SuccessScreen() {
  const router = useRouter();
  const scale = useSharedValue(0);

  useEffect(() => {
    // Animate checkmark icon
    scale.value = withDelay(
      500,
      withSpring(1, {
        damping: 10,
        stiffness: 100,
      })
    );

    // Clear registration data after successful submission
    const clearData = async () => {
      try {
        await clearRegistrationData();
      } catch (err) {
        console.error('Error clearing registration data:', err);
      }
    };
    clearData();
  }, []);

  const checkmarkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleContinue = () => {
    // Navigate to artisan dashboard
    router.replace('/(artisan)/(tabs)/dashboard');
  };

  return (
    <View style={styles.container}>
      {/* Balloons */}
      <Balloon delay={0} color="#FF6B6B" left="10%" />
      <Balloon delay={200} color="#4ECDC4" left="25%" />
      <Balloon delay={400} color="#FFE66D" left="75%" />
      <Balloon delay={600} color="#95E1D3" left="85%" />

      {/* Confetti */}
      {[...Array(15)].map((_, i) => (
        <ConfettiParticle
          key={i}
          delay={i * 100}
          color={['#FF6B6B', '#4ECDC4', '#FFE66D', '#95E1D3', colors.primary][i % 5]}
          left={`${10 + (i * 6)}%`}
        />
      ))}

      <FadeIn delay={200}>
        <ProgressIndicator currentStep={3} totalSteps={3} />
      </FadeIn>

      <View style={styles.content}>
        {/* Checkmark Icon */}
        <Animated.View style={[styles.checkmarkContainer, checkmarkStyle]}>
          <View style={styles.checkmarkCircle}>
            <Ionicons name="checkmark" size={80} color={colors.black} />
          </View>
        </Animated.View>

        <SlideIn direction="up" delay={700}>
          <Text style={styles.heading}>Success!</Text>
        </SlideIn>

        <SlideIn direction="up" delay={900}>
          <Text style={styles.message}>
            Application submitted successfully. Await approval response in 72hours
          </Text>
        </SlideIn>
      </View>

      <SlideIn direction="up" delay={1100}>
        <Pressable
          style={styles.continueButton}
          onPress={handleContinue}
          testID="continue-button"
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </Pressable>
      </SlideIn>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.xl,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkContainer: {
    marginBottom: spacing.xl,
  },
  checkmarkCircle: {
    width: 160,
    height: 160,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  heading: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize['4xl'],
    color: colors.primary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  message: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 28,
    paddingHorizontal: spacing.lg,
  },
  balloon: {
    position: 'absolute',
    top: 100,
    width: 40,
    height: 50,
    borderRadius: 20,
    zIndex: 1,
  },
  balloonString: {
    position: 'absolute',
    bottom: -30,
    left: '50%',
    width: 1,
    height: 30,
    marginLeft: -0.5,
  },
  confetti: {
    position: 'absolute',
    top: 50,
    width: 8,
    height: 8,
    borderRadius: 2,
    zIndex: 2,
  },
  continueButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  continueButtonText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.lg,
    color: colors.black,
  },
});
