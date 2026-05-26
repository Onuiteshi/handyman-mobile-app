import api from './api';

// Types for artisan registration
export interface ArtisanRegistrationData {
  skills: string[];
  profilePhotoUrl: string;
  documentUrls: string[];
}

export interface ArtisanRegistrationResponse {
  message: string;
  artisan: {
    id: string;
    userId: string;
    skills: string[];
    photoUrl: string;
    idDocumentUrl: string;
    isProfileComplete: boolean;
    user: {
      id: string;
      name: string;
      phone: string;
      role: 'ARTISAN';
    };
  };
}

export interface FileUploadResponse {
  message: string;
  fileUrl: string;
}

// Register artisan with skills and documents
export const registerArtisan = (data: ArtisanRegistrationData) =>
  api.post<ArtisanRegistrationResponse>('/artisan/register', data);

// Upload artisan profile photo
export const uploadArtisanPhoto = (formData: FormData) =>
  api.post<FileUploadResponse>('/upload/artisan-registration-photo', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

// Upload artisan verification document
export const uploadArtisanDocument = (formData: FormData) =>
  api.post<FileUploadResponse>('/upload/artisan-registration-document', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
