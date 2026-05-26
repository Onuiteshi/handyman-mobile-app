import { FadeIn, SlideIn } from '@/components/animations';
import { borderRadius, colors, spacing, typography } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View
} from 'react-native';

type Role = 'customer' | 'artisan' | null;

export default function RoleSelectionScreen() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRoleSelect = (role: Role) => {
    if (loading) return;
    
    setSelectedRole(role);
    setError(null);
    setLoading(true);
    
    // Navigate based on role selection
    setTimeout(() => {
      try {
        if (role === 'artisan') {
          router.push('/(auth)/artisan/skills-selection');
        } else if (role === 'customer') {
          // Navigate to customer flow (complete-profile)
          router.push('/(auth)/complete-profile');
        }
        setLoading(false);
      } catch (err) {
        console.error('Navigation error:', err);
        setError('Failed to navigate. Please try again');
        setLoading(false);
        setSelectedRole(null);
      }
    }, 300); // Small delay for visual feedback
  };

  return (
    <View style={styles.container}>
      <FadeIn delay={200}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </FadeIn>

      <SlideIn direction="up" delay={400}>
        <Text style={styles.heading}>Choose Your Role</Text>
      </SlideIn>

      <SlideIn direction="up" delay={500}>
        <Text style={styles.subtext}>
          Select how you want to use the platform
        </Text>
      </SlideIn>

      <View style={styles.rolesContainer}>
        <SlideIn direction="left" delay={600}>
          <Pressable
            style={[
              styles.roleCard,
              selectedRole === 'customer' && styles.roleCardSelected,
            ]}
            onPress={() => handleRoleSelect('customer')}
            disabled={loading}
          >
            <View style={[
              styles.iconContainer,
              selectedRole === 'customer' && styles.iconContainerSelected,
            ]}>
              <Ionicons
                name="person-outline"
                size={40}
                color={selectedRole === 'customer' ? colors.secondary : colors.primary}
              />
            </View>
            <Text style={styles.roleTitle}>Customer</Text>
            <Text style={styles.roleDescription}>
              Find and hire skilled artisans for your needs
            </Text>
          </Pressable>
        </SlideIn>

        <SlideIn direction="right" delay={700}>
          <Pressable
            style={[
              styles.roleCard,
              selectedRole === 'artisan' && styles.roleCardSelected,
            ]}
            onPress={() => handleRoleSelect('artisan')}
            disabled={loading}
          >
            <View style={[
              styles.iconContainer,
              selectedRole === 'artisan' && styles.iconContainerSelected,
            ]}>
              <Ionicons
                name="construct-outline"
                size={40}
                color={selectedRole === 'artisan' ? colors.secondary : colors.primary}
              />
            </View>
            <Text style={styles.roleTitle}>Artisan</Text>
            <Text style={styles.roleDescription}>
              Offer your skills and connect with customers
            </Text>
          </Pressable>
        </SlideIn>
      </View>

      {loading && (
        <FadeIn>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
          </View>
        </FadeIn>
      )}

      {error && (
        <FadeIn>
          <Text style={styles.errorText}>{error}</Text>
        </FadeIn>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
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
    marginBottom: spacing.xxl,
  },
  rolesContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.lg,
  },
  roleCard: {
    backgroundColor: '#2C2C2C',
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  roleCardSelected: {
    borderColor: colors.primary,
    backgroundColor: '#3A3A3A',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(255, 201, 60, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconContainerSelected: {
    backgroundColor: colors.primary,
  },
  roleTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.xl,
    color: colors.white,
    marginBottom: spacing.sm,
  },
  roleDescription: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  errorText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
