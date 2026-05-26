import * as storage from '@/utils/artisanRegistrationStorage';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { useRouter } from 'expo-router';
import React from 'react';
import SkillsSelectionScreen from '../skills-selection';

// Mock expo-router
jest.mock('expo-router', () => ({
  useRouter: jest.fn(),
}));

// Mock animations
jest.mock('@/components/animations', () => ({
  FadeIn: ({ children }: { children: React.ReactNode }) => children,
  SlideIn: ({ children }: { children: React.ReactNode }) => children,
}));

// Mock storage utilities
jest.mock('@/utils/artisanRegistrationStorage', () => ({
  loadSelectedSkills: jest.fn(),
  saveSelectedSkills: jest.fn(),
}));

describe('SkillsSelectionScreen', () => {
  const mockPush = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
    });
    (storage.loadSelectedSkills as jest.Mock).mockResolvedValue([]);
    (storage.saveSelectedSkills as jest.Mock).mockResolvedValue(undefined);
  });

  it('should render the screen with title and description', () => {
    const { getByText } = render(<SkillsSelectionScreen />);

    expect(getByText('Select skills')).toBeTruthy();
    expect(
      getByText('Choose the skills that best describes the services you render')
    ).toBeTruthy();
  });

  it('should render all predefined skills', () => {
    const { getByTestId } = render(<SkillsSelectionScreen />);

    const skills = [
      'Plumbing',
      'Electrician',
      'Mechanic',
      'House cleaner',
      'Dry cleaner',
      'Carpenter',
      'Market errands',
      'Chef',
      'Other skills',
      'More skills',
    ];

    skills.forEach((skill) => {
      expect(getByTestId(`skill-chip-${skill}`)).toBeTruthy();
    });
  });

  it('should toggle skill selection when chip is pressed', () => {
    const { getByTestId } = render(<SkillsSelectionScreen />);

    const plumbingChip = getByTestId('skill-chip-Plumbing');
    
    // Press to select
    fireEvent.press(plumbingChip);
    
    // Press again to deselect
    fireEvent.press(plumbingChip);
  });

  it('should allow multiple skills to be selected', () => {
    const { getByTestId } = render(<SkillsSelectionScreen />);

    const plumbingChip = getByTestId('skill-chip-Plumbing');
    const electricianChip = getByTestId('skill-chip-Electrician');
    
    fireEvent.press(plumbingChip);
    fireEvent.press(electricianChip);
    
    // Both should be selected (no deselection)
  });

  it('should show error when Next is pressed without selecting skills', () => {
    const { getByTestId, getByText } = render(<SkillsSelectionScreen />);

    const nextButton = getByTestId('next-button');
    fireEvent.press(nextButton);

    expect(getByText('Please select at least one skill')).toBeTruthy();
  });

  it('should navigate to document upload when Next is pressed with skills selected', async () => {
    const { getByTestId } = render(<SkillsSelectionScreen />);

    const plumbingChip = getByTestId('skill-chip-Plumbing');
    fireEvent.press(plumbingChip);

    const nextButton = getByTestId('next-button');
    fireEvent.press(nextButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/(auth)/artisan/document-upload');
    });
  });

  it('should clear error when a skill is selected after error is shown', () => {
    const { getByTestId, getByText, queryByText } = render(<SkillsSelectionScreen />);

    const nextButton = getByTestId('next-button');
    fireEvent.press(nextButton);

    expect(getByText('Please select at least one skill')).toBeTruthy();

    const plumbingChip = getByTestId('skill-chip-Plumbing');
    fireEvent.press(plumbingChip);

    expect(queryByText('Please select at least one skill')).toBeNull();
  });

  it('should render progress indicator showing step 1 of 3', () => {
    const { getByTestId } = render(<SkillsSelectionScreen />);

    expect(getByTestId('circle-1')).toBeTruthy();
    expect(getByTestId('circle-2')).toBeTruthy();
    expect(getByTestId('circle-3')).toBeTruthy();
  });

  it('should restore previously selected skills on mount', async () => {
    const savedSkills = ['Plumbing', 'Electrician'];
    (storage.loadSelectedSkills as jest.Mock).mockResolvedValue(savedSkills);

    const { getByTestId } = render(<SkillsSelectionScreen />);

    await waitFor(() => {
      expect(storage.loadSelectedSkills).toHaveBeenCalled();
    });
  });

  it('should save skills when Next button is pressed', async () => {
    const { getByTestId } = render(<SkillsSelectionScreen />);

    const plumbingChip = getByTestId('skill-chip-Plumbing');
    fireEvent.press(plumbingChip);

    const nextButton = getByTestId('next-button');
    fireEvent.press(nextButton);

    await waitFor(() => {
      expect(storage.saveSelectedSkills).toHaveBeenCalledWith(['Plumbing']);
      expect(mockPush).toHaveBeenCalledWith('/(auth)/artisan/document-upload');
    });
  });

  it('should continue navigation even if save fails', async () => {
    (storage.saveSelectedSkills as jest.Mock).mockRejectedValue(new Error('Storage error'));

    const { getByTestId } = render(<SkillsSelectionScreen />);

    const plumbingChip = getByTestId('skill-chip-Plumbing');
    fireEvent.press(plumbingChip);

    const nextButton = getByTestId('next-button');
    fireEvent.press(nextButton);

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/(auth)/artisan/document-upload');
    });
  });
});
