import * as storage from '@/utils/artisanRegistrationStorage';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { useRouter } from 'expo-router';
import React from 'react';
import SuccessScreen from '../success';

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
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
  clearRegistrationData: jest.fn(),
}));

describe('SuccessScreen - Storage Integration', () => {
  const mockReplace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      replace: mockReplace,
    });
    (storage.clearRegistrationData as jest.Mock).mockResolvedValue(undefined);
  });

  it('should clear registration data on mount', async () => {
    render(<SuccessScreen />);

    await waitFor(() => {
      expect(storage.clearRegistrationData).toHaveBeenCalled();
    });
  });

  it('should render success message', () => {
    const { getByText } = render(<SuccessScreen />);

    expect(getByText('Success!')).toBeTruthy();
    expect(
      getByText('Application submitted successfully. Await approval response in 72hours')
    ).toBeTruthy();
  });

  it('should navigate to dashboard when Continue is pressed', () => {
    const { getByTestId } = render(<SuccessScreen />);

    const continueButton = getByTestId('continue-button');
    fireEvent.press(continueButton);

    expect(mockReplace).toHaveBeenCalledWith('/(artisan)/(tabs)/dashboard');
  });

  it('should handle storage clear errors gracefully', async () => {
    (storage.clearRegistrationData as jest.Mock).mockRejectedValue(
      new Error('Storage error')
    );

    const { getByText } = render(<SuccessScreen />);

    // Should still render successfully even if clear fails
    await waitFor(() => {
      expect(getByText('Success!')).toBeTruthy();
    });
  });
});
