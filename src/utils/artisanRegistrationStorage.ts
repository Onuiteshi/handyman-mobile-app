import AsyncStorage from '@react-native-async-storage/async-storage';

// Storage key for artisan registration progress
const STORAGE_KEY = '@artisan_registration_progress';

// Interface for document reference
export interface DocumentReference {
  uri: string;
  name: string;
  size: number;
  type: string;
}

// Interface for registration progress data
export interface ArtisanRegistrationProgress {
  selectedSkills: string[];
  profilePhotoUri: string | null;
  documentUris: DocumentReference[];
  lastUpdated: number; // timestamp
}

/**
 * Save selected skills to AsyncStorage
 * @param skills - Array of selected skill strings
 */
export const saveSelectedSkills = async (skills: string[]): Promise<void> => {
  try {
    const existingData = await getRegistrationProgress();
    const updatedData: ArtisanRegistrationProgress = {
      ...existingData,
      selectedSkills: skills,
      lastUpdated: Date.now(),
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Error saving selected skills:', error);
    throw error;
  }
};

/**
 * Load selected skills from AsyncStorage
 * @returns Array of selected skill strings, or empty array if none saved
 */
export const loadSelectedSkills = async (): Promise<string[]> => {
  try {
    const data = await getRegistrationProgress();
    return data.selectedSkills;
  } catch (error) {
    console.error('Error loading selected skills:', error);
    return [];
  }
};

/**
 * Save document references to AsyncStorage
 * @param documents - Array of document references
 */
export const saveDocumentReferences = async (
  documents: DocumentReference[]
): Promise<void> => {
  try {
    const existingData = await getRegistrationProgress();
    const updatedData: ArtisanRegistrationProgress = {
      ...existingData,
      documentUris: documents,
      lastUpdated: Date.now(),
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Error saving document references:', error);
    throw error;
  }
};

/**
 * Load document references from AsyncStorage
 * @returns Array of document references, or empty array if none saved
 */
export const loadDocumentReferences = async (): Promise<DocumentReference[]> => {
  try {
    const data = await getRegistrationProgress();
    return data.documentUris;
  } catch (error) {
    console.error('Error loading document references:', error);
    return [];
  }
};

/**
 * Save profile photo URI to AsyncStorage
 * @param photoUri - URI of the profile photo
 */
export const saveProfilePhoto = async (photoUri: string | null): Promise<void> => {
  try {
    const existingData = await getRegistrationProgress();
    const updatedData: ArtisanRegistrationProgress = {
      ...existingData,
      profilePhotoUri: photoUri,
      lastUpdated: Date.now(),
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Error saving profile photo:', error);
    throw error;
  }
};

/**
 * Load profile photo URI from AsyncStorage
 * @returns Profile photo URI, or null if none saved
 */
export const loadProfilePhoto = async (): Promise<string | null> => {
  try {
    const data = await getRegistrationProgress();
    return data.profilePhotoUri;
  } catch (error) {
    console.error('Error loading profile photo:', error);
    return null;
  }
};

/**
 * Clear all registration data from AsyncStorage
 * Should be called after successful submission or explicit cancellation
 */
export const clearRegistrationData = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing registration data:', error);
    throw error;
  }
};

/**
 * Get complete registration progress from AsyncStorage
 * @returns Complete registration progress object with default values if none saved
 */
export const getRegistrationProgress = async (): Promise<ArtisanRegistrationProgress> => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    // Return default empty state if no data exists
    return {
      selectedSkills: [],
      profilePhotoUri: null,
      documentUris: [],
      lastUpdated: Date.now(),
    };
  } catch (error) {
    console.error('Error getting registration progress:', error);
    // Return default empty state on error
    return {
      selectedSkills: [],
      profilePhotoUri: null,
      documentUris: [],
      lastUpdated: Date.now(),
    };
  }
};

/**
 * Save complete registration progress to AsyncStorage
 * @param progress - Complete registration progress object
 */
export const saveRegistrationProgress = async (
  progress: Partial<ArtisanRegistrationProgress>
): Promise<void> => {
  try {
    const existingData = await getRegistrationProgress();
    const updatedData: ArtisanRegistrationProgress = {
      ...existingData,
      ...progress,
      lastUpdated: Date.now(),
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));
  } catch (error) {
    console.error('Error saving registration progress:', error);
    throw error;
  }
};
