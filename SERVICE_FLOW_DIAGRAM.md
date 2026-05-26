# Service Creation Flow - Visual Diagram

## User Journey

```
┌─────────────────────────────────────────────────────────────────┐
│                     USER STARTS HERE                            │
│                  Taps "Request Service"                         │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 1: SELECT CATEGORY                    Progress: 20%      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │
│  │ 🔧       │  │ 💧       │  │ ⚡       │  │ 🔨       │      │
│  │ Plumbing │  │ Cleaning │  │Electrical│  │Carpentry │      │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │
│                                                                 │
│  ┌──────────┐  ┌──────────┐                                   │
│  │ 🎨       │  │ 🔧       │                                   │
│  │ Painting │  │Appliance │                                   │
│  └──────────┘  └──────────┘                                   │
│                                                                 │
│  ✓ Visual selection with icons                                │
│  ✓ Gold border on selected                                    │
│  ✓ Validation: Must select one                                │
│                                                                 │
│                    [Continue Button]                            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 2: DESCRIBE ISSUE                     Progress: 40%      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Describe the issue:                                           │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ E.g. My kitchen sink is leaking heavily from the      │    │
│  │ pipe under the sink. Water is dripping constantly...  │    │
│  │                                                        │    │
│  │                                                        │    │
│  │                                            125/1000    │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  Add Photos (Optional):                                        │
│  ┌──────────────┐  ┌──────────────┐                           │
│  │ 📷 Take Photo│  │ 🖼️  Gallery   │                           │
│  └──────────────┘  └──────────────┘                           │
│                                                                 │
│  ┌────┐  ┌────┐  ┌────┐                                       │
│  │ 📷 │  │ 📷 │  │ 📷 │  (Up to 3 photos)                     │
│  └────┘  └────┘  └────┘                                       │
│                                                                 │
│  ✓ Min 10 characters required                                 │
│  ✓ Max 1000 characters                                        │
│  ✓ Character counter                                          │
│  ✓ Camera + Gallery support                                   │
│                                                                 │
│                    [Continue Button]                            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 3: LOCATION                           Progress: 60%      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Where do you need the service?                                │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │  📍 Use Current Location                              │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│                      ─── OR ───                                │
│                                                                 │
│  Enter Address Manually:                                       │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ 📍 123 Main Street, Lagos, Nigeria                    │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  ✓ GPS location with reverse geocoding                        │
│  ✓ Manual address input                                       │
│  ✓ Location preview                                           │
│  ✓ Permission handling                                        │
│                                                                 │
│                    [Continue Button]                            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 4: DATE & TIME                        Progress: 80%      │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  When would you like the service?                              │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ 📅  Date                                              │    │
│  │     Monday, January 15, 2024                    →     │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ 🕐  Time                                              │    │
│  │     10:00 AM                                    →     │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  ℹ️  This is your preferred time. The artisan will confirm    │
│     availability after accepting your request.                 │
│                                                                 │
│  ✓ Native date picker                                         │
│  ✓ Native time picker                                         │
│  ✓ Clear display                                              │
│                                                                 │
│                    [Continue Button]                            │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│  STEP 5: REVIEW & SUBMIT                    Progress: 100%     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ 💰 Estimated Cost                                     │    │
│  │    ₦5,000 - ₦25,000                                   │    │
│  │    Final cost determined by artisan after assessment  │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  Service Details:                                              │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ Category:    Plumbing                                 │    │
│  │ Description: My kitchen sink is leaking...            │    │
│  │ Photos:      [📷] [📷] [📷]                           │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  Location:                                                     │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ 📍 123 Main Street, Lagos, Nigeria                    │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  Preferred Time:                                               │
│  ┌───────────────────────────────────────────────────────┐    │
│  │ 📅 Monday, January 15, 2024 at 10:00 AM              │    │
│  └───────────────────────────────────────────────────────┘    │
│                                                                 │
│  ✓ Complete summary                                           │
│  ✓ Cost estimate                                              │
│  ✓ All details reviewable                                     │
│  ✓ Can go back to edit                                        │
│                                                                 │
│                  [✓ Submit Request Button]                     │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SUBMISSION                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. Validate all data                                          │
│  2. Call API: POST /api/jobs                                   │
│  3. Show loading indicator                                     │
│  4. Handle response:                                           │
│     ✓ Success: Show toast + Navigate to requests              │
│     ✗ Error: Show error toast                                 │
│                                                                 │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SUCCESS!                                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ✅ Request Sent!                                              │
│     Artisans will be notified of your request.                 │
│                                                                 │
│  → Navigate to: /(user)/(tabs)/requests                        │
│                                                                 │
│  Backend triggers:                                             │
│  • Smart matching algorithm                                    │
│  • Push notifications to top 3-5 artisans                      │
│  • Job matching logs created                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Navigation Flow

```
Home Screen
    │
    ├─→ "Request Service" button
    │
    ▼
create-service-request.tsx
    │
    ├─→ Step 1: Category Selection
    ├─→ Step 2: Details & Photos
    ├─→ Step 3: Location
    ├─→ Step 4: Date & Time
    ├─→ Step 5: Review
    │
    ▼
Submit Request
    │
    ├─→ Success: Navigate to /(user)/(tabs)/requests
    └─→ Error: Show toast, stay on screen
```

## State Flow

```
Initial State:
├─ currentStep: 'category'
├─ selectedCategory: null
├─ description: ''
├─ address: user?.address || ''
├─ latitude: user?.latitude || 0
├─ longitude: user?.longitude || 0
├─ media: []
├─ preferredDate: new Date()
└─ estimatedCost: { min: 0, max: 0 }

User Actions:
├─ Select Category → Update selectedCategory
├─ Type Description → Update description
├─ Upload Photos → Update media array
├─ Get Location → Update latitude, longitude, address
├─ Select Date/Time → Update preferredDate
└─ Submit → Call API with all data

Validation at Each Step:
├─ Step 1: selectedCategory must exist
├─ Step 2: description.length >= 10
├─ Step 3: address && latitude && longitude
├─ Step 4: No validation (optional)
└─ Step 5: All previous validations passed
```

## Component Hierarchy

```
create-service-request.tsx
│
├─ Header
│  ├─ Back Button
│  ├─ Step Title
│  └─ Step Counter
│
├─ Progress Bar
│  └─ Animated Fill
│
├─ ScrollView
│  │
│  ├─ renderCategoryStep()
│  │  └─ Category Grid
│  │     └─ Category Cards (animated)
│  │
│  ├─ renderDetailsStep()
│  │  ├─ Text Area
│  │  ├─ Photo Actions
│  │  └─ Media Grid
│  │
│  ├─ renderLocationStep()
│  │  ├─ GPS Button
│  │  ├─ Manual Input
│  │  └─ Location Preview
│  │
│  ├─ renderDateTimeStep()
│  │  ├─ Date Card
│  │  ├─ Time Card
│  │  └─ Info Box
│  │
│  └─ renderReviewStep()
│     ├─ Estimate Card
│     ├─ Service Details
│     ├─ Location
│     └─ Date/Time
│
└─ Footer
   ├─ Continue Button (Steps 1-4)
   └─ Submit Button (Step 5)
```

## API Integration

```
Frontend                    Backend
   │                           │
   ├─ POST /api/jobs          │
   │  {                        │
   │    serviceId,             │
   │    description,           │
   │    latitude,              │
   │    longitude,             │
   │    photoUrls,             │
   │    preferredTime          │
   │  }                        │
   │                           │
   │                           ├─ Validate data
   │                           ├─ Create job (status: PENDING)
   │                           ├─ Run matching algorithm
   │                           ├─ Select top 3-5 artisans
   │                           ├─ Send push notifications
   │                           └─ Create matching logs
   │                           │
   │  ← Response               │
   │  {                        │
   │    success: true,         │
   │    data: { jobId, job }   │
   │  }                        │
   │                           │
   └─ Navigate to requests     │
```

---

**This diagram shows the complete user journey through the service creation flow.**
