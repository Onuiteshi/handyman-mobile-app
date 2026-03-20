import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  StatusBar,
  Image,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAuthStore } from '@/stores/authStore';
import { useLogout } from '@/hooks/useAuth';
import { DARK } from '@/constants/theme';

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logoutMutation = useLogout();

  const handleEditProfile = () => {
    router.push('/(user)/edit-profile');
  };

  const handleLogout = () => {
    logoutMutation.mutate();
    // After logging out, Zustand sets auth to false, so splash redirect logic applies
    router.replace('/(auth)/welcome');
  };

  const menuItems = [
    { id: 'settings', icon: 'cog-outline', title: 'Account Settings' },
    { id: 'payment', icon: 'credit-card-outline', title: 'Payment Methods' },
    { id: 'history', icon: 'history', title: 'Service History' },
    { id: 'support', icon: 'help-circle-outline', title: 'Help & Support' },
    { id: 'about', icon: 'information-outline', title: 'About App' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      {/* ─── Header ──────────────────────────────────────────────── */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Animated.Text style={styles.headerTitle}>Profile</Animated.Text>
        <Pressable style={styles.editBtn} onPress={handleEditProfile}>
          <MaterialCommunityIcons name="pencil-outline" size={20} color={DARK.gold} />
        </Pressable>
      </Animated.View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ─── User Info Card ──────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.profileCard}>
          <View style={styles.profileTop}>
            <View style={styles.avatarContainer}>
              <Image
                source={{ uri: 'https://i.pravatar.cc/150?u=' + (user?.id || 'default') }}
                style={styles.avatar}
              />
              <View style={styles.onlineBadge} />
            </View>
            <View style={styles.profileDetails}>
              <Animated.Text style={styles.profileName}>
                {user?.name || 'User Name'}
              </Animated.Text>
              <Animated.Text style={styles.profileRole}>
                {user?.role === 'ARTISAN' ? 'Professional Artisan' : 'Customer'}
              </Animated.Text>
              <View style={styles.ratingRow}>
                <MaterialCommunityIcons name="star" size={16} color={DARK.gold} />
                <Animated.Text style={styles.ratingText}>
                  4.8 <Animated.Text style={styles.ratingCount}>(124 reviews)</Animated.Text>
                </Animated.Text>
              </View>
            </View>
          </View>

          <View style={styles.profileBottom}>
            <View style={styles.infoCol}>
              <MaterialCommunityIcons name="phone-outline" size={20} color={DARK.grayLight} />
              <Animated.Text style={styles.infoText}>{user?.phone || 'No phone set'}</Animated.Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.infoCol}>
              <MaterialCommunityIcons name="email-outline" size={20} color={DARK.grayLight} />
              <Animated.Text style={styles.infoText} numberOfLines={1}>
                {user?.email || 'No email set'}
              </Animated.Text>
            </View>
          </View>
        </Animated.View>

        {/* ─── Menu Items ──────────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.menuSection}>
          <Animated.Text style={styles.sectionTitle}>General Options</Animated.Text>
          <View style={styles.menuContainer}>
            {menuItems.map((item, index) => (
              <Pressable key={item.id} style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.menuItemLast
              ]}>
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIconWrapper}>
                    <MaterialCommunityIcons name={item.icon as any} size={22} color={DARK.white} />
                  </View>
                  <Animated.Text style={styles.menuItemText}>{item.title}</Animated.Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={24} color={DARK.gray} />
              </Pressable>
            ))}
          </View>
        </Animated.View>

        {/* ─── Logout Button ───────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.logoutContainer}>
          <Pressable style={styles.logoutBtn} onPress={handleLogout}>
            <MaterialCommunityIcons name="logout" size={22} color={DARK.red} style={styles.logoutIcon} />
            <Animated.Text style={styles.logoutText}>Logout</Animated.Text>
          </Pressable>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: DARK.white,
    fontSize: 28,
    fontFamily: 'DMSans-Bold',
  },
  editBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: DARK.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: DARK.border,
  },

  /* Profile Card */
  profileCard: {
    marginHorizontal: 20,
    backgroundColor: DARK.card,
    borderRadius: 24,
    padding: 20,
    marginBottom: 32,
    borderWidth: 1,
    borderColor: '#333333',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: DARK.gold,
    padding: 2,
    marginRight: 16,
    position: 'relative',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 34,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: DARK.card,
  },
  profileDetails: {
    flex: 1,
  },
  profileName: {
    color: DARK.white,
    fontSize: 20,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  profileRole: {
    color: DARK.gray,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
    marginBottom: 6,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    color: DARK.white,
    fontSize: 14,
    fontFamily: 'DMSans-Bold',
    marginLeft: 6,
  },
  ratingCount: {
    color: DARK.gray,
    fontFamily: 'DMSans-Regular',
  },
  profileBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.bg,
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 12,
  },
  infoCol: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    color: DARK.grayLight,
    fontSize: 13,
    fontFamily: 'DMSans-Medium',
    marginLeft: 8,
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: DARK.border,
    marginHorizontal: 12,
  },

  /* Menu */
  menuSection: {
    paddingHorizontal: 20,
    marginBottom: 32,
  },
  sectionTitle: {
    color: DARK.white,
    fontSize: 18,
    fontFamily: 'DMSans-Bold',
    marginBottom: 16,
  },
  menuContainer: {
    backgroundColor: DARK.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: DARK.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: DARK.border,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#262626',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuItemText: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Medium',
  },

  /* Logout */
  logoutContainer: {
    paddingHorizontal: 20,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
    borderRadius: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(244, 67, 54, 0.3)',
  },
  logoutIcon: {
    marginRight: 8,
  },
  logoutText: {
    color: DARK.red,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
  },
});
