import { FadeIn, SlideIn } from '@/components/animations';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { borderRadius, colors, spacing, typography } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useLogin, useSignup } from '@/hooks/useAuth';
import { Role } from '@/types/auth';
import Toast from 'react-native-toast-message';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CountryPicker, { CountryCode } from 'react-native-country-picker-modal';

export default function WelcomeScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState<CountryCode>('NG');
  const [callingCode, setCallingCode] = useState('234');
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const loginMutation = useLogin();
  const signupMutation = useSignup();

  const handleContinue = () => {
    // Validate Nigerian phone number (10 or 11 digits after +234)
    const cleanPhone = phoneNumber.replace(/\D/g, '');
    
    if ((cleanPhone.length === 10 || cleanPhone.length === 11) && callingCode === '234') {
      const formattedPhone = `+${callingCode}${cleanPhone.slice(-10)}`; // normalize to +234...

      // Try to login first
      loginMutation.mutate(formattedPhone, {
        onSuccess: () => {
          router.push({ pathname: '/(auth)/verify-otp', params: { phone: formattedPhone } });
        },
        onError: (error: any) => {
          // If user doesn't exist, register them as CUSTOMER
          if (error.status === 404 || error.message?.toLowerCase().includes('not found')) {
            signupMutation.mutate(
              { phone: formattedPhone, role: Role.CUSTOMER },
              {
                onSuccess: () => {
                  router.push({ pathname: '/(auth)/verify-otp', params: { phone: formattedPhone } });
                },
                onError: (regErr: any) => {
                  Toast.show({ type: 'error', text1: 'Registration failed', text2: regErr.message });
                },
              }
            );
          } else {
            Toast.show({ type: 'error', text1: 'Login failed', text2: error.message });
          }
        },
      });
    } else {
      Toast.show({ type: 'error', text1: 'Invalid Phone', text2: 'Please enter a valid 10-digit mobile number' });
    }
  };

  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
        <FadeIn delay={200}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </FadeIn>

        <SlideIn direction="up" delay={400}>
          <Text style={styles.heading}>Create Account</Text>
        </SlideIn>

        <SlideIn direction="up" delay={500}>
          <Text style={styles.subtext}>
            Enter your valid phone number to get started
          </Text>
        </SlideIn>

        <SlideIn direction="up" delay={600}>
          <View style={styles.phoneContainer}>
            <Pressable
              style={styles.countryCodeButton}
              onPress={() => setShowCountryPicker(true)}
            >
              <Text style={styles.countryCodeText}>+{callingCode}</Text>
              <Ionicons name="chevron-down" size={16} color={colors.white} />
            </Pressable>
            <View style={styles.phoneInputContainer}>
              <Input
                placeholder="Mobile Number"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                containerStyle={styles.phoneInput}
              />
            </View>
          </View>
        </SlideIn>

        <SlideIn direction="up" delay={700}>
          <Button 
            title={loginMutation.isPending || signupMutation.isPending ? "Loading..." : "Continue"} 
            onPress={handleContinue} 
            style={styles.button} 
            disabled={loginMutation.isPending || signupMutation.isPending}
          />
        </SlideIn>

        <SlideIn direction="up" delay={800}>
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>
        </SlideIn>

        <SlideIn direction="left" delay={900}>
          <View style={styles.socialButtons}>
            <Pressable style={styles.socialButton}>
              <Ionicons name="logo-facebook" size={24} color="#1877F2" />
              <Text style={styles.socialButtonText}>Facebook</Text>
            </Pressable>
            <Pressable style={styles.socialButton}>
              <Ionicons name="logo-google" size={24} color="#4285F4" />
              <Text style={styles.socialButtonText}>Google</Text>
            </Pressable>
          </View>
        </SlideIn>

        {showCountryPicker && (
          <CountryPicker
            visible={showCountryPicker}
            withCallingCode
            withFilter
            withFlag
            countryCode={countryCode}
            onSelect={(country) => {
              setCountryCode(country.cca2 as CountryCode);
              setCallingCode(country.callingCode[0]);
              setShowCountryPicker(false);
            }}
            onClose={() => setShowCountryPicker(false)}
          />
        )}
        </ScrollView>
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
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: 80,
    paddingBottom: spacing.xl,
  },
  logo: {
    width: 80,
    height: 80,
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
  phoneContainer: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
  },
  countryCodeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2C',
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    marginRight: spacing.sm,
    minWidth: 80,
  },
  countryCodeText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: 16,
    color: colors.white,
    marginRight: spacing.xs,
  },
  phoneInputContainer: {
    flex: 1,
  },
  phoneInput: {
    marginBottom: 0,
  },
  button: {
    marginBottom: spacing.xl,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.textSecondary,
    opacity: 0.3,
  },
  dividerText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.white,
    marginHorizontal: spacing.md,
  },
  socialButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  socialButtonText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.md,
    color: colors.secondary,
  },
});

