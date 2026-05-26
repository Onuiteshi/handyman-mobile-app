import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    ArtisanRegistrationProgress,
    clearRegistrationData,
    DocumentReference,
    getRegistrationProgress,
    loadDocumentReferences,
    loadProfilePhoto,
    loadSelectedSkills,
    saveDocumentReferences,
    saveProfilePhoto,
    saveRegistrationProgress,
    saveSelectedSkills,
} from '../artisanRegistrationStorage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(),
  removeItem: jest.fn(),
}));

describe('Artisan Registration Storage Utilities', () => {
  const STORAGE_KEY = '@artisan_registration_progress';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('saveSelectedSkills', () => {
    it('should save skills to AsyncStorage', async () => {
      const skills = ['Plumbing', 'Electrician'];
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      await saveSelectedSkills(skills);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEY,
        expect.stringContaining('"selectedSkills":["Plumbing","Electrician"]')
      );
    });

    it('should merge with existing data when saving skills', async () => {
      const existingData: ArtisanRegistrationProgress = {
        selectedSkills: [],
        profilePhotoUri: 'file://photo.jpg',
        documentUris: [],
        lastUpdated: Date.now(),
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(existingData));

      const newSkills = ['Carpenter'];
      await saveSelectedSkills(newSkills);

      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.selectedSkills).toEqual(newSkills);
      expect(savedData.profilePhotoUri).toBe('file://photo.jpg');
    });

    it('should update lastUpdated timestamp', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
      const beforeTime = Date.now();

      await saveSelectedSkills(['Plumbing']);

      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.lastUpdated).toBeGreaterThanOrEqual(beforeTime);
    });
  });

  describe('loadSelectedSkills', () => {
    it('should load skills from AsyncStorage', async () => {
      const data: ArtisanRegistrationProgress = {
        selectedSkills: ['Plumbing', 'Electrician'],
        profilePhotoUri: null,
        documentUris: [],
        lastUpdated: Date.now(),
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(data));

      const skills = await loadSelectedSkills();

      expect(skills).toEqual(['Plumbing', 'Electrician']);
    });

    it('should return empty array when no data exists', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const skills = await loadSelectedSkills();

      expect(skills).toEqual([]);
    });

    it('should return empty array on error', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

      const skills = await loadSelectedSkills();

      expect(skills).toEqual([]);
    });
  });

  describe('saveDocumentReferences', () => {
    it('should save document references to AsyncStorage', async () => {
      const documents: DocumentReference[] = [
        { uri: 'file://doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'application/pdf' },
        { uri: 'file://doc2.pdf', name: 'doc2.pdf', size: 2048, type: 'application/pdf' },
      ];
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      await saveDocumentReferences(documents);

      expect(AsyncStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEY,
        expect.stringContaining('"documentUris":[')
      );
      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.documentUris).toEqual(documents);
    });

    it('should merge with existing data when saving documents', async () => {
      const existingData: ArtisanRegistrationProgress = {
        selectedSkills: ['Plumbing'],
        profilePhotoUri: null,
        documentUris: [],
        lastUpdated: Date.now(),
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(existingData));

      const documents: DocumentReference[] = [
        { uri: 'file://doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'application/pdf' },
      ];
      await saveDocumentReferences(documents);

      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.documentUris).toEqual(documents);
      expect(savedData.selectedSkills).toEqual(['Plumbing']);
    });
  });

  describe('loadDocumentReferences', () => {
    it('should load document references from AsyncStorage', async () => {
      const documents: DocumentReference[] = [
        { uri: 'file://doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'application/pdf' },
      ];
      const data: ArtisanRegistrationProgress = {
        selectedSkills: [],
        profilePhotoUri: null,
        documentUris: documents,
        lastUpdated: Date.now(),
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(data));

      const loadedDocs = await loadDocumentReferences();

      expect(loadedDocs).toEqual(documents);
    });

    it('should return empty array when no data exists', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const docs = await loadDocumentReferences();

      expect(docs).toEqual([]);
    });

    it('should return empty array on error', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

      const docs = await loadDocumentReferences();

      expect(docs).toEqual([]);
    });
  });

  describe('saveProfilePhoto', () => {
    it('should save profile photo URI to AsyncStorage', async () => {
      const photoUri = 'file://photo.jpg';
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      await saveProfilePhoto(photoUri);

      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.profilePhotoUri).toBe(photoUri);
    });

    it('should save null profile photo URI', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      await saveProfilePhoto(null);

      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.profilePhotoUri).toBeNull();
    });
  });

  describe('loadProfilePhoto', () => {
    it('should load profile photo URI from AsyncStorage', async () => {
      const data: ArtisanRegistrationProgress = {
        selectedSkills: [],
        profilePhotoUri: 'file://photo.jpg',
        documentUris: [],
        lastUpdated: Date.now(),
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(data));

      const photoUri = await loadProfilePhoto();

      expect(photoUri).toBe('file://photo.jpg');
    });

    it('should return null when no photo exists', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const photoUri = await loadProfilePhoto();

      expect(photoUri).toBeNull();
    });

    it('should return null on error', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

      const photoUri = await loadProfilePhoto();

      expect(photoUri).toBeNull();
    });
  });

  describe('clearRegistrationData', () => {
    it('should remove registration data from AsyncStorage', async () => {
      await clearRegistrationData();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEY);
    });

    it('should throw error if removal fails', async () => {
      const error = new Error('Removal failed');
      (AsyncStorage.removeItem as jest.Mock).mockRejectedValue(error);

      await expect(clearRegistrationData()).rejects.toThrow('Removal failed');
    });
  });

  describe('getRegistrationProgress', () => {
    it('should return complete registration progress', async () => {
      const data: ArtisanRegistrationProgress = {
        selectedSkills: ['Plumbing'],
        profilePhotoUri: 'file://photo.jpg',
        documentUris: [
          { uri: 'file://doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'application/pdf' },
        ],
        lastUpdated: 1234567890,
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(data));

      const progress = await getRegistrationProgress();

      expect(progress).toEqual(data);
    });

    it('should return default empty state when no data exists', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      const progress = await getRegistrationProgress();

      expect(progress).toEqual({
        selectedSkills: [],
        profilePhotoUri: null,
        documentUris: [],
        lastUpdated: expect.any(Number),
      });
    });

    it('should return default empty state on error', async () => {
      (AsyncStorage.getItem as jest.Mock).mockRejectedValue(new Error('Storage error'));

      const progress = await getRegistrationProgress();

      expect(progress).toEqual({
        selectedSkills: [],
        profilePhotoUri: null,
        documentUris: [],
        lastUpdated: expect.any(Number),
      });
    });
  });

  describe('saveRegistrationProgress', () => {
    it('should save complete registration progress', async () => {
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
      const progress: Partial<ArtisanRegistrationProgress> = {
        selectedSkills: ['Plumbing', 'Electrician'],
        profilePhotoUri: 'file://photo.jpg',
        documentUris: [
          { uri: 'file://doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'application/pdf' },
        ],
      };

      await saveRegistrationProgress(progress);

      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.selectedSkills).toEqual(progress.selectedSkills);
      expect(savedData.profilePhotoUri).toEqual(progress.profilePhotoUri);
      expect(savedData.documentUris).toEqual(progress.documentUris);
      expect(savedData.lastUpdated).toBeGreaterThan(0);
    });

    it('should merge partial progress with existing data', async () => {
      const existingData: ArtisanRegistrationProgress = {
        selectedSkills: ['Plumbing'],
        profilePhotoUri: 'file://photo.jpg',
        documentUris: [],
        lastUpdated: Date.now(),
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(existingData));

      const partialProgress: Partial<ArtisanRegistrationProgress> = {
        selectedSkills: ['Electrician'],
      };

      await saveRegistrationProgress(partialProgress);

      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.selectedSkills).toEqual(['Electrician']);
      expect(savedData.profilePhotoUri).toBe('file://photo.jpg'); // Preserved
    });
  });

  describe('Requirements Validation', () => {
    beforeEach(() => {
      // Reset all mocks before each test in this suite
      jest.clearAllMocks();
    });

    it('should satisfy Requirement 12.1: Store selected skills in local storage', async () => {
      const skills = ['Plumbing', 'Electrician', 'Carpenter'];
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      await saveSelectedSkills(skills);

      expect(AsyncStorage.setItem).toHaveBeenCalled();
      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.selectedSkills).toEqual(skills);
    });

    it('should satisfy Requirement 12.2: Store document references in local storage', async () => {
      const documents: DocumentReference[] = [
        { uri: 'file://doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'application/pdf' },
        { uri: 'file://doc2.pdf', name: 'doc2.pdf', size: 2048, type: 'application/pdf' },
      ];
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

      await saveDocumentReferences(documents);

      expect(AsyncStorage.setItem).toHaveBeenCalled();
      const savedData = JSON.parse((AsyncStorage.setItem as jest.Mock).mock.calls[0][1]);
      expect(savedData.documentUris).toEqual(documents);
    });

    it('should satisfy Requirement 12.3: Restore previously entered data', async () => {
      const savedData: ArtisanRegistrationProgress = {
        selectedSkills: ['Plumbing', 'Electrician'],
        profilePhotoUri: 'file://photo.jpg',
        documentUris: [
          { uri: 'file://doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'application/pdf' },
        ],
        lastUpdated: Date.now(),
      };
      (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(savedData));

      const progress = await getRegistrationProgress();

      expect(progress.selectedSkills).toEqual(savedData.selectedSkills);
      expect(progress.profilePhotoUri).toEqual(savedData.profilePhotoUri);
      expect(progress.documentUris).toEqual(savedData.documentUris);
    });

    it('should satisfy Requirement 12.4: Clear stored data after successful submission', async () => {
      (AsyncStorage.removeItem as jest.Mock).mockResolvedValue(undefined);

      await clearRegistrationData();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEY);
    });

    it('should satisfy Requirement 12.5: Clear stored data on explicit cancellation', async () => {
      (AsyncStorage.removeItem as jest.Mock).mockResolvedValue(undefined);

      await clearRegistrationData();

      expect(AsyncStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEY);
    });
  });
});
