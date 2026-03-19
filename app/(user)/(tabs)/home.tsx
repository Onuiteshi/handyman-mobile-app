import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  FlatList,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { FadeIn, SlideIn } from '@/components/animations';
import { CategoryCard } from '@/components/common/CategoryCard';
import { ScaleButton } from '@/components/animations/ScaleButton';
import { colors, typography, spacing, borderRadius } from '@/constants';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/stores/authStore';
import * as Haptics from 'expo-haptics';

const categories = [
  {
    id: '1',
    title: 'Medical',
    icon: 'medical' as const,
    backgroundColor: '#E3F2FD',
    iconColor: '#2196F3',
  },
  {
    id: '2',
    title: 'Electrical',
    icon: 'flash' as const,
    backgroundColor: '#E8F5E9',
    iconColor: '#4CAF50',
  },
  {
    id: '3',
    title: 'Cleaning',
    icon: 'broom' as const,
    backgroundColor: '#FCE4EC',
    iconColor: '#E91E63',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleCategoryPress = (categoryId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Navigate to category services
  };

  const renderCategory = ({ item, index }: { item: typeof categories[0]; index: number }) => (
    <SlideIn direction="right" delay={300 + index * 100} distance={30}>
      <CategoryCard
        title={item.title}
        icon={item.icon}
        backgroundColor={item.backgroundColor}
        iconColor={item.iconColor}
        onPress={() => handleCategoryPress(item.id)}
      />
    </SlideIn>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {/* Header */}
        <FadeIn delay={200}>
          <View style={styles.header}>
            <View style={styles.profileSection}>
              <Image
                source={require('../../../assets/images/logo.png')}
                style={styles.profileImage}
              />
              <Text style={styles.userName}>
                {user?.name || 'Emmanuel O.'}
              </Text>
            </View>
            <ScaleButton onPress={() => {}} style={styles.notificationButton}>
              <Ionicons name="notifications" size={24} color={colors.secondary} />
              <View style={styles.notificationBadge} />
            </ScaleButton>
          </View>
        </FadeIn>

        {/* Search Bar */}
        <SlideIn direction="left" delay={300}>
          <Pressable
            style={styles.searchBar}
            onPress={() => {
              // Navigate to search screen
            }}
          >
            <Ionicons name="search" size={20} color={colors.textSecondary} />
            <Text style={styles.searchPlaceholder}>
              Search artisans, services, etc...
            </Text>
            <ScaleButton onPress={() => {}} style={styles.filterButton}>
              <Ionicons name="options" size={20} color={colors.primary} />
            </ScaleButton>
          </Pressable>
        </SlideIn>

        {/* Banner */}
        <FadeIn delay={400}>
          <View style={styles.banner}>
            {/* Placeholder for featured content */}
          </View>
        </FadeIn>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <View style={styles.categoriesHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <Pressable>
              <Text style={styles.seeAllText}>See all</Text>
            </Pressable>
          </View>

          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.md,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primary,
  },
  userName: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.lg,
    color: colors.secondary,
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    gap: spacing.sm,
  },
  searchPlaceholder: {
    flex: 1,
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  filterButton: {
    padding: spacing.xs,
  },
  banner: {
    height: 160,
    backgroundColor: '#E0E0E0',
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  categoriesSection: {
    marginTop: spacing.md,
  },
  categoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.xl,
    color: colors.secondary,
  },
  seeAllText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.primary,
  },
  categoriesList: {
    paddingHorizontal: spacing.lg,
  },
});

