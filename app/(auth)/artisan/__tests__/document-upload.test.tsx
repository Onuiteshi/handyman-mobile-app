import * as storage from '@/utils/artisanRegistrationStorage';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React from 'react';
import DocumentUploadScreen from '../document-upload';

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
}));

// Mock expo-image-picker
jest.mock('expo-image-picker', () => ({
  requestMediaLibraryPermissionsAsync: jest.fn(),
  launchImageLibraryAsync: jest.fn(),
}));

// Mock Ionicons
jest.mock('@expo/vector-icons', () => ({
  Ionicons: 'Ionicons',
}));

// Mock animations
jest.mock('@/components/animations', () => ({
  FadeIn: ({ children }: { children: React.ReactNode }) => children,
  SlideIn: ({ children }: { children: React.ReactNode }) => children,
}));

// Mock storage utilities
jest.mock('@/utils/artisanRegistrationStorage', () => ({
  loadProfilePhoto: jest.fn(),
  saveProfilePhoto: jest.fn(),
  loadDocumentReferences: jest.fn(),
  saveDocumentReferences: jest.fn(),
}));

describe('DocumentUploadScreen - Storage Integration', () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
    (storage.loadProfilePhoto as jest.Mock).mockResolvedValue(null);
    (storage.saveProfilePhoto as jest.Mock).mockResolvedValue(undefined);
    (storage.loadDocumentReferences as jest.Mock).mockResolvedValue([]);
    (storage.saveDocumentReferences as jest.Mock).mockResolvedValue(undefined);
    (ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock).mockResolvedValue({
      status: 'granted',
    });
  });

  it('should restore profile photo on mount', async () => {
    const savedPhotoUri = 'file:///path/to/photo.jpg';
    (storage.loadProfilePhoto as jest.Mock).mockResolvedValue(savedPhotoUri);

    render(<DocumentUploadScreen />);

    await waitFor(() => {
      expect(storage.loadProfilePhoto).toHaveBeenCalled();
    });
  });

  it('should restore documents on mount', async () => {
    const savedDocuments = [
      { uri: 'file:///doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'pdf' },
    ];
    (storage.loadDocumentReferences as jest.Mock).mockResolvedValue(savedDocuments);

    render(<DocumentUploadScreen />);

    await waitFor(() => {
      expect(storage.loadDocumentReferences).toHaveBeenCalled();
    });
  });

  it('should save profile photo after upload', async () => {
    const mockAsset = {
      uri: 'file:///photo.jpg',
      fileName: 'photo.jpg',
      type: 'image/jpeg',
    };

    (ImagePicker.launchImageLibraryAsync as jest.Mock).mockResolvedValue({
      canceled: false,
      assets: [mockAsset],
    });

    const { getByTestId } = render(<DocumentUploadScreen />);

    const uploadButton = getByTestId('profile-photo-upload');
    fireEvent.press(uploadButton);

    await waitFor(() => {
      expect(storage.saveProfilePhoto).toHaveBeenCalledWith(mockAsset.uri);
    });
  });

  it('should save documents after upload', async () => {
    const mockAsset = {
      uri: 'file:///document.jpg',
      fileName: 'document.jpg',
      type: 'image',
      fileSize: 2048,
    };

    (ImagePicker.launchImageLibraryAsync as jest.Mock).mockResolvedValue({
      canceled: false,
      assets: [mockAsset],
    });

    const { getByTestId } = render(<DocumentUploadScreen />);

    const uploadButton = getByTestId('document-upload');
    fireEvent.press(uploadButton);

    await waitFor(() => {
      expect(storage.saveDocumentReferences).toHaveBeenCalled();
    });
  });

  it('should update storage when document is deleted', async () => {
    const savedDocuments = [
      { uri: 'file:///doc1.pdf', name: 'doc1.pdf', size: 1024, type: 'pdf' },
      { uri: 'file:///doc2.pdf', name: 'doc2.pdf', size: 2048, type: 'pdf' },
    ];
    (storage.loadDocumentReferences as jest.Mock).mockResolvedValue(savedDocuments);

    const { getByTestId } = render(<DocumentUploadScreen />);

    await waitFor(() => {
      expect(getByTestId('document-item-0')).toBeTruthy();
    });

    const deleteButton = getByTestId('delete-document-0');
    fireEvent.press(deleteButton);

    await waitFor(() => {
      expect(storage.saveDocumentReferences).toHaveBeenCalledWith([savedDocuments[1]]);
    });
  });
});
