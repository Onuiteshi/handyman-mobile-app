# Requests Tab - User Experience Guide

## Overview

The Requests tab is where users see all their service requests, track their status, and create new requests. It's the central hub for managing all job-related activities.

## What Users See

### Initial State (No Requests)

When a user first opens the Requests tab with no service requests:

```
┌─────────────────────────────────────┐
│  Requests                    [+]    │
├─────────────────────────────────────┤
│                                     │
│  All Requests  |  Conversations     │
│  ─────────────                      │
│                                     │
│                                     │
│            📋                       │
│                                     │
│   You haven't made any              │
│   requests yet                      │
│                                     │
│   [Create a request]                │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

**Features:**
- Large header "Requests" with gold "+" button
- Two tabs: "All Requests" (active) and "Conversations"
- Empty state with clipboard icon
- Friendly message
- Call-to-action button to create first request

**User Actions:**
1. Tap "+" button → Navigate to create-service-request screen
2. Tap "Create a request" button → Navigate to create-service-request screen

---

### With Active Requests

When user has service requests:

```
┌─────────────────────────────────────┐
│  Requests                    [+]    │
├─────────────────────────────────────┤
│                                     │
│  All Requests  |  Conversations     │
│  ─────────────                      │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🔧  Plumbing        PENDING │   │
│  │     📍 123 Main St, Lagos   │   │
│  │                             │   │
│  │ My kitchen sink is leaking  │   │
│  │ heavily from the pipe...    │   │
│  │                             │   │
│  │ 🕐 2 hrs ago  [View Details→]│   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ⚡  Electrical   IN_PROGRESS│   │
│  │     📍 456 Oak Ave, Lagos   │   │
│  │                             │   │
│  │ Need to fix electrical      │   │
│  │ wiring in bedroom...        │   │
│  │                             │   │
│  │ 🕐 1 day ago  [View Details→]│   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🔨  Carpentry     COMPLETED │   │
│  │     📍 789 Elm St, Lagos    │   │
│  │                             │   │
│  │ Install new kitchen         │   │
│  │ cabinets...                 │   │
│  │                             │   │
│  │ 🕐 3 days ago [View Details→]│   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

**Card Components:**

Each request card shows:
1. **Icon + Service Name** (left) + **Status Badge** (right)
2. **Location** with map marker icon
3. **Description** (truncated to 2 lines)
4. **Footer** with:
   - Time ago (e.g., "2 hrs ago")
   - "View Details" button with chevron

**Status Colors:**
- `PENDING` - Gray badge
- `ASSIGNED` - Gray badge
- `IN_PROGRESS` - Gold badge (yellow)
- `COMPLETED` - Green badge
- `CANCELLED` - Red badge
- `EXPIRED` - Gray badge

---

## Request Card States

### 1. Pending Request
```
┌─────────────────────────────────────┐
│ 🔧  Plumbing              PENDING   │
│     📍 123 Main Street, Lagos       │
│                                     │
│ My kitchen sink is leaking heavily  │
│ from the pipe under the sink...     │
│                                     │
│ 🕐 2 hrs ago      [View Details →]  │
└─────────────────────────────────────┘
```
- Gray status badge
- Shows time since creation
- Waiting for artisan to accept

### 2. Assigned Request
```
┌─────────────────────────────────────┐
│ 🔧  Plumbing              ASSIGNED  │
│     📍 123 Main Street, Lagos       │
│                                     │
│ My kitchen sink is leaking heavily  │
│ from the pipe under the sink...     │
│                                     │
│ 🕐 1 hr ago       [View Details →]  │
└─────────────────────────────────────┘
```
- Gray status badge
- Artisan has accepted
- Waiting for artisan to start

### 3. In Progress Request
```
┌─────────────────────────────────────┐
│ ⚡  Electrical         IN_PROGRESS  │
│     📍 456 Oak Avenue, Lagos        │
│                                     │
│ Need to fix electrical wiring in    │
│ bedroom and install new outlets...  │
│                                     │
│ 🕐 30 min ago     [View Details →]  │
└─────────────────────────────────────┘
```
- Gold status badge (highlighted)
- Artisan is currently working
- Most important status for user

### 4. Completed Request
```
┌─────────────────────────────────────┐
│ 🔨  Carpentry            COMPLETED  │
│     📍 789 Elm Street, Lagos        │
│                                     │
│ Install new kitchen cabinets and    │
│ repair damaged door frame...        │
│                                     │
│ 🕐 3 days ago     [View Details →]  │
└─────────────────────────────────────┘
```
- Green status badge
- Job finished
- Can leave rating/review

### 5. Cancelled Request
```
┌─────────────────────────────────────┐
│ 🎨  Painting             CANCELLED  │
│     📍 321 Pine Road, Lagos         │
│                                     │
│ Paint living room walls and         │
│ ceiling with premium paint...       │
│                                     │
│ 🕐 1 week ago     [View Details →]  │
└─────────────────────────────────────┘
```
- Red status badge
- Job was cancelled
- Shows cancellation reason in details

---

## Conversations Tab

When user taps "Conversations":

```
┌─────────────────────────────────────┐
│  Requests                    [+]    │
├─────────────────────────────────────┤
│                                     │
│  All Requests  |  Conversations     │
│                  ──────────────     │
│                                     │
│                                     │
│            💬                       │
│                                     │
│      No conversations yet           │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
│                                     │
└─────────────────────────────────────┘
```

**Future Enhancement:**
This tab will show active chats with artisans for jobs that are assigned or in progress.

---

## User Interactions

### 1. Create New Request
**Action:** Tap the "+" button (top right)
**Result:** Navigate to `create-service-request` screen (5-step flow)

### 2. View Request Details
**Action:** Tap on any request card OR tap "View Details" button
**Result:** Navigate to job details screen showing:
- Complete job information
- Artisan details (if assigned)
- Status timeline
- Chat option (if assigned)
- Cancel option (if not completed)
- Rating option (if completed)

### 3. Switch to Conversations
**Action:** Tap "Conversations" tab
**Result:** Show list of active chats with artisans

### 4. Pull to Refresh
**Action:** Pull down on the list
**Result:** Refresh job list from server

---

## Status Flow Visualization

```
User Creates Request
        ↓
    PENDING ────────────────→ EXPIRED (if no artisan accepts)
        ↓
    ASSIGNED (artisan accepted)
        ↓
  IN_PROGRESS (artisan working)
        ↓
    COMPLETED (job finished)
        ↓
    User rates artisan

Any status can go to:
    CANCELLED (user or artisan cancels)
```

---

## Time Display Logic

```
< 1 hour:    "X min ago"
< 24 hours:  "X hrs ago"
≥ 24 hours:  "X days ago"
```

Examples:
- "5 min ago"
- "2 hrs ago"
- "3 days ago"

---

## Empty States

### No Requests Yet
```
📋
You haven't made any requests yet
[Create a request]
```

### No Conversations Yet
```
💬
No conversations yet
```

### Loading State
```
(Spinner in center)
Loading your requests...
```

### Error State
```
⚠️
Could not load requests
[Try Again]
```

---

## Visual Design

### Colors
- **Background**: #0D0D0D (dark)
- **Cards**: #1A1A1A (dark gray)
- **Gold**: #FFC93C (primary)
- **Text**: #FFFFFF (white)
- **Secondary Text**: #9FA5B2 (gray)
- **Border**: #2A2A2A (subtle)

### Status Badge Colors
- **PENDING**: Gray (#9FA5B2)
- **ASSIGNED**: Gray (#9FA5B2)
- **IN_PROGRESS**: Gold (#FFC93C)
- **COMPLETED**: Green (#4CAF50)
- **CANCELLED**: Red (#F44336)
- **EXPIRED**: Gray (#9FA5B2)

### Typography
- **Header**: 28px Bold
- **Service Title**: 16px Bold
- **Description**: 14px Regular
- **Status**: 11px Bold
- **Time**: 13px Medium
- **Location**: 13px Regular

### Spacing
- **Card Padding**: 16px
- **Card Margin**: 16px bottom
- **Icon Size**: 24px
- **Status Badge**: 10px horizontal, 4px vertical

---

## Animations

### Entry Animations
- Header: FadeInDown with 100ms delay
- Tabs: FadeInDown with 200ms delay
- Cards: FadeInRight with staggered delays (200ms, 300ms, 400ms...)

### Interactions
- Card press: Slight scale down
- Button press: Opacity change
- Tab switch: Smooth transition

---

## Accessibility

### Touch Targets
- Minimum 44x44 points for all interactive elements
- Cards are full width for easy tapping
- "+" button is 44x44
- "View Details" button has adequate padding

### Screen Reader
- Header announces "Requests"
- Each card announces: "Service name, status, time ago"
- Buttons announce their action
- Empty state provides helpful context

---

## Future Enhancements

### Filtering
```
[All] [Pending] [In Progress] [Completed]
```

### Search
```
🔍 Search requests...
```

### Sorting
```
Sort by: [Most Recent ▼]
```

### Batch Actions
```
☐ Select multiple
[Cancel Selected] [Archive Selected]
```

---

## Integration with Create Request Flow

```
Requests Tab
    │
    ├─→ Tap "+" button
    │
    ▼
Create Service Request (5 steps)
    │
    ├─→ Complete and submit
    │
    ▼
Back to Requests Tab
    │
    └─→ New request appears at top with PENDING status
```

---

## API Integration

### Get User Jobs
```
GET /api/jobs/my-jobs
Authorization: Bearer <token>

Response:
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "serviceId": "uuid",
      "service": { "name": "Plumbing" },
      "description": "My kitchen sink...",
      "status": "PENDING",
      "address": "123 Main St, Lagos",
      "createdAt": "2024-01-15T10:00:00Z",
      "photoUrls": ["url1", "url2"],
      ...
    }
  ]
}
```

### Real-time Updates
- Poll every 30 seconds for status updates
- Or use WebSocket for real-time updates
- Show notification when status changes

---

## Testing Checklist

- [ ] Empty state displays correctly
- [ ] "+" button navigates to create screen
- [ ] Request cards display all information
- [ ] Status badges show correct colors
- [ ] Time ago calculates correctly
- [ ] "View Details" button works
- [ ] Tab switching works
- [ ] Pull to refresh works
- [ ] Loading state displays
- [ ] Error state displays
- [ ] Animations are smooth
- [ ] Cards are tappable
- [ ] New requests appear after creation

---

**This is what users see when they tap the Requests tab!**
