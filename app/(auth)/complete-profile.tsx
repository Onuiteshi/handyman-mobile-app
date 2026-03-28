import { FadeIn, SlideIn } from '@/components/animations';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { colors, spacing, typography } from '@/constants';
import { useCompleteProfile } from '@/hooks/useAuth';
import { useAuthStore } from '@/stores/authStore';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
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
import Toast from 'react-native-toast-message';

export default function CompleteProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { setUser, setAuthenticated } = useAuthStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    email?: string;
    address?: string;
  }>({});

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    // Email is optional, but if provided, must be valid
    if (email.trim() && !validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!address.trim()) {
      newErrors.address = 'Address is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const completeProfileMutation = useCompleteProfile();

  const handleSave = () => {
    if (validateForm()) {
      const profileData: any = {
        name: fullName.trim(),
        address: address.trim(),
      };
      
      // Only include email if provided
      if (email.trim()) {
        profileData.email = email.trim();
      }

      completeProfileMutation.mutate(
        profileData,
        {
          onSuccess: () => {
            Toast.show({
              type: 'success',
              text1: 'Profile Updated',
              text2: 'Your profile has been saved successfully',
            });
            router.replace('/(user)/(tabs)/home');
          },
          onError: (error: any) => {
            Toast.show({
              type: 'error',
              text1: 'Error',
              text2: error.message || 'Could not save profile',
            });
          },
        }
      );
    } else {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please fill in all required fields correctly',
      });
    }
  };

  // Listen for address returned from address selection screen
  useEffect(() => {
    if (params.selectedAddress && typeof params.selectedAddress === 'string') {
      setAddress(params.selectedAddress);
      setErrors((prev) => ({ ...prev, address: undefined }));
    }
    // Restore form values if they were passed back
    if (params.fullName && typeof params.fullName === 'string') {
      setFullName(params.fullName);
    }
    if (params.email && typeof params.email === 'string') {
      setEmail(params.email);
    }
  }, [params.selectedAddress, params.fullName, params.email]);

  const handleOpenAddressSelection = () => {
    // Navigate to the address selection screen with current form values
    router.push({
      pathname: '../address-selection' as any,
      params: {
        fullName: fullName,
        email: email,
        returnTo: '/(auth)/complete-profile'
      }
    });
  };

  const handleFullNameChange = (text: string) => {
    setFullName(text);
    if (errors.fullName) {
      setErrors((prev) => ({ ...prev, fullName: undefined }));
    }
  };

  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: undefined }));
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
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.white} />
          </Pressable>
          <FadeIn delay={200}>
            <Image
              source={require('../../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </FadeIn>
        </View>

        <SlideIn direction="up" delay={300}>
          <Text style={styles.heading}>Fill in details</Text>
        </SlideIn>

        <SlideIn direction="up" delay={400}>
          <Text style={styles.subtext}>
            Provide necessary information to finish account creation
          </Text>
        </SlideIn>

        <SlideIn direction="up" delay={500}>
          <Input
            placeholder="Full Name"
            value={fullName}
            onChangeText={handleFullNameChange}
            error={errors.fullName}
            containerStyle={styles.inputContainer}
            autoCapitalize="words"
          />
        </SlideIn>

        <SlideIn direction="up" delay={600}>
          <Input
            placeholder="Email (Optional)"
            value={email}
            onChangeText={handleEmailChange}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.email}
            containerStyle={styles.inputContainer}
          />
        </SlideIn>

        <SlideIn direction="up" delay={700}>
          <Pressable onPress={handleOpenAddressSelection}>
            <Input
              placeholder="Address"
              value={address}
              editable={false}
              rightIcon="location"
              onRightIconPress={handleOpenAddressSelection}
              error={errors.address}
              containerStyle={styles.inputContainer}
              pointerEvents="none"
            />
          </Pressable>
        </SlideIn>

        <SlideIn direction="up" delay={800}>
          <Button
            title={completeProfileMutation.isPending ? "Saving..." : "Save"}
            onPress={handleSave}
            style={styles.button}
            disabled={!fullName || !address || completeProfileMutation.isPending}
          />
        </SlideIn>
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
    paddingTop: 60,
    paddingBottom: spacing.xl,
  },
  header: {
    marginBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  logo: {
    width: 40,
    height: 40,
    alignSelf: 'flex-start',
  },
  heading: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize['3xl'],
    color: colors.primary,
    marginBottom: spacing.sm,
  },
  subtext: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  button: {
    marginTop: spacing.lg,
  },
});
