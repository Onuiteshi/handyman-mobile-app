import { FadeIn, SlideIn } from '@/components/animations';
import { ProgressIndicator } from '@/components/artisan/ProgressIndicator';
import { borderRadius, colors, spacing, typography } from '@/constants';
import {
    registerArtisan,
    uploadArtisanDocument,
    uploadArtisanPhoto
} from '@/services/artisan.api';
import {
    loadDocumentReferences,
    loadProfilePhoto,
    loadSelectedSkills,
    saveDocumentReferences,
    saveProfilePhoto
} from '@/utils/artisanRegistrationStorage';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

interface UploadedDocument {
  uri: string;
  name: string;
  size: number;
  type: string;
}

export default function DocumentUploadScreen() {
  const router = useRouter();
  const [profilePhoto, setProfilePhoto] = useState<{ uri: string; name: string; type: string } | null>(null);
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingDocument, setUploadingDocument] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Restore previously uploaded documents and profile photo on mount
  useEffect(() => {
    const restoreData = async () => {
      try {
        const savedPhotoUri = await loadProfilePhoto();
        if (savedPhotoUri) {
          setProfilePhoto({
            uri: savedPhotoUri,
            name: 'profile-photo.jpg',
            type: 'image/jpeg',
          });
        }

        const savedDocuments = await loadDocumentReferences();
        if (savedDocuments.length > 0) {
          setDocuments(savedDocuments);
        }
      } catch (err) {
        console.error('Error restoring data:', err);
      }
    };
    restoreData();
  }, []);

  const handleProfilePhotoUpload = async () => {
    try {
      setError(null);
      
      // Request permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant camera roll permissions to upload photos.');
        return;
      }

      // Launch image picker
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        
        // Validate file type
        const uri = asset.uri;
        const fileExtension = uri.split('.').pop()?.toLowerCase();
        const validImageTypes = ['jpg', 'jpeg', 'png', 'gif'];
        
        if (!fileExtension || !validImageTypes.includes(fileExtension)) {
          setError('Please select an image file (JPG, PNG, or GIF)');
          return;
        }

        const photo = {
          uri: asset.uri,
          name: asset.fileName || 'profile-photo.jpg',
          type: asset.type || 'image/jpeg',
        };
        setProfilePhoto(photo);
        
        // Save profile photo to storage
        try {
          await saveProfilePhoto(photo.uri);
        } catch (err) {
          console.error('Error saving profile photo:', err);
        }
      }
    } catch (err) {
      console.error('Error picking image:', err);
      setError('Failed to select photo. Please try again.');
    }
  };

  const handleDocumentUpload = async () => {
    try {
      setError(null);
      
      // Request permissions
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please grant permissions to upload documents.');
        return;
      }

      // Launch image picker for documents (PDFs can be selected as images in some cases)
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsMultipleSelection: false,
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        
        // Validate file type
        const uri = asset.uri;
        const fileExtension = uri.split('.').pop()?.toLowerCase();
        const validTypes = ['jpg', 'jpeg', 'png', 'gif', 'pdf'];
        
        if (!fileExtension || !validTypes.includes(fileExtension)) {
          setError('Please select an image or PDF file');
          return;
        }

        // Get file size (estimate if not available)
        const fileSize = asset.fileSize || 0;
        
        // Validate file size (10MB limit)
        if (fileSize > 10 * 1024 * 1024) {
          setError('File size exceeds 10MB limit');
          return;
        }

        const newDocument: UploadedDocument = {
          uri: asset.uri,
          name: asset.fileName || `document-${Date.now()}.jpg`,
          size: fileSize,
          type: fileExtension === 'pdf' ? 'pdf' : 'image',
        };

        const updatedDocuments = [...documents, newDocument];
        setDocuments(updatedDocuments);
        
        // Save documents to storage
        try {
          await saveDocumentReferences(updatedDocuments);
        } catch (err) {
          console.error('Error saving documents:', err);
        }
      }
    } catch (err) {
      console.error('Error picking document:', err);
      setError('Failed to select document. Please try again.');
    }
  };

  const handleDeleteDocument = async (index: number) => {
    const updatedDocuments = documents.filter((_, i) => i !== index);
    setDocuments(updatedDocuments);
    
    // Update storage after deletion
    try {
      await saveDocumentReferences(updatedDocuments);
    } catch (err) {
      console.error('Error updating documents:', err);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSubmit = async () => {
    setError(null);

    // Validate profile photo
    if (!profilePhoto) {
      setError('Please upload a profile photo');
      return;
    }

    setUploading(true);

    try {
      // Load selected skills from storage
      const selectedSkills = await loadSelectedSkills();
      
      if (selectedSkills.length === 0) {
        setError('No skills found. Please go back and select skills.');
        setUploading(false);
        return;
      }

      // Upload profile photo
      setUploadingPhoto(true);
      const photoFormData = new FormData();
      photoFormData.append('photo', {
        uri: profilePhoto.uri,
        name: profilePhoto.name,
        type: profilePhoto.type,
      } as any);

      let profilePhotoUrl: string;
      try {
        const photoResponse = await uploadArtisanPhoto(photoFormData);
        profilePhotoUrl = photoResponse.data.fileUrl;
        setUploadingPhoto(false);
      } catch (err: any) {
        setUploadingPhoto(false);
        console.error('Error uploading profile photo:', err);
        
        // Handle network errors
        if (!err.response) {
          setError('Network error. Please check your connection and try again');
          setUploading(false);
          return;
        }
        
        // Handle backend errors
        const errorMessage = err.response?.data?.message || 'Failed to upload profile photo. Please try again';
        setError(errorMessage);
        setUploading(false);
        return;
      }

      // Upload documents
      const documentUrls: string[] = [];
      setUploadingDocument(true);
      
      for (const doc of documents) {
        try {
          const docFormData = new FormData();
          docFormData.append('document', {
            uri: doc.uri,
            name: doc.name,
            type: doc.type === 'pdf' ? 'application/pdf' : 'image/jpeg',
          } as any);

          const docResponse = await uploadArtisanDocument(docFormData);
          documentUrls.push(docResponse.data.fileUrl);
        } catch (err: any) {
          setUploadingDocument(false);
          console.error('Error uploading document:', err);
          
          // Handle network errors
          if (!err.response) {
            setError('Network error. Please check your connection and try again');
            setUploading(false);
            return;
          }
          
          // Handle backend errors
          const errorMessage = err.response?.data?.message || `Failed to upload ${doc.name}. Please try again`;
          setError(errorMessage);
          setUploading(false);
          return;
        }
      }
      
      setUploadingDocument(false);

      // Register artisan
      try {
        await registerArtisan({
          skills: selectedSkills,
          profilePhotoUrl,
          documentUrls,
        });

        // Navigate to success screen
        setUploading(false);
        router.push('/(auth)/artisan/success');
      } catch (err: any) {
        console.error('Error registering artisan:', err);
        
        // Handle network errors
        if (!err.response) {
          setError('Network error. Please check your connection and try again');
          setUploading(false);
          return;
        }
        
        // Handle backend errors
        const errorMessage = err.response?.data?.message || 'Failed to submit registration. Please try again';
        setError(errorMessage);
        setUploading(false);
      }
    } catch (err: any) {
      console.error('Error submitting registration:', err);
      setError('An unexpected error occurred. Please try again');
      setUploading(false);
      setUploadingPhoto(false);
      setUploadingDocument(false);
    }
  };

  return (
    <View style={styles.container}>
      <FadeIn delay={200}>
        <ProgressIndicator currentStep={2} totalSteps={3} />
      </FadeIn>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SlideIn direction="up" delay={300}>
          <Text style={styles.heading}>Upload Documents</Text>
        </SlideIn>

        <SlideIn direction="up" delay={400}>
          <Text style={styles.description}>
            Provide necessary documents to complete artisan registration
          </Text>
        </SlideIn>

        {/* Profile Photo Upload */}
        <SlideIn direction="up" delay={500}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Profile Photo</Text>
            <Pressable
              style={styles.photoUploadContainer}
              onPress={handleProfilePhotoUpload}
              disabled={uploading}
              testID="profile-photo-upload"
            >
              {profilePhoto ? (
                <Image source={{ uri: profilePhoto.uri }} style={styles.profileImage} />
              ) : (
                <View style={styles.photoPlaceholder}>
                  <Ionicons name="camera" size={40} color={colors.primary} />
                  <Text style={styles.photoPlaceholderText}>Upload Photo</Text>
                </View>
              )}
            </Pressable>
            {uploadingPhoto && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={styles.loadingText}>Uploading photo...</Text>
              </View>
            )}
          </View>
        </SlideIn>

        {/* Document Upload */}
        <SlideIn direction="up" delay={600}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Verification Documents</Text>
            <Pressable
              style={styles.dropZone}
              onPress={handleDocumentUpload}
              disabled={uploading}
              testID="document-upload"
            >
              <Ionicons name="cloud-upload-outline" size={48} color={colors.primary} />
              <Text style={styles.dropZoneText}>Browse here to drop files</Text>
              <Text style={styles.dropZoneSubtext}>Images or PDFs (Max 10MB)</Text>
            </Pressable>
            {uploadingDocument && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={styles.loadingText}>Uploading documents...</Text>
              </View>
            )}
          </View>
        </SlideIn>

        {/* Uploaded Documents List */}
        {documents.length > 0 && (
          <SlideIn direction="up" delay={700}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Uploaded Documents</Text>
              {documents.map((doc, index) => (
                <FadeIn key={`${doc.uri}-${index}`} delay={800 + index * 100}>
                  <View style={styles.documentItem} testID={`document-item-${index}`}>
                    <View style={styles.documentIcon}>
                      <Ionicons name="document-text" size={24} color={colors.primary} />
                    </View>
                    <View style={styles.documentInfo}>
                      <Text style={styles.documentName} numberOfLines={1}>
                        {doc.name}
                      </Text>
                      <Text style={styles.documentSize}>{formatFileSize(doc.size)}</Text>
                    </View>
                    <Pressable
                      onPress={() => handleDeleteDocument(index)}
                      style={styles.deleteButton}
                      testID={`delete-document-${index}`}
                    >
                      <Ionicons name="trash-outline" size={20} color={colors.error} />
                    </Pressable>
                  </View>
                </FadeIn>
              ))}
            </View>
          </SlideIn>
        )}

        {error && (
          <FadeIn>
            <Text style={styles.errorText}>{error}</Text>
          </FadeIn>
        )}
      </ScrollView>

      <SlideIn direction="up" delay={800}>
        <Pressable
          style={[styles.submitButton, uploading && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={uploading}
          testID="submit-button"
        >
          {uploading ? (
            <View style={styles.buttonContent}>
              <ActivityIndicator size="small" color={colors.black} />
              <Text style={styles.submitButtonText}>Submitting...</Text>
            </View>
          ) : (
            <Text style={styles.submitButtonText}>Submit</Text>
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
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.lg,
    color: colors.white,
    marginBottom: spacing.md,
  },
  photoUploadContainer: {
    width: 120,
    height: 120,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    alignSelf: 'center',
  },
  photoPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: '#2C2C2C',
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoPlaceholderText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.primary,
    marginTop: spacing.xs,
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  dropZone: {
    backgroundColor: '#2C2C2C',
    borderWidth: 2,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 150,
  },
  dropZoneText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.md,
    color: colors.white,
    marginTop: spacing.md,
  },
  dropZoneSubtext: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2C',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  documentIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    backgroundColor: 'rgba(255, 201, 60, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  documentInfo: {
    flex: 1,
  },
  documentName: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.md,
    color: colors.white,
    marginBottom: spacing.xs,
  },
  documentSize: {
    fontFamily: typography.fontFamily.regular,
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  deleteButton: {
    padding: spacing.sm,
  },
  errorText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.error,
    marginTop: spacing.md,
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.lg,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    fontFamily: typography.fontFamily.bold,
    fontSize: typography.fontSize.lg,
    color: colors.black,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  loadingText: {
    fontFamily: typography.fontFamily.medium,
    fontSize: typography.fontSize.sm,
    color: colors.primary,
  },
});
