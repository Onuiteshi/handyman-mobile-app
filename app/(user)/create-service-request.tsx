import { DARK } from '@/constants/theme';
import { useCategories, useCreateJob } from '@/hooks/useServices';
import { useAuthStore } from '@/stores/authStore';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Toast from 'react-native-toast-message';

type Step = 'category' | 'details' | 'location' | 'datetime' | 'review';

export default function CreateServiceRequestScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  
  const { data: categories = [], isLoading: catsLoading } = useCategories();
  const createJobMutation = useCreateJob();

  // Form state
  const [currentStep, setCurrentStep] = useState<Step>('category');
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState(user?.address || '');
  const [latitude, setLatitude] = useState<number>(0);
  const [longitude, setLongitude] = useState<number>(0);
  const [media, setMedia] = useState<ImagePicker.ImagePickerAsset[]>([]);
  const [preferredDate, setPreferredDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [estimatedCost, setEstimatedCost] = useState({ min: 0, max: 0 });

  const steps: Step[] = ['category', 'details', 'location', 'datetime', 'review'];
  const currentStepIndex = steps.indexOf(currentStep);
  const progress = ((currentStepIndex + 1) / steps.length) * 100;

  const getStepTitle = () => {
    switch (currentStep) {
      case 'category': return 'Select Service';
      case 'details': return 'Describe Issue';
      case 'location': return 'Service Location';
      case 'datetime': return 'Preferred Time';
      case 'review': return 'Review Request';
      default: return '';
    }
  };

  const pickImage = async () => {
    if (media.length >= 3) {
      Toast.show({ type: 'info', text1: 'Maximum 3 photos allowed' });
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 0.8,
      selectionLimit: 3 - media.length,
    });

    if (!result.canceled) {
      setMedia([...media, ...result.assets.slice(0, 3 - media.length)]);
    }
  };

  const takePhoto = async () => {
    if (media.length >= 3) {
      Toast.show({ type: 'info', text1: 'Maximum 3 photos allowed' });
      return;
    }

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Toast.show({ type: 'error', text1: 'Camera permission required' });
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
    });

    if (!result.canceled) {
      setMedia([...media, result.assets[0]]);
    }
  };

  const removeImage = (index: number) => {
    const newMedia = [...media];
    newMedia.splice(index, 1);
    setMedia(newMedia);
  };

  const getCurrentLocation = async () => {
    setIsLoadingLocation(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Toast.show({ type: 'error', text1: 'Location permission denied' });
        setIsLoadingLocation(false);
        return;
      }

      const location = await Location.getCurrentPositionAsync({});
      setLatitude(location.coords.latitude);
      setLongitude(location.coords.longitude);

      // Reverse geocode to get address
      const addresses = await Location.reverseGeocodeAsync({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });

      if (addresses.length > 0) {
        const addr = addresses[0];
        setAddress(`${addr.street || ''}, ${addr.city || ''}, ${addr.region || ''}`);
      }

      Toast.show({ type: 'success', text1: 'Location updated' });
    } catch (error) {
      Toast.show({ type: 'error', text1: 'Could not get location' });
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const validateStep = (): boolean => {
    switch (currentStep) {
      case 'category':
        if (!selectedCategory) {
          Toast.show({ type: 'error', text1: 'Please select a service category' });
          return false;
        }
        return true;
      case 'details':
        if (!description.trim() || description.trim().length < 10) {
          Toast.show({ type: 'error', text1: 'Please provide a detailed description (min 10 characters)' });
          return false;
        }
        return true;
      case 'location':
        if (!address.trim()) {
          Toast.show({ type: 'error', text1: 'Please provide a service location' });
          return false;
        }
        if (!latitude || !longitude) {
          Toast.show({ type: 'error', text1: 'Please set location coordinates' });
          return false;
        }
        return true;
      case 'datetime':
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (!validateStep()) return;

    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex]);
      
      // Calculate estimate when moving to review
      if (steps[nextIndex] === 'review' && selectedCategory) {
        calculateEstimate();
      }
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1]);
    } else {
      router.back();
    }
  };

  const calculateEstimate = () => {
    // Mock estimation based on category
    const baseEstimates: Record<string, { min: number; max: number }> = {
      'Plumbing': { min: 5000, max: 25000 },
      'Electrical': { min: 8000, max: 30000 },
      'Carpentry': { min: 10000, max: 40000 },
      'Cleaning': { min: 3000, max: 15000 },
      'Painting': { min: 15000, max: 50000 },
    };

    const categoryName = selectedCategory?.name || '';
    let estimate = { min: 5000, max: 20000 };

    for (const [key, value] of Object.entries(baseEstimates)) {
      if (categoryName.includes(key)) {
        estimate = value;
        break;
      }
    }

    setEstimatedCost(estimate);
  };

  const handleSubmit = () => {
    createJobMutation.mutate(
      {
        serviceId: selectedCategory.id,
        description: description.trim(),
        latitude,
        longitude,
        photoUrls: media.map((m) => m.uri),
        preferredTime: preferredDate.toISOString(),
      },
      {
        onSuccess: () => {
          Toast.show({
            type: 'success',
            text1: 'Request Sent!',
            text2: 'Artisans will be notified of your request.',
          });
          router.replace('/(user)/(tabs)/requests');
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

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setPreferredDate(selectedDate);
    }
  };

  const onTimeChange = (event: any, selectedTime?: Date) => {
    setShowTimePicker(false);
    if (selectedTime) {
      const newDate = new Date(preferredDate);
      newDate.setHours(selectedTime.getHours());
      newDate.setMinutes(selectedTime.getMinutes());
      setPreferredDate(newDate);
    }
  };

  const renderCategoryStep = () => (
    <View style={styles.stepContainer}>
      <Animated.Text style={styles.stepDescription}>
        What type of service do you need? Select the category that best matches your request.
      </Animated.Text>
      {catsLoading ? (
        <ActivityIndicator color={DARK.gold} size="large" />
      ) : (
        <View style={styles.categoryGrid}>
          {categories.map((cat: any) => (
            <Pressable
              key={cat.id}
              style={[
                styles.categoryCard,
                selectedCategory?.id === cat.id && styles.categoryCardActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <View
                style={[
                  styles.categoryIconContainer,
                  selectedCategory?.id === cat.id && styles.categoryIconContainerActive,
                ]}
              >
                <MaterialCommunityIcons
                  name={cat.icon || 'hammer-wrench'}
                  size={28}
                  color={selectedCategory?.id === cat.id ? DARK.bg : DARK.gold}
                />
              </View>
              <Animated.Text
                style={[
                  styles.categoryName,
                  selectedCategory?.id === cat.id && styles.categoryNameActive,
                ]}
              >
                {cat.name}
              </Animated.Text>
              <Animated.Text style={styles.categoryDescription}>
                {cat.description || 'Professional service'}
              </Animated.Text>
              {selectedCategory?.id === cat.id && (
                <View style={styles.selectedBadge}>
                  <MaterialCommunityIcons name="check" size={16} color={DARK.bg} />
                </View>
              )}
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );

  const renderDetailsStep = () => (
    <View style={styles.stepContainer}>
      <Animated.Text style={styles.stepDescription}>
        Describe the issue or service you need in detail. The more information you provide, the better artisans can help.
      </Animated.Text>
      <View style={styles.textAreaContainer}>
        <TextInput
          style={styles.textArea}
          placeholder="Describe your issue here..."
          placeholderTextColor={DARK.gray}
          multiline
          value={description}
          onChangeText={setDescription}
          maxLength={500}
        />
        <Animated.Text style={styles.charCount}>
          {description.length}/500
        </Animated.Text>
      </View>

      <View style={styles.divider} />

      <Animated.Text style={styles.sectionTitle}>Add Photos (Optional)</Animated.Text>
      <Animated.Text style={styles.sectionSubtitle}>
        Help artisans understand the issue better with photos (max 3)
      </Animated.Text>

      <View style={styles.photoActions}>
        <Pressable style={styles.photoActionBtn} onPress={takePhoto}>
          <MaterialCommunityIcons name="camera" size={20} color={DARK.gold} />
          <Animated.Text style={styles.photoActionText}>Take Photo</Animated.Text>
        </Pressable>
        <Pressable style={styles.photoActionBtn} onPress={pickImage}>
          <MaterialCommunityIcons name="image" size={20} color={DARK.gold} />
          <Animated.Text style={styles.photoActionText}>Choose Photo</Animated.Text>
        </Pressable>
      </View>

      {media.length > 0 && (
        <View style={styles.mediaGrid}>
          {media.map((item, index) => (
            <View key={index} style={styles.mediaItem}>
              <Image source={{ uri: item.uri }} style={styles.mediaImage} />
              <Pressable style={styles.removeMediaBtn} onPress={() => removeImage(index)}>
                <MaterialCommunityIcons name="close" size={14} color={DARK.white} />
              </Pressable>
            </View>
          ))}
        </View>
      )}
    </View>
  );

  const renderLocationStep = () => (
    <View style={styles.stepContainer}>
      <Animated.Text style={styles.stepDescription}>
        Where do you need the service? You can use your current location or enter an address manually.
      </Animated.Text>

      <Pressable style={styles.locationBtn} onPress={getCurrentLocation} disabled={isLoadingLocation}>
        {isLoadingLocation ? (
          <ActivityIndicator color={DARK.gold} />
        ) : (
          <>
            <MaterialCommunityIcons name="crosshairs-gps" size={20} color={DARK.gold} />
            <Animated.Text style={styles.locationBtnText}>Use Current Location</Animated.Text>
          </>
        )}
      </Pressable>

      <View style={styles.orDivider}>
        <View style={styles.orLine} />
        <Animated.Text style={styles.orText}>OR</Animated.Text>
        <View style={styles.orLine} />
      </View>

      <Animated.Text style={styles.inputLabel}>Service Address</Animated.Text>
      <View style={styles.inputWrapper}>
        <MaterialCommunityIcons name="map-marker" size={20} color={DARK.gold} style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Enter service address..."
          placeholderTextColor={DARK.gray}
          value={address}
          onChangeText={setAddress}
          multiline
        />
      </View>

      {latitude !== 0 && longitude !== 0 && (
        <View style={styles.locationPreview}>
          <MaterialCommunityIcons name="check-circle" size={20} color={DARK.success} />
          <Animated.Text style={styles.locationPreviewText}>
            Location coordinates set: {latitude.toFixed(4)}, {longitude.toFixed(4)}
          </Animated.Text>
        </View>
      )}
    </View>
  );

  const renderDateTimeStep = () => (
    <View style={styles.stepContainer}>
      <Animated.Text style={styles.stepDescription}>
        When would you like the service? Select your preferred date and time.
      </Animated.Text>

      <Pressable style={styles.dateTimeCard} onPress={() => setShowDatePicker(true)}>
        <View style={styles.dateTimeIconContainer}>
          <MaterialCommunityIcons name="calendar" size={24} color={DARK.gold} />
        </View>
        <View style={styles.dateTimeContent}>
          <Animated.Text style={styles.dateTimeLabel}>Preferred Date</Animated.Text>
          <Animated.Text style={styles.dateTimeValue}>
            {preferredDate.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Animated.Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={DARK.gray} />
      </Pressable>

      <Pressable style={styles.dateTimeCard} onPress={() => setShowTimePicker(true)}>
        <View style={styles.dateTimeIconContainer}>
          <MaterialCommunityIcons name="clock-outline" size={24} color={DARK.gold} />
        </View>
        <View style={styles.dateTimeContent}>
          <Animated.Text style={styles.dateTimeLabel}>Preferred Time</Animated.Text>
          <Animated.Text style={styles.dateTimeValue}>
            {preferredDate.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Animated.Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={24} color={DARK.gray} />
      </Pressable>

      <View style={styles.infoBox}>
        <MaterialCommunityIcons name="information" size={20} color={DARK.gold} />
        <Animated.Text style={styles.infoText}>
          This is your preferred time. Artisans will confirm availability and may suggest alternative times if needed.
        </Animated.Text>
      </View>
    </View>
  );

  const renderReviewStep = () => (
    <View style={styles.stepContainer}>
      <Animated.Text style={styles.stepDescription}>
        Review your service request before submitting. Make sure all details are correct.
      </Animated.Text>

      <View style={styles.estimateCard}>
        <View style={styles.estimateHeader}>
          <MaterialCommunityIcons name="cash" size={20} color={DARK.gold} />
          <Animated.Text style={styles.estimateTitle}>Estimated Cost</Animated.Text>
        </View>
        <Animated.Text style={styles.estimateAmount}>
          ₦{estimatedCost.min.toLocaleString()} - ₦{estimatedCost.max.toLocaleString()}
        </Animated.Text>
        <Animated.Text style={styles.estimateNote}>
          This is an estimate based on the service category. Final cost will be determined by the artisan after assessment.
        </Animated.Text>
      </View>

      <View style={styles.reviewSection}>
        <Animated.Text style={styles.reviewSectionTitle}>Service Details</Animated.Text>
        <View style={styles.reviewItem}>
          <Animated.Text style={styles.reviewLabel}>Category:</Animated.Text>
          <Animated.Text style={styles.reviewValue}>{selectedCategory?.name}</Animated.Text>
        </View>
        <View style={styles.reviewItem}>
          <Animated.Text style={styles.reviewLabel}>Description:</Animated.Text>
          <Animated.Text style={styles.reviewValue}>{description}</Animated.Text>
        </View>
        {media.length > 0 && (
          <View style={styles.reviewItem}>
            <Animated.Text style={styles.reviewLabel}>Photos:</Animated.Text>
            <View style={styles.reviewMediaGrid}>
              {media.map((item, index) => (
                <Image key={index} source={{ uri: item.uri }} style={styles.reviewMediaImage} />
              ))}
            </View>
          </View>
        )}
      </View>

      <View style={styles.reviewSection}>
        <Animated.Text style={styles.reviewSectionTitle}>Location & Time</Animated.Text>
        <View style={styles.reviewItem}>
          <Animated.Text style={styles.reviewLabel}>Address:</Animated.Text>
          <Animated.Text style={styles.reviewValue}>{address}</Animated.Text>
        </View>
        <View style={styles.reviewItem}>
          <Animated.Text style={styles.reviewLabel}>Date:</Animated.Text>
          <Animated.Text style={styles.reviewValue}>
            {preferredDate.toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </Animated.Text>
        </View>
        <View style={styles.reviewItem}>
          <Animated.Text style={styles.reviewLabel}>Time:</Animated.Text>
          <Animated.Text style={styles.reviewValue}>
            {preferredDate.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Animated.Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={DARK.bg} />

      {/* Header */}
      <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.header}>
        <Pressable onPress={handleBack} style={styles.backBtn}>
          <MaterialCommunityIcons name="arrow-left" size={24} color={DARK.white} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Animated.Text style={styles.headerTitle}>{getStepTitle()}</Animated.Text>
          <Animated.Text style={styles.headerSubtitle}>
            Step {currentStepIndex + 1} of {steps.length}
          </Animated.Text>
        </View>
        <View style={{ width: 44 }} />
      </Animated.View>

      {/* Progress Bar */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <Animated.View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {currentStep === 'category' && renderCategoryStep()}
        {currentStep === 'details' && renderDetailsStep()}
        {currentStep === 'location' && renderLocationStep()}
        {currentStep === 'datetime' && renderDateTimeStep()}
        {currentStep === 'review' && renderReviewStep()}
      </ScrollView>

      {/* Footer Buttons */}
      <View style={styles.footer}>
        {currentStep !== 'review' ? (
          <Pressable style={styles.nextBtn} onPress={handleNext}>
            <Animated.Text style={styles.nextBtnText}>Continue</Animated.Text>
            <MaterialCommunityIcons name="arrow-right" size={20} color={DARK.bg} />
          </Pressable>
        ) : (
          <Pressable 
            style={styles.submitBtn} 
            onPress={handleSubmit} 
            disabled={createJobMutation.isPending}
          >
            {createJobMutation.isPending ? (
              <ActivityIndicator color={DARK.bg} />
            ) : (
              <>
                <MaterialCommunityIcons name="check-circle" size={20} color={DARK.bg} style={{ marginRight: 8 }} />
                <Animated.Text style={styles.submitBtnText}>Submit Request</Animated.Text>
              </>
            )}
          </Pressable>
        )}
      </View>

      {/* Date/Time Pickers */}
      {showDatePicker && (
        <DateTimePicker
          value={preferredDate}
          mode="date"
          display="default"
          onChange={onDateChange}
          minimumDate={new Date()}
        />
      )}
      {showTimePicker && (
        <DateTimePicker
          value={preferredDate}
          mode="time"
          display="default"
          onChange={onTimeChange}
        />
      )}
    </View>
  );



}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: DARK.bg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 16,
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
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    color: DARK.white,
    fontSize: 18,
    fontFamily: 'DMSans-Bold',
  },
  headerSubtitle: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    marginTop: 2,
  },
  progressContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  progressBar: {
    height: 4,
    backgroundColor: DARK.card,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: DARK.gold,
    borderRadius: 2,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  stepContainer: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  stepDescription: {
    color: DARK.gray,
    fontSize: 15,
    fontFamily: 'DMSans-Regular',
    marginBottom: 24,
    lineHeight: 22,
  },

  // Category Step Styles
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  categoryCard: {
    width: '47%',
    backgroundColor: DARK.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: DARK.border,
    position: 'relative',
  },
  categoryCardActive: {
    borderColor: DARK.gold,
    backgroundColor: 'rgba(255, 201, 60, 0.1)',
  },
  categoryIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 201, 60, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  categoryIconContainerActive: {
    backgroundColor: DARK.gold,
  },
  categoryName: {
    color: DARK.white,
    fontSize: 15,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  categoryNameActive: {
    color: DARK.gold,
  },
  categoryDescription: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    lineHeight: 16,
  },
  selectedBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: DARK.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Details Step Styles
  textAreaContainer: {
    backgroundColor: DARK.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: DARK.border,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    minHeight: 160,
  },
  textArea: {
    flex: 1,
    color: DARK.white,
    fontSize: 15,
    fontFamily: 'DMSans-Regular',
    lineHeight: 22,
  },
  charCount: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    textAlign: 'right',
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: DARK.border,
    marginVertical: 32,
  },
  sectionTitle: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
    marginBottom: 4,
  },
  sectionSubtitle: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
    marginBottom: 16,
  },
  photoActions: {
    flexDirection: 'row',
    gap: 12,
  },
  photoActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: DARK.card,
    borderWidth: 1,
    borderColor: DARK.border,
    borderRadius: 12,
    paddingVertical: 16,
    gap: 8,
  },
  photoActionText: {
    color: DARK.white,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
  },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 16,
    gap: 12,
  },
  mediaItem: {
    width: 100,
    height: 100,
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
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: DARK.red,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: DARK.bg,
  },

  // Location Step Styles
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: DARK.card,
    borderWidth: 2,
    borderColor: DARK.gold,
    borderRadius: 16,
    paddingVertical: 18,
    gap: 12,
  },
  locationBtnText: {
    color: DARK.gold,
    fontSize: 15,
    fontFamily: 'DMSans-Bold',
  },
  orDivider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: DARK.border,
  },
  orText: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Medium',
    marginHorizontal: 16,
  },
  inputLabel: {
    color: DARK.white,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
    marginBottom: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: DARK.card,
    borderWidth: 1,
    borderColor: DARK.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    minHeight: 56,
  },
  inputIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  input: {
    flex: 1,
    color: DARK.white,
    fontSize: 15,
    fontFamily: 'DMSans-Regular',
    lineHeight: 22,
  },
  locationPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  locationPreviewText: {
    flex: 1,
    color: DARK.success,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
    marginLeft: 12,
  },

  // DateTime Step Styles
  dateTimeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: DARK.card,
    borderWidth: 1,
    borderColor: DARK.border,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  dateTimeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 201, 60, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  dateTimeContent: {
    flex: 1,
  },
  dateTimeLabel: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    marginBottom: 4,
  },
  dateTimeValue: {
    color: DARK.white,
    fontSize: 15,
    fontFamily: 'DMSans-Bold',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 201, 60, 0.1)',
    borderRadius: 12,
    padding: 16,
    marginTop: 24,
  },
  infoText: {
    flex: 1,
    color: DARK.gold,
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
    marginLeft: 12,
    lineHeight: 20,
  },

  // Review Step Styles
  estimateCard: {
    backgroundColor: 'rgba(255, 201, 60, 0.1)',
    borderWidth: 2,
    borderColor: DARK.gold,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  estimateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  estimateTitle: {
    color: DARK.gold,
    fontSize: 14,
    fontFamily: 'DMSans-Bold',
    marginLeft: 8,
  },
  estimateAmount: {
    color: DARK.white,
    fontSize: 28,
    fontFamily: 'DMSans-Bold',
    marginBottom: 8,
  },
  estimateNote: {
    color: DARK.gray,
    fontSize: 12,
    fontFamily: 'DMSans-Regular',
    lineHeight: 18,
  },
  reviewSection: {
    backgroundColor: DARK.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  reviewSectionTitle: {
    color: DARK.white,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
    marginBottom: 16,
  },
  reviewItem: {
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  reviewLabel: {
    color: DARK.gray,
    fontSize: 13,
    fontFamily: 'DMSans-Regular',
    marginBottom: 6,
    minWidth: 80,
  },
  reviewValue: {
    color: DARK.white,
    fontSize: 14,
    fontFamily: 'DMSans-Medium',
    lineHeight: 20,
    flex: 1,
  },
  reviewMediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  reviewMediaImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },

  // Footer Styles
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: DARK.bg,
    borderTopWidth: 1,
    borderTopColor: DARK.border,
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 32 : 16,
  },
  nextBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: DARK.gold,
    borderRadius: 16,
    paddingVertical: 18,
    gap: 8,
    shadowColor: DARK.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  nextBtnText: {
    color: DARK.bg,
    fontSize: 16,
    fontFamily: 'DMSans-Bold',
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: DARK.gold,
    borderRadius: 16,
    paddingVertical: 18,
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
