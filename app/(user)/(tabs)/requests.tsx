import { DARK } from '@/constants/theme';
import { useMyJobs } from '@/hooks/useServices';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Pressable,
    ScrollView,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';

export default function RequestsScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'all' | 'conversations'>('all');
  const { data: jobs = [], isLoading } = useMyJobs();

  const handleAddRequest = () => {
    router.push('/(user)/create-service-request');
  };

  const handleViewDetails = (jobId: string) => {
    // TODO: Navigate to job details screen
    // router.push(`/(user)/job-details/${jobId}`);
    console.log('View job details:', jobId);
  };

  const getTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hs ago`;
    return `${diffDays} days ago`;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      {/* ─── Header ──────────────────────────────────────────────── */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Animated.Text style={styles.headerTitle}>Requests</Animated.Text>
        <Pressable style={styles.addBtn} onPress={handleAddRequest}>
          <MaterialCommunityIcons name="plus" size={24} color={DARK.bg} />
        </Pressable>
      </Animated.View>

      {/* ─── Tabs ────────────────────────────────────────────────── */}
      <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.tabsContainer}>
        <Pressable
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => setActiveTab('all')}
        >
          <Animated.Text
            style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}
          >
            All Requests
          </Animated.Text>
        </Pressable>
        <Pressable
          style={[styles.tab, activeTab === 'conversations' && styles.activeTab]}
          onPress={() => setActiveTab('conversations')}
        >
          <Animated.Text
            style={[
              styles.tabText,
              activeTab === 'conversations' && styles.activeTabText,
            ]}
          >
            Conversations
          </Animated.Text>
        </Pressable>
      </Animated.View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'all' ? (
          <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.requestsList}>
            {isLoading ? (
              <ActivityIndicator color={DARK.gold} style={{ marginTop: 40 }} />
            ) : jobs.length === 0 ? (
              <View style={styles.emptyState}>
                <MaterialCommunityIcons name="clipboard-text-outline" size={48} color={DARK.border} />
                <Animated.Text style={styles.emptyText}>You haven't made any requests yet</Animated.Text>
                <Pressable style={styles.emptyCreateBtn} onPress={handleAddRequest}>
                  <Animated.Text style={styles.emptyCreateBtnText}>Create a request</Animated.Text>
                </Pressable>
              </View>
            ) : (
              jobs.map((job: any, index: number) => (
                <Animated.View key={job.id} entering={FadeInRight.delay(200 + index * 100).springify()}>
                  <Pressable 
                    style={styles.requestCard}
                    onPress={() => handleViewDetails(job.id)}
                  >
                    <View style={styles.cardHeader}>
                      <View style={styles.cardHeaderLeft}>
                        <View style={styles.iconWrapper}>
                          <MaterialCommunityIcons name="tools" size={24} color={DARK.gold} />
                        </View>
                        <View>
                          <Animated.Text style={styles.serviceTitle}>
                            {job.service?.name || 'Service Request'}
                          </Animated.Text>
                          <View style={styles.locationRow}>
                            <MaterialCommunityIcons name="map-marker" size={14} color={DARK.gray} />
                            <Animated.Text style={styles.locationText} numberOfLines={1}>
                              {job.address || 'Unknown Location'}
                            </Animated.Text>
                          </View>
                        </View>
                      </View>
                      <View style={[
                        styles.statusBadge,
                        job.status === 'COMPLETED' && styles.statusCompleted,
                        job.status === 'IN_PROGRESS' && styles.statusProgress,
                        job.status === 'CANCELLED' && styles.statusCancelled,
                      ]}>
                        <Animated.Text style={[
                          styles.statusText,
                          job.status === 'COMPLETED' && styles.statusTextCompleted,
                          job.status === 'IN_PROGRESS' && styles.statusTextProgress,
                          job.status === 'CANCELLED' && styles.statusTextCancelled,
                        ]}>
                          {job.status}
                        </Animated.Text>
                      </View>
                    </View>

                    <Animated.Text style={styles.description} numberOfLines={2}>
                      {job.description}
                    </Animated.Text>

                    <View style={styles.cardFooter}>
                      <View style={styles.timeRow}>
                        <MaterialCommunityIcons name="clock-outline" size={14} color={DARK.gray} />
                        <Animated.Text style={styles.timeText}>
                          {getTimeAgo(job.createdAt)}
                        </Animated.Text>
                      </View>
                      <Pressable style={styles.viewDetailsBtn}>
                        <Animated.Text style={styles.viewDetailsText}>View Details</Animated.Text>
                        <MaterialCommunityIcons name="chevron-right" size={16} color={DARK.gold} />
                      </Pressable>
                    </View>
                  </Pressable>
                </Animated.View>
              ))
            )}
          </Animated.View>
        ) : (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="message-outline" size={48} color={DARK.border} />
            <Animated.Text style={styles.emptyText}>No conversations yet</Animated.Text>
          </View>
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
  scrollContent: {
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  
  /* Header */
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: DARK.white,
    fontSize: 28,
    fontFamily: 'DMSans-Bold',
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: DARK.gold,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: DARK.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },

  /* Tabs */
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  tab: {
    marginRight: 24,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: DARK.gold,
  },
  tabText: {
    color: DARK.gray,
    fontSize: 16,
    fontFamily: 'DMSans-Medium',
  },
  activeTabText: {
    color: DARK.gold,
    fontFamily: 'DMSans-Bold',
  },

  /* List */
  requestsList: {
    flex: 1,
  },
  requestCard: {
    backgroundColor: DARK.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: DARK.border,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: DARK.goldDim,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  serviceTitle: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
    marginLeft: 4,
    maxWidth: 160,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(159, 165, 178, 0.1)',
  },
  statusText: {
    color: DARK.gray,
    fontSize: 11,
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
  statusCancelled: {
    backgroundColor: 'rgba(244, 67, 54, 0.15)',
  },
  statusTextCancelled: {
    color: DARK.red,
  },
  description: {
    color: DARK.grayLight,
    fontSize: 14,
    fontFamily: 'DMSans-Regular',
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: DARK.border,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Medium',
    marginLeft: 6,
  },
  viewDetailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.bg,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  viewDetailsText: {
    color: DARK.gold,
    fontSize: 13,
    fontFamily: 'DMSans-Medium',
    marginRight: 4,
  },

  /* Empty State */
  emptyState: {
    paddingTop: 60,
    alignItems: 'center',
  },
  emptyText: {
    color: DARK.grayLight,
    fontSize: 16,
    fontFamily: 'DMSans-Medium',
    marginTop: 16,
    marginBottom: 24,
  },
  emptyCreateBtn: {
    backgroundColor: DARK.gold,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  emptyCreateBtnText: {
    color: DARK.bg,
    fontSize: 15,
    fontFamily: 'DMSans-Bold',
  },
});
