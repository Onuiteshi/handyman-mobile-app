import { ScaleButton } from '@/components/animations/ScaleButton';
import { colors, spacing, typography } from '@/constants';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Dimensions,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const onboardingData = [
  {
    image: require('../assets/images/onboarding_1_image.png'),
    heading: 'Find skilled artisans here!',
    subtext: 'Find trusted professionals for any home or office need.',
  },
  {
    image: require('../assets/images/onboarding_2_image.png'),
    heading: 'Browse a wide range of services',
    subtext: 'Compare profiles and reviews to pick the perfect artisan for your project.',
  },
  {
    image: require('../assets/images/onboarding_3_image.png'),
    heading: 'Book with confidence!',
    subtext: 'Enjoy secure payments, real-time updates, and dedicated support.',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const carouselRef = useRef<any>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { setCompleted } = useOnboardingStore();

  const handleSkip = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setCompleted(true);
    router.replace('/(auth)/welcome');
  };

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (currentIndex < onboardingData.length - 1) {
      carouselRef.current?.scrollTo({ index: currentIndex + 1 });
    } else {
      setCompleted(true);
      router.replace('/(auth)/welcome');
    }
  };

  const renderItem = ({ item, index }: { item: typeof onboardingData[0]; index: number }) => {
    return (
      <View style={styles.slide}>
        <Image source={item.image} style={styles.image} resizeMode="contain" />
        <View style={styles.textContainer}>
          <Text style={styles.heading}>{item.heading}</Text>
          <Text style={styles.subtext}>{item.subtext}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={handleSkip} style={styles.skipButton}>
        <Text style={styles.skipText}>Skip</Text>
      </Pressable>

      <Carousel
        ref={carouselRef}
        data={onboardingData}
        renderItem={renderItem}
        width={SCREEN_WIDTH}
        onSnapToItem={setCurrentIndex}
        loop={false}
        enabled={true}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {onboardingData.map((_, index) => (
            <Dot key={index} active={index === currentIndex} />
          ))}
        </View>

        <ScaleButton onPress={handleNext} style={styles.nextButton}>
          <View style={styles.nextButtonContent}>
            <Ionicons name="arrow-forward" size={24} color={colors.secondary} />
          </View>
        </ScaleButton>
      </View>
    </View>
  );
}

const Dot = ({ active }: { active: boolean }) => {
  const scale = useSharedValue(active ? 1.2 : 1);
  const opacity = useSharedValue(active ? 1 : 0.5);

  React.useEffect(() => {
    scale.value = withTiming(active ? 1.2 : 1, { duration: 300 });
    opacity.value = withTiming(active ? 1 : 0.5, { duration: 300 });
  }, [active]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.dot,
        { backgroundColor: active ? colors.primary : colors.white },
        animatedStyle,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    zIndex: 10,
    padding: spacing.sm,
  },
  skipText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.md,
    color: colors.primary,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  image: {
    width: SCREEN_WIDTH * 0.9,
    height: SCREEN_WIDTH * 0.9,
    marginBottom: spacing.xl,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  heading: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize['3xl'],
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtext: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  dots: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  nextButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

