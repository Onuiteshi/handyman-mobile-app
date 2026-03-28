import { colors } from '@/constants';
import { useAuthStore } from '@/stores/authStore';
import { useOnboardingStore } from '@/stores/onboardingStore';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated, token } = useAuthStore();
  const { hasCompletedOnboarding } = useOnboardingStore();
  const [isHydrated, setIsHydrated] = useState(false);

  const logoScale = useSharedValue(0.8);
  const logoOpacity = useSharedValue(0);
  const screenOpacity = useSharedValue(1);

  // Wait for store to hydrate from AsyncStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHydrated(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Logo animation
    logoOpacity.value = withTiming(1, { duration: 800 });
    logoScale.value = withSpring(1, {
      damping: 10,
      stiffness: 100,
    });
  }, []);

  useEffect(() => {
    // Don't navigate until store is hydrated
    if (!isHydrated) return;

    let navigateTimer: NodeJS.Timeout;
    
    const timer = setTimeout(() => {
      // Start fade out animation
      screenOpacity.value = withTiming(0, { duration: 300 });
      
      // Navigate after animation completes (outside worklet context)
      navigateTimer = setTimeout(() => {
        // Use replace to prevent going back to splash screen
        if (!hasCompletedOnboarding) {
          router.replace('/onboarding');
        } else if (!isAuthenticated || !token) {
          router.replace('/(auth)/welcome');
        } else {
          router.replace('/(user)/(tabs)/home');
        }
      }, 300);
    }, 2000);

    return () => {
      clearTimeout(timer);
      if (navigateTimer) {
        clearTimeout(navigateTimer);
      }
    };
  }, [hasCompletedOnboarding, isAuthenticated, token, router, isHydrated]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const screenAnimatedStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  return (
    <Animated.View style={[styles.container, screenAnimatedStyle]}>
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <Image
          source={require('../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 120,
    height: 120,
  },
});

