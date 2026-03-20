import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  Image,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';
import { useAuthStore } from '@/stores/authStore';
import { useCompleteProfile } from '@/hooks/useAuth';
import { DARK } from '@/constants/theme';

export default function EditProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const updateMutation = useCompleteProfile();

  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: user?.address || '',
  });

  const handleSave = () => {
    if (!form.name.trim() || !form.email.trim() || !form.address.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Name, email, and address are required.',
      });
      return;
    }

    updateMutation.mutate(
      {
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        // phone update usually requires OTP in real life, but omitting here if API doesn't support it directly
      },
      {
        onSuccess: () => {
          Toast.show({
            type: 'success',
            text1: 'Profile Updated',
            text2: 'Your details have been saved successfully.',
          });
          router.back();
        },
        onError: (err: any) => {
          Toast.show({
            type: 'error',
            text1: 'Update Failed',
            text2: err.message || 'Could not save profile.',
          });
        },
      }
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      {/* ─── Header ────────────────────────────────────────────── */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.closeBtn}>
          <MaterialCommunityIcons name="close" size={24} color={DARK.white} />
        </Pressable>
        <Animated.Text style={styles.headerTitle}>Edit Profile</Animated.Text>
        <View style={{ width: 44 }} />
      </Animated.View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ─── Avatar Section ────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.avatarSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?u=' + (user?.id || 'default') }}
              style={styles.avatar}
            />
            <Pressable style={styles.cameraBadge}>
              <MaterialCommunityIcons name="camera-plus" size={18} color={DARK.bg} />
            </Pressable>
          </View>
        </Animated.View>

        {/* ─── Form Section ──────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.formSection}>
          <View style={styles.inputGroup}>
            <Animated.Text style={styles.label}>Full Name</Animated.Text>
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="account-outline" size={20} color={DARK.gray} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={form.name}
                onChangeText={(t) => setForm({ ...form, name: t })}
                placeholder="Enter your name"
                placeholderTextColor={DARK.grayLight}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Animated.Text style={styles.label}>Phone Number</Animated.Text>
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="phone-outline" size={20} color={DARK.gray} style={styles.inputIcon} />
              <TextInput
                style={[styles.input, { color: DARK.gray }]}
                value={form.phone}
                editable={false}
                placeholder="Enter your phone"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Animated.Text style={styles.label}>Email Address</Animated.Text>
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="email-outline" size={20} color={DARK.gray} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={form.email}
                onChangeText={(t) => setForm({ ...form, email: t })}
                placeholder="Enter your email"
                placeholderTextColor={DARK.grayLight}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Animated.Text style={styles.label}>Location</Animated.Text>
            <View style={styles.inputWrapper}>
              <MaterialCommunityIcons name="map-marker-outline" size={20} color={DARK.gray} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                value={form.address}
                onChangeText={(t) => setForm({ ...form, address: t })}
                placeholder="Enter your address"
                placeholderTextColor={DARK.grayLight}
              />
            </View>
          </View>
        </Animated.View>

        {/* ─── Footer Action ──────────────────────────────────────── */}
        <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.footer}>
          <Pressable style={styles.saveBtn} onPress={handleSave} disabled={updateMutation.isPending}>
            {updateMutation.isPending ? (
              <ActivityIndicator color={DARK.bg} />
            ) : (
              <Animated.Text style={styles.saveBtnText}>Save Changes</Animated.Text>
            )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: DARK.bg,
    borderBottomWidth: 1,
    borderBottomColor: DARK.border,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: DARK.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: DARK.border,
  },
  headerTitle: {
    color: DARK.white,
    fontSize: 20,
    fontFamily: 'DMSans-Bold',
  },

  /* Avatar */
  avatarSection: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40,
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    position: 'relative',
    borderWidth: 3,
    borderColor: DARK.gold,
    padding: 3,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 45,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: DARK.gold,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: DARK.bg,
  },

  /* Form */
  formSection: {
    paddingHorizontal: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    color: DARK.white,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
    marginBottom: 8,
    marginLeft: 4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.card,
    borderWidth: 1,
    borderColor: DARK.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Regular',
  },

  /* Footer */
  footer: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  saveBtn: {
    width: '100%',
    height: 56,
    backgroundColor: DARK.gold,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  saveBtnText: {
    color: DARK.bg,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
  },
});
