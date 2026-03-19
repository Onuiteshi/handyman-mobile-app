import { Easing } from 'react-native-reanimated';

export const ANIMATION_CONFIG = {
  // Durations
  FAST: 200,
  NORMAL: 300,
  SLOW: 400,
  VERY_SLOW: 600,

  // Easings
  EASE_OUT: Easing.bezier(0.25, 0.1, 0.25, 1),
  EASE_IN_OUT: Easing.bezier(0.42, 0, 0.58, 1),
  SPRING: Easing.elastic(1.2),

  // Spring configs
  SPRING_CONFIG: {
    damping: 15,
    mass: 1,
    stiffness: 150,
  },

  // Gesture configs
  GESTURE_CONFIG: {
    minDist: 10,
    minVelocity: 300,
  },
};

export const LAYOUT_ANIMATION = {
  duration: 300,
  type: 'spring' as const,
  springDamping: 0.7,
};

