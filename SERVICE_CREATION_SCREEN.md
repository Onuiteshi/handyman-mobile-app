# Service Creation Screen - Implementation Guide

## Overview

A comprehensive, multi-step service request creation flow for the HandyMan mobile app. This implementation follows the requirements from the MVP documentation and provides an excellent user experience.

## Features Implemented

### ✅ Multi-Step Flow
- **Step 1: Category Selection** - Visual grid of service categories with icons
- **Step 2: Details** - Description input with photo upload (camera + gallery)
- **Step 3: Location** - GPS location or manual address entry
- **Step 4: Date & Time** - Preferred service date and time picker
- **Step 5: Review** - Complete review with cost estimate before submission

### ✅ Key Capabilities
- Progress indicator showing current step
- Form validation at each step
- Image upload (up to 3 photos)
- Camera and gallery support
- GPS location with reverse geocoding
- Cost estimation based on service category
- Smooth animations and transitions
- Error handling with toast notifications
- Loading states for async operations

## File Structure

```
handyman-mobile-app/
├── app/
│   └── (user)/
│       └── create-service-request.tsx  # New multi-step service creation screen
├── src/
│   ├── constants/
│   │   └── theme.ts                    # Updated with success color
│   ├── services/
│   │   └── jobs.api.ts                 # Updated with preferredTime field
│   └── hooks/
│       └── useServices.ts              # Already has required hooks
```

## Installation Steps

### 1. Install Required Dependencies

```bash
cd handyman-mobile-app

# Install date-time picker
npm install @react-native-community/datetimepicker

# Ensure these are already installed (they should be)
# expo-image-picker
# expo-location
# react-native-reanimated
# react-native-toast-message
```

### 2. Update Navigation

Update your user home screen or navigation to link to the new screen:

```typescript
// In app/(user)/(tabs)/home.tsx or wherever you have the "Book Service" button
import { useRouter } from 'expo-router';

const router = useRouter();

<Pressable onPress={() => router.push('/(user)/create-service-request')}>
  <Text>Request Service</Text>
</Pressable>
```

### 3. Permissions Setup

Ensure your `app.json` has the required permissions:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "Allow HandyMan to access your photos to upload service images",
          "cameraPermission": "Allow HandyMan to use your camera to take service photos"
        }
      ],
      [
        "expo-location",
        {
          "locationAlwaysAndWhenInUsePermission": "Allow HandyMan to use your location to find nearby artisans"
        }
      ]
    ]
  }
}
```

## Usage

### Navigation

```typescript
// From any screen in the user app
router.push('/(user)/create-service-request');
```

### API Integration

The screen uses the existing API structure:

```typescript
// POST /api/jobs
{
  serviceId: string;
  description: string;
  latitude: number;
  longitude: number;
  photoUrls?: string[];
  preferredTime?: string; // ISO 8601 format
}
```

## UI/UX Features

### Step 1: Category Selection
- Grid layout with icon-based cards
- Visual feedback for selection
- Category icons dynamically assigned based on name
- Smooth animations on render

### Step 2: Details
- Multi-line text input with character counter (max 1000)
- Dual photo upload options (camera/gallery)
- Photo preview with remove capability
- Maximum 3 photos enforced

### Step 3: Location
- "Use Current Location" button with GPS
- Reverse geocoding to display address
- Manual address input as fallback
- Location preview with success indicator

### Step 4: Date & Time
- Native date picker
- Native time picker
- Clear display of selected date/time
- Info box explaining it's a preferred time

### Step 5: Review
- Estimated cost range display
- Complete summary of all entered data
- Photo thumbnails
- Edit capability (back button)
- Final submission

## Customization

### Colors
All colors are defined in `src/constants/theme.ts`:

```typescript
export const DARK = {
  bg: '#0D0D0D',
  card: '#1A1A1A',
  gold: '#FFC93C',
  white: '#FFFFFF',
  gray: '#9FA5B2',
  border: '#2A2A2A',
  red: '#F44336',
  success: '#4CAF50',
};
```

### Category Icons
Icons are mapped in the `renderCategoryStep` function. Add more mappings as needed:

```typescript
let iconName = 'wrench-outline';
if (category.name.includes('Plumb')) iconName = 'water-pump';
else if (category.name.includes('Clean')) iconName = 'broom';
// Add more...
```

### Cost Estimation
Update the `calculateEstimate` function with your pricing logic:

```typescript
const baseEstimates: Record<string, { min: number; max: number }> = {
  'Plumbing': { min: 5000, max: 25000 },
  'Electrical': { min: 8000, max: 30000 },
  // Add more categories...
};
```

## Testing Checklist

- [ ] Category selection works
- [ ] Description validation (min 10 characters)
- [ ] Photo upload from gallery
- [ ] Photo upload from camera
- [ ] Photo removal
- [ ] GPS location retrieval
- [ ] Manual address entry
- [ ] Date picker opens and updates
- [ ] Time picker opens and updates
- [ ] Review screen shows all data
- [ ] Cost estimate displays
- [ ] Form submission works
- [ ] Navigation to requests screen after submission
- [ ] Error handling for failed submissions
- [ ] Loading states display correctly

## Known Limitations

1. **Photo Upload**: Currently passes URIs directly. In production, you'll need to:
   - Upload images to cloud storage (AWS S3, Cloudinary, etc.)
   - Get back URLs
   - Pass those URLs to the API

2. **Location Coordinates**: Static fallback coordinates used if GPS fails. Consider:
   - Geocoding service for manual addresses
   - Better error handling for location failures

3. **Cost Estimation**: Mock implementation. Replace with:
   - Backend API call for accurate estimates
   - AI-based pricing if available

## Next Steps

1. **Integrate with Backend**:
   - Implement image upload endpoint
   - Connect to cost estimation API
   - Handle job creation response

2. **Add Features**:
   - Save draft functionality
   - Recent addresses
   - Favorite artisans
   - Service history-based suggestions

3. **Enhance UX**:
   - Add loading skeletons
   - Implement haptic feedback
   - Add success animation
   - Improve error messages

## Support

For questions or issues:
1. Check the requirements document: `.kiro/specs/handyman-mvp-documentation/requirements.md`
2. Review the API reference: `.kiro/specs/handyman-mvp-documentation/API_REFERENCE.md`
3. Check the implementation roadmap: `.kiro/specs/handyman-mvp-documentation/IMPLEMENTATION_ROADMAP.md`

---

**Created**: January 2024
**Status**: Ready for Testing
**Version**: 1.0.0
