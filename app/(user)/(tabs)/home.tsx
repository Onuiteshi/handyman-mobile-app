import { DARK } from '@/constants/theme';
import { useCategories, useMyJobs } from '@/hooks/useServices';
import { useAuthStore } from '@/stores/authStore';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [searchQuery, setSearchQuery] = useState('');

  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const { data: jobs = [], isLoading: jobsLoading } = useMyJobs();

  const handleBookService = () => {
    router.push('/(user)/book-service');
  };
  

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning,';
    if (hour < 18) return 'Good Afternoon,';
    return 'Good Evening,';
  };

  const stats = [
    { title: 'Ongoing', value: (jobs && Array.isArray(jobs) ? jobs.filter((j: any) => j.status === 'IN_PROGRESS').length : 0).toString() },
    { title: 'Completed', value: (jobs && Array.isArray(jobs) ? jobs.filter((j: any) => j.status === 'COMPLETED').length : 0).toString() },
    { title: 'Pending', value: (jobs && Array.isArray(jobs) ? jobs.filter((j: any) => j.status === 'PENDING').length : 0).toString() },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ─── Header ──────────────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <Image
                  source={{ uri: 'https://i.pravatar.cc/150?u=' + (user?.id || 'default') }}
                  style={styles.avatar}
                />
              </View>
              <View>
                <Animated.Text style={styles.greeting}>{getGreeting()}</Animated.Text>
                <Animated.Text style={styles.userName}>
                  {user?.name || 'User'}
                </Animated.Text>
              </View>
            </View>
            <Pressable style={styles.notificationBtn}>
              <MaterialCommunityIcons name="bell-outline" size={24} color={DARK.white} />
              <View style={styles.notificationBadge} />
            </Pressable>
          </View>

          <View style={styles.locationContainer}>
            <MaterialCommunityIcons name="map-marker" size={20} color={DARK.gold} />
            <Animated.Text style={styles.locationText} numberOfLines={1}>
              {user?.address || 'Lagos, Nigeria'}
            </Animated.Text>
            <MaterialCommunityIcons name="chevron-down" size={20} color={DARK.gray} />
          </View>
        </Animated.View>

        {/* ─── Search ──────────────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.searchContainer}>
          <View style={styles.searchInputWrapper}>
            <MaterialCommunityIcons name="magnify" size={24} color={DARK.gray} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for a service..."
              placeholderTextColor={DARK.gray}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <Pressable style={styles.filterBtn}>
            <MaterialCommunityIcons name="tune-variant" size={24} color={DARK.bg} />
          </Pressable>
        </Animated.View>

        {/* ─── Stats Cards ─────────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.statsContainer}>
          {stats.map((stat, idx) => (
            <View key={idx} style={styles.statCard}>
              <Animated.Text style={styles.statValue}>{stat.value}</Animated.Text>
              <Animated.Text style={styles.statTitle}>{stat.title}</Animated.Text>
            </View>
          ))}
        </Animated.View>

        {/* ─── Services Grid ───────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Animated.Text style={styles.sectionTitle}>Services</Animated.Text>
            <Pressable>
              <Animated.Text style={styles.seeAll}>See All</Animated.Text>
            </Pressable>
          </View>

          {catsLoading ? (
            <ActivityIndicator color={DARK.gold} />
          ) : !categories || !Array.isArray(categories) || categories.length === 0 ? (
            <View style={styles.emptyState}>
              <Animated.Text style={styles.emptyText}>No services available</Animated.Text>
            </View>
          ) : (
            <View style={styles.servicesGrid}>
              {(categories || []).slice(0, 6).map((category: any, idx: number) => {
                let iconName = 'wrench-outline';
                if (category.name.includes('Plumb')) iconName = 'water-pump';
                else if (category.name.includes('Clean')) iconName = 'broom';
                else if (category.name.includes('Elect')) iconName = 'lightning-bolt-outline';
                else if (category.name.includes('Paint')) iconName = 'format-paint';
                else if (category.name.includes('Carpent')) iconName = 'hammer';

                return (
                  <Animated.View
                    key={category.id}
                    entering={FadeInRight.delay(400 + idx * 100).springify()}
                    style={styles.serviceItem}
                  >
                    <Pressable
                      onPress={handleBookService}
                    >
                      <View style={styles.serviceIconWrapper}>
                        <MaterialCommunityIcons name={iconName as any} size={36} color={DARK.gold} />
                      </View>
                      <Animated.Text style={styles.serviceItemText}>{category.name}</Animated.Text>
                    </Pressable>
                  </Animated.View>
                );
              })}
            </View>
          )}
        </Animated.View>

        {/* ─── Recent Services ─────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(600).springify()} style={styles.section}>
          <View style={styles.sectionHeader}>
            <Animated.Text style={styles.sectionTitle}>Recent Services</Animated.Text>
            <Pressable>
              <Animated.Text style={styles.seeAll}>See All</Animated.Text>
            </Pressable>
          </View>

          {jobsLoading ? (
            <ActivityIndicator color={DARK.gold} />
          ) : !jobs || !Array.isArray(jobs) || jobs.length === 0 ? (
            <View style={styles.emptyState}>
              <Animated.Text style={styles.emptyText}>No recent services</Animated.Text>
            </View>
          ) : (
            (jobs || []).slice(0, 3).map((job: any) => (
              <Pressable key={job.id} style={styles.recentCard}>
                <View style={styles.recentIconWrapper}>
                  <MaterialCommunityIcons name="tools" size={24} color={DARK.gold} />
                </View>
                <View style={styles.recentInfo}>
                  <Animated.Text style={styles.recentTitle}>{job.service?.name || 'Service'}</Animated.Text>
                  <Animated.Text style={styles.recentDate}>
                    {new Date(job.createdAt).toLocaleDateString()}
                  </Animated.Text>
                </View>
                <View style={[
                  styles.statusBadge,
                  job.status === 'COMPLETED' && styles.statusCompleted,
                  job.status === 'IN_PROGRESS' && styles.statusProgress,
                ]}>
                  <Animated.Text style={[
                    styles.statusText,
                    job.status === 'COMPLETED' && styles.statusTextCompleted,
                    job.status === 'IN_PROGRESS' && styles.statusTextProgress,
                  ]}>
                    {job.status}
                  </Animated.Text>
                </View>
              </Pressable>
            ))
          )}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK.bg,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  
  /* Header */
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: DARK.bg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: DARK.gold,
    overflow: 'hidden',
    marginRight: 12,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  greeting: {
    color: DARK.grayLight,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
  },
  userName: {
    color: DARK.white,
    fontSize: 20,
    fontFamily: 'DMSans-Bold',
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: DARK.card,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 10,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: DARK.gold,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    color: DARK.white,
    fontSize: 15,
    fontFamily: 'DMSans-Medium',
    marginLeft: 6,
    marginRight: 4,
  },

  /* Search */
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.card,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginRight: 12,
    height: 52,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: DARK.white,
    fontSize: 15,
    fontFamily: 'DMSans-Regular',
  },
  filterBtn: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: DARK.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Stats */
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  statCard: {
    backgroundColor: DARK.card,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: 'center',
    width: '31%',
    borderWidth: 1,
    borderColor: DARK.border,
  },
  statValue: {
    color: DARK.white,
    fontSize: 24,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  statTitle: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Medium',
  },

  /* Generic Section */
  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: DARK.white,
    fontSize: 18,
    fontFamily: 'DMSans-Bold',
  },
  seeAll: {
    color: DARK.gold,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
  },

  /* Services Grid */
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -8,
  },
  serviceItem: {
    width: '33.33%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  serviceIconWrapper: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 20,
    backgroundColor: DARK.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: DARK.border,
  },
  serviceItemText: {
    color: DARK.white,
    fontSize: 13,
    fontFamily: 'DMSans-Medium',
    textAlign: 'center',
    lineHeight: 18,
  },

  /* Recent Services */
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: DARK.border,
  },
  recentIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: DARK.goldDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  recentInfo: {
    flex: 1,
  },
  recentTitle: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  recentDate: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(159, 165, 178, 0.1)',
  },
  statusText: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Bold',
  },
  statusCompleted: {
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
  },
  statusTextCompleted: {
    color: '#4CAF50',
  },
  statusProgress: {
    backgroundColor: DARK.goldDim,
  },
  statusTextProgress: {
    color: DARK.gold,
  },
  
  /* Empty */
  emptyState: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: DARK.card,
    borderRadius: 16,
  },
  emptyText: {
    color: DARK.gray,
    fontFamily: 'DMSans-Medium',
  },
});
