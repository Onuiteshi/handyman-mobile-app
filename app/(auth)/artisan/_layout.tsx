import { Stack } from 'expo-router';

export default function ArtisanOnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }}>
      <Stack.Screen name="skills-selection" />
      <Stack.Screen name="document-upload" />
      <Stack.Screen name="success" />
    </Stack>
  );
}
