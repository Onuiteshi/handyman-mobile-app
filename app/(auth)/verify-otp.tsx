import { FadeIn, SlideIn } from '@/components/animations';
import { Button } from '@/components/common/Button';
import { borderRadius, colors, spacing, typography } from '@/constants';
import { useResendOTP, useVerifyOTP } from '@/hooks/useAuth';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSequence,
    withTiming
} from 'react-native-reanimated';
import Toast from 'react-native-toast-message';

const OTP_LENGTH = 6;

export default function VerifyOTPScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const phone = (params.phone as string) || '';
  const isSignup = params.isSignup === 'true';

  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const shakeAnimation = useSharedValue(0);

  const verifyMutation = useVerifyOTP();
  const resendMutation = useResendOTP();

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all filled
    if (newOtp.every((digit) => digit !== '') && newOtp.join('').length === OTP_LENGTH) {
      handleVerify();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpCode = otp.join('');
    if (otpCode.length === OTP_LENGTH) {
      verifyMutation.mutate({ phone, otp: otpCode, isSignup }, {
        onSuccess: (res) => {
          Toast.show({ type: 'success', text1: 'Success', text2: 'OTP Verified' });
          if (res.data.user?.profileComplete) {
            router.replace('/(user)/(tabs)/home');
          } else {
            // Route to role selection for new users
            router.push('/(auth)/role-selection');
          }
        },
        onError: (err: any) => {
          Toast.show({ type: 'error', text1: 'Verification failed', text2: err.message });
          triggerShake();
        }
      });
    } else {
      triggerShake();
    }
  };

  const triggerShake = () => {
    shakeAnimation.value = withSequence(
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(-10, { duration: 50 }),
      withTiming(10, { duration: 50 }),
      withTiming(0, { duration: 50 })
    );
  };

  const handleResend = () => {
    if (!canResend || resendMutation.isPending) return;
    
    if (phone) {
      resendMutation.mutate(phone, {
        onSuccess: () => {
          Toast.show({ 
            type: 'success', 
            text1: 'OTP Sent', 
            text2: 'Check your backend console for the new OTP' 
          });
          setCountdown(60);
          setCanResend(false);
          setOtp(['', '', '', '', '', '']);
          inputRefs.current[0]?.focus();
        },
        onError: (err: any) => {
          Toast.show({ 
            type: 'error', 
            text1: 'Failed to send OTP', 
            text2: err.message || 'Please try again' 
          });
        }
      });
    } else {
      Toast.show({ 
        type: 'error', 
        text1: 'Error', 
        text2: 'Phone number is missing' 
      });
    }
  };

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeAnimation.value }],
  }));

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.white} />
        </Pressable>
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressDot, { backgroundColor: colors.primary }]} />
        <View style={[styles.progressDot, { backgroundColor: colors.white }]} />
      </View>

      <FadeIn delay={200}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </FadeIn>

      <SlideIn direction="up" delay={300}>
        <Text style={styles.heading}>Enter OTP</Text>
      </SlideIn>

      <SlideIn direction="up" delay={400}>
        <Text style={styles.subtext}>
          Enter the OTP code we just sent you to {phone}
        </Text>
      </SlideIn>

      <Animated.View style={[styles.otpContainer, shakeStyle]}>
        {otp.map((digit, index) => (
          <SlideIn
            key={index}
            direction="right"
            delay={500 + index * 50}
            distance={20}
          >
            <TextInput
              ref={(ref) => { inputRefs.current[index] = ref; }}
              style={[
                styles.otpInput,
                digit && styles.otpInputFilled,
                index === otp.findIndex((d) => d === '') && styles.otpInputActive,
              ]}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          </SlideIn>
        ))}
      </Animated.View>

      <SlideIn direction="up" delay={800}>
        <Button 
          title={verifyMutation.isPending ? "Verifying..." : "Verify"} 
          onPress={handleVerify} 
          style={styles.button} 
          disabled={verifyMutation.isPending}
        />
      </SlideIn>

      <SlideIn direction="up" delay={900}>
        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't get OTP? </Text>
          <Pressable onPress={handleResend} disabled={!canResend || resendMutation.isPending}>
            <Text
              style={[
                styles.resendLink,
                (!canResend || resendMutation.isPending) && styles.resendLinkDisabled,
              ]}
            >
              {resendMutation.isPending 
                ? 'Sending...' 
                : canResend 
                  ? 'Resend OTP' 
                  : `Resend in ${countdown}s`}
            </Text>
          </Pressable>
        </View>
      </SlideIn>

      <SlideIn direction="up" delay={1000}>
        <Pressable onPress={() => router.back()} style={styles.changePhoneContainer}>
          <Ionicons name="phone-portrait-outline" size={16} color={colors.primary} />
          <Text style={styles.changePhoneText}>Change Phone Number</Text>
        </Pressable>
      </SlideIn>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  keyboardView: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 60,
  },
  header: {
    marginBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  progressContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.xl,
    alignSelf: 'center',
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  logo: {
    width: 60,
    height: 60,
    alignSelf: 'center',
    marginBottom: spacing.xl,
  },
  heading: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize['3xl'],
    color: colors.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtext: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  otpInput: {
    width: 48,
    height: 52,
    backgroundColor: '#2C2C2C',
    borderRadius: borderRadius.md,
    textAlign: 'center',
    fontFamily: typography.fontFamily.bold,
    fontSize: 22,
    color: colors.white,
    borderWidth: 1,
    borderColor: colors.textSecondary,
  },
  otpInputFilled: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  otpInputActive: {
    borderColor: colors.primary,
    borderWidth: 2,
    transform: [{ scale: 1.05 }],
  },
  button: {
    marginBottom: spacing.xl,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resendText: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.white,
  },
  resendLink: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.primary,
  },
  resendLinkDisabled: {
    opacity: 0.5,
  },
  changePhoneContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
    gap: spacing.xs,
  },
  changePhoneText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.primary,
  },
});

