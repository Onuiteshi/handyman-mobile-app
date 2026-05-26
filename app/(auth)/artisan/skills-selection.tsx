import { FadeIn, SlideIn } from '@/components/animations';
import { ProgressIndicator } from '@/components/artisan/ProgressIndicator';
import { SkillChip } from '@/components/artisan/SkillChip';
import { borderRadius, colors, spacing, typography } from '@/constants';
import {
    loadSelectedSkills,
    saveSelectedSkills
} from '@/utils/artisanRegistrationStorage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

const PREDEFINED_SKILLS = [
  'Plumbing',
  'Electrician',
  'Mechanic',
  'House cleaner',
  'Dry cleaner',
  'Carpenter',
  'Market errands',
  'Chef',
  'Other skills',
  'More skills',
];

export default function SkillsSelectionScreen() {
  const router = useRouter();
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Restore previously selected skills on mount
  useEffect(() => {
    const restoreSkills = async () => {
      try {
        const savedSkills = await loadSelectedSkills();
        if (savedSkills.length > 0) {
          setSelectedSkills(savedSkills);
        }
      } catch (err) {
        console.error('Error restoring skills:', err);
      }
    };
    restoreSkills();
  }, []);

  const handleSkillToggle = (skill: string) => {
    setError(null);
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((s) => s !== skill)
        : [...prev, skill]
    );
  };

  const handleNext = async () => {
    if (selectedSkills.length === 0) {
      setError('Please select at least one skill');
      return;
    }

    setLoading(true);
    setError(null);

    // Save skills before navigating
    try {
      await saveSelectedSkills(selectedSkills);
    } catch (err) {
      console.error('Error saving skills:', err);
      // Continue navigation even if save fails
    }
    
    setLoading(false);
    // Navigate to document upload screen
    router.push('/(auth)/artisan/document-upload');
  };

  return (
    <View style={styles.container}>
      <FadeIn delay={200}>
        <ProgressIndicator currentStep={1} totalSteps={3} />
      </FadeIn>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SlideIn direction="up" delay={300}>
          <Text style={styles.heading}>Select skills</Text>
        </SlideIn>

        <SlideIn direction="up" delay={400}>
          <Text style={styles.description}>
            Choose the skills that best describes the services you render
          </Text>
        </SlideIn>

        <SlideIn direction="up" delay={500}>
          <View style={styles.skillsContainer}>
            {PREDEFINED_SKILLS.map((skill, index) => (
              <FadeIn key={skill} delay={600 + index * 50}>
                <SkillChip
                  label={skill}
                  selected={selectedSkills.includes(skill)}
                  onPress={() => handleSkillToggle(skill)}
                />
              </FadeIn>
            ))}
          </View>
        </SlideIn>

        {error && (
          <FadeIn>
            <Text style={styles.errorText}>{error}</Text>
          </FadeIn>
        )}
      </ScrollView>

      <SlideIn direction="up" delay={700}>
        <Pressable
          style={[styles.nextButton, loading && styles.nextButtonDisabled]}
          onPress={handleNext}
          disabled={loading}
          testID="next-button"
        >
          {loading ? (
            <View style={styles.buttonContent}>
              <ActivityIndicator size="small" color={colors.black} />
              <Text style={styles.nextButtonText}>Loading...</Text>
            </View>
          ) : (
            <Text style={styles.nextButtonText}>Next</Text>
          )}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.lg,
  },
  heading: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize['3xl'],
    color: colors.primary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  description: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
    lineHeight: 24,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  errorText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.error,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  nextButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  nextButtonText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.lg,
    color: colors.black,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
