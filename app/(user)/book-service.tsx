import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Pressable,
  StatusBar,
  TextInput,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';
import * as ImagePicker from 'expo-image-picker';
import { useCategories, useCreateJob } from '@/hooks/useServices';
import { useAuthStore } from '@/stores/authStore';
import { DARK } from '@/constants/theme';

export default function BookServiceScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  
  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const createJobMutation = useCreateJob();

  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState(user?.address || '');
  const [media, setMedia] = useState<ImagePicker.ImagePickerAsset[]>([]);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
    });

    if (!result.canceled) {
      setMedia([...media, ...result.assets]);
    }
  };

  const removeImage = (index: number) => {
    const newMedia = [...media];
    newMedia.splice(index, 1);
    setMedia(newMedia);
  };

  const handleSubmit = () => {
    if (!selectedCategory) {
      Toast.show({ type: 'error', text1: 'Missing info', text2: 'Please select a service category' });
      return;
    }
    if (!description.trim()) {
      Toast.show({ type: 'error', text1: 'Missing info', text2: 'Please describe your problem' });
      return;
    }
    if (!address.trim()) {
      Toast.show({ type: 'error', text1: 'Missing info', text2: 'Please provide a location' });
      return;
    }

    // Usually we would upload images here and get URLs back,
    // For this flow we just pass dummy empty strings or handle it in backend
    createJobMutation.mutate(
      {
        serviceId: selectedCategory,
        description: description.trim(),
        latitude: 6.5244, // Static for now, usually from Maps
        longitude: 3.3792,
        photoUrls: media.map((m) => m.uri), // Mocking it
      },
      {
        onSuccess: () => {
          Toast.show({
            type: 'success',
            text1: 'Request Sent',
            text2: 'Artisans will be notified of your request.',
          });
          router.back();
        },
        onError: (err: any) => {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: err.message || 'Could not send request.',
          });
        },
      }
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={DARK.white} />
        </Pressable>
        <Animated.Text style={styles.headerTitle}>Request Service</Animated.Text>
        <View style={{ width: 44 }} />
      </Animated.View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Category List */}
        <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.section}>
          <Animated.Text style={styles.sectionTitle}>What do you need help with?</Animated.Text>
          
          {catsLoading ? (
            <ActivityIndicator color={DARK.gold} style={{ marginVertical: 20 }} />
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesScroll}>
              {categories.map((category: any, index: number) => {
                const isSelected = selectedCategory === category.id;
                let iconName = 'wrench-outline';
                if (category.name.includes('Plumb')) iconName = 'water-pump';
                else if (category.name.includes('Clean')) iconName = 'broom';
                else if (category.name.includes('Elect')) iconName = 'lightning-bolt-outline';
                else if (category.name.includes('Paint')) iconName = 'format-paint';
                else if (category.name.includes('Carpent')) iconName = 'hammer';

                return (
                  <Pressable
                    key={category.id}
                    style={[styles.categoryPill, isSelected && styles.categoryPillActive]}
                    onPress={() => setSelectedCategory(category.id)}
                  >
                    <MaterialCommunityIcons 
                      name={iconName as any} 
                      size={20} 
                      color={isSelected ? DARK.bg : DARK.white} 
                      style={{ marginRight: 8 }}
                    />
                    <Animated.Text style={[styles.categoryText, isSelected && styles.categoryTextActive]}>
                      {category.name}
                    </Animated.Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          )}
        </Animated.View>

        {/* Description Area */}
        <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.section}>
          <Animated.Text style={styles.sectionTitle}>Describe the issue</Animated.Text>
          <View style={styles.textAreaContainer}>
            <TextInput
              style={styles.textArea}
              value={description}
              onChangeText={setDescription}
              placeholder="E.g. My kitchen sink is leaking heavily..."
              placeholderTextColor={DARK.grayLight}
              multiline
              textAlignVertical="top"
            />
          </View>
        </Animated.View>

        {/* Location */}
        <Animated.View entering={FadeInDown.delay(400).springify()} style={styles.section}>
          <Animated.Text style={styles.sectionTitle}>Service Location</Animated.Text>
          <View style={styles.inputWrapper}>
            <MaterialCommunityIcons name="map-marker-outline" size={20} color={DARK.gray} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              value={address}
              onChangeText={setAddress}
              placeholder="Enter your address"
              placeholderTextColor={DARK.grayLight}
            />
          </View>
        </Animated.View>

        {/* Media Upload */}
        <Animated.View entering={FadeInDown.delay(500).springify()} style={styles.section}>
          <Animated.Text style={styles.sectionTitle}>Add Photos (Optional)</Animated.Text>
          
          <Pressable style={styles.uploadBtn} onPress={pickImage}>
            <MaterialCommunityIcons name="cloud-upload-outline" size={32} color={DARK.gold} />
            <Animated.Text style={styles.uploadText}>Tap to upload photos</Animated.Text>
            <Animated.Text style={styles.uploadSubtext}>Max 4 photos (JPG, PNG)</Animated.Text>
          </Pressable>

          {media.length > 0 && (
            <View style={styles.mediaGrid}>
              {media.map((asset, index) => (
                <Animated.View key={index} entering={FadeInRight.delay(index * 100).springify()} style={styles.mediaItem}>
                  <Image source={{ uri: asset.uri }} style={styles.mediaImage} />
                  <Pressable style={styles.removeMediaBtn} onPress={() => removeImage(index)}>
                    <MaterialCommunityIcons name="close" size={12} color={DARK.white} />
                  </Pressable>
                </Animated.View>
              ))}
            </View>
          )}
        </Animated.View>

        {/* Submit */}
        <Animated.View entering={FadeInDown.delay(600).springify()} style={styles.footer}>
          <Pressable style={styles.submitBtn} onPress={handleSubmit} disabled={createJobMutation.isPending}>
            {createJobMutation.isPending ? (
              <ActivityIndicator color={DARK.bg} />
            ) : (
              <Animated.Text style={styles.submitBtnText}>Submit Request</Animated.Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: DARK.border,
  },
  backBtn: {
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
  section: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
    marginBottom: 16,
  },

  /* Categories */
  categoriesScroll: {
    overflow: 'visible',
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.card,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: DARK.border,
  },
  categoryPillActive: {
    backgroundColor: DARK.gold,
    borderColor: DARK.gold,
  },
  categoryText: {
    color: DARK.white,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
  },
  categoryTextActive: {
    color: DARK.bg,
    fontFamily: 'DMSans-Bold',
  },

  /* Text Area */
  textAreaContainer: {
    backgroundColor: DARK.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: DARK.border,
    paddingHorizontal: 16,
    paddingVertical: 16,
    height: 140,
  },
  textArea: {
    flex: 1,
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Regular',
  },

  /* Standard Input */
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

  /* Upload */
  uploadBtn: {
    borderWidth: 2,
    borderColor: DARK.border,
    borderStyle: 'dashed',
    borderRadius: 16,
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(26, 26, 26, 0.5)',
  },
  uploadText: {
    color: DARK.white,
    fontSize: 15,
    fontFamily: 'DMSans-Medium',
    marginTop: 12,
    marginBottom: 4,
  },
  uploadSubtext: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
  },

  /* Media Grid */
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    gap: 12,
  },
  mediaItem: {
    width: 72,
    height: 72,
    borderRadius: 12,
    position: 'relative',
  },
  mediaImage: {
    width: '100%',
    height: '100%',
    borderRadius: 12,
  },
  removeMediaBtn: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: DARK.red,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: DARK.bg,
  },

  /* Footer */
  footer: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  submitBtn: {
    width: '100%',
    height: 56,
    backgroundColor: DARK.gold,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: DARK.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnText: {
    color: DARK.bg,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
  },
});
