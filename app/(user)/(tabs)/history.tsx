import { DARK } from '@/constants/theme';
import { useMyJobs } from '@/hooks/useServices';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function HistoryScreen() {
  const { data: jobs = [], isLoading } = useMyJobs();

  const historyJobs = jobs.filter((job: any) => 
    job.status === 'COMPLETED' || job.status === 'CANCELLED'
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return { bg: 'rgba(76, 175, 80, 0.15)', text: '#4CAF50' };
      case 'CANCELLED':
        return { bg: 'rgba(244, 67, 54, 0.15)', text: '#F44336' };
      default:
        return { bg: DARK.goldDim, text: DARK.gold };
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Animated.Text style={styles.headerTitle}>History</Animated.Text>
        <Animated.Text style={styles.headerSubtitle}>
          Your completed and cancelled services
        </Animated.Text>
      </Animated.View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator color={DARK.gold} size="large" />
          </View>
        ) : historyJobs.length === 0 ? (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="history" size={64} color={DARK.gray} />
            <Animated.Text style={styles.emptyTitle}>No History Yet</Animated.Text>
            <Animated.Text style={styles.emptyText}>
              Your completed and cancelled services will appear here
            </Animated.Text>
          </View>
        ) : (
          historyJobs.map((job: any, index: number) => {
            const statusColors = getStatusColor(job.status);
            return (
              <Animated.View
                key={job.id}
                entering={FadeInDown.delay(200 + index * 100).springify()}
              >
                <Pressable style={styles.jobCard}>
                  <View style={styles.jobHeader}>
                    <View style={styles.jobIconWrapper}>
                      <MaterialCommunityIcons 
                        name={job.status === 'COMPLETED' ? 'check-circle' : 'close-circle'} 
                        size={24} 
                        color={statusColors.text} 
                      />
                    </View>
                    <View style={styles.jobInfo}>
                      <Animated.Text style={styles.jobTitle}>
                        {job.service?.name || 'Service'}
                      </Animated.Text>
                      <Animated.Text style={styles.jobDate}>
                        {new Date(job.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </Animated.Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusColors.bg }]}>
                      <Animated.Text style={[styles.statusText, { color: statusColors.text }]}>
                        {job.status}
                      </Animated.Text>
                    </View>
                  </View>

                  {job.description && (
                    <Animated.Text style={styles.jobDescription} numberOfLines={2}>
                      {job.description}
                    </Animated.Text>
                  )}

                  {job.artisan && (
                    <View style={styles.artisanInfo}>
                      <MaterialCommunityIcons name="account" size={16} color={DARK.gray} />
                      <Animated.Text style={styles.artisanName}>
                        {job.artisan.user?.name || 'Artisan'}
                      </Animated.Text>
                    </View>
                  )}
                </Pressable>
              </Animated.View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK.bg,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerTitle: {
    color: DARK.white,
    fontSize: 28,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: DARK.gray,
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  loadingContainer: {
    paddingTop: 100,
    alignItems: 'center',
  },
  emptyState: {
    paddingTop: 100,
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    color: DARK.white,
    fontSize: 20,
    fontFamily: 'DMSans-Bold',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyText: {
    color: DARK.gray,
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
    textAlign: 'center',
    lineHeight: 20,
  },
  jobCard: {
    backgroundColor: DARK.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: DARK.border,
  },
  jobHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  jobIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: DARK.goldDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  jobInfo: {
    flex: 1,
  },
  jobTitle: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  jobDate: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 11,
    fontFamily: 'DMSans-Bold',
  },
  jobDescription: {
    color: DARK.grayLight,
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
    lineHeight: 20,
    marginBottom: 12,
  },
  artisanInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: DARK.border,
  },
  artisanName: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Medium',
    marginLeft: 6,
  },
});
