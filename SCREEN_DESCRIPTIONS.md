# Service Creation Screen - Visual Descriptions

## Screen-by-Screen Breakdown

### Step 1: Category Selection

**Visual Layout:**
```
┌─────────────────────────────────────┐
│  ←  Select Service      Step 1 of 5 │
├─────────────────────────────────────┤
│ ████████████░░░░░░░░░░░░░░░░░░░░░░ │ 20%
├─────────────────────────────────────┤
│                                     │
│  Choose the type of service you     │
│  need help with                     │
│                                     │
│  ┌──────────┐  ┌──────────┐        │
│  │   💧     │  │   🧹     │        │
│  │          │  │          │        │
│  │ Plumbing │  │ Cleaning │        │
│  │          │  │          │        │
│  └──────────┘  └──────────┘        │
│                                     │
│  ┌──────────┐  ┌──────────┐        │
│  │   ⚡     │  │   🔨     │        │
│  │          │  │          │        │
│  │Electrical│  │Carpentry │        │
│  │          │  │          │        │
│  └──────────┘  └──────────┘        │
│                                     │
│  ┌──────────┐  ┌──────────┐        │
│  │   🎨     │  │   🔧     │        │
│  │          │  │          │        │
│  │ Painting │  │Appliance │        │
│  │          │  │          │        │
│  └──────────┘  └──────────┘        │
│                                     │
└─────────────────────────────────────┘
│                                     │
│      [Continue →]                   │
└─────────────────────────────────────┘
```

**Colors:**
- Background: Dark (#0D0D0D)
- Cards: Dark Gray (#1A1A1A)
- Selected Card: Gold border (#FFC93C) with gold tint background
- Icons: Gold (#FFC93C) or white
- Text: White (#FFFFFF)

**Interactions:**
- Tap card to select
- Selected card gets gold border and checkmark badge
- Icon container changes to solid gold background
- Continue button enabled only when category selected

---

### Step 2: Describe Issue

**Visual Layout:**
```
┌─────────────────────────────────────┐
│  ←  Describe Issue      Step 2 of 5 │
├─────────────────────────────────────┤
│ ████████████████████░░░░░░░░░░░░░░ │ 40%
├─────────────────────────────────────┤
│                                     │
│  Provide details about the issue    │
│  you're experiencing                │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ E.g. My kitchen sink is     │   │
│  │ leaking heavily from the    │   │
│  │ pipe under the sink...      │   │
│  │                             │   │
│  │                             │   │
│  │                             │   │
│  │                             │   │
│  │                      125/1000│   │
│  └─────────────────────────────┘   │
│                                     │
│  ────────────────────────────────   │
│                                     │
│  Add Photos (Optional)              │
│  Photos help artisans understand    │
│  your issue better                  │
│                                     │
│  ┌──────────┐  ┌──────────┐        │
│  │ 📷 Take  │  │ 🖼️ Choose │        │
│  │  Photo   │  │  Gallery  │        │
│  └──────────┘  └──────────┘        │
│                                     │
│  ┌────┐  ┌────┐  ┌────┐            │
│  │ 📷 │  │ 📷 │  │ 📷 │            │
│  │  X │  │  X │  │  X │            │
│  └────┘  └────┘  └────┘            │
│                                     │
└─────────────────────────────────────┘
│                                     │
│      [Continue →]                   │
└─────────────────────────────────────┘
```

**Features:**
- Multi-line text input with dark background
- Character counter (125/1000)
- Two photo action buttons side by side
- Photo grid with remove buttons (X)
- Maximum 3 photos enforced

---

### Step 3: Service Location

**Visual Layout:**
```
┌─────────────────────────────────────┐
│  ←  Service Location    Step 3 of 5 │
├─────────────────────────────────────┤
│ ████████████████████████████░░░░░░ │ 60%
├─────────────────────────────────────┤
│                                     │
│  Where do you need the service?     │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  📍 Use Current Location    │   │
│  └─────────────────────────────┘   │
│                                     │
│  ─────────── OR ───────────         │
│                                     │
│  Enter Address Manually             │
│  ┌─────────────────────────────┐   │
│  │ 📍 123 Main Street,         │   │
│  │    Lagos, Nigeria           │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ✓ 123 Main Street, Lagos,   │   │
│  │   Nigeria                   │   │
│  └─────────────────────────────┘   │
│  (Green success box)                │
│                                     │
└─────────────────────────────────────┘
│                                     │
│      [Continue →]                   │
└─────────────────────────────────────┘
```

**Features:**
- GPS button with gold border
- Loading spinner when fetching location
- OR divider with lines
- Manual address input
- Green success box showing confirmed address

---

### Step 4: Preferred Time

**Visual Layout:**
```
┌─────────────────────────────────────┐
│  ←  Preferred Time      Step 4 of 5 │
├─────────────────────────────────────┤
│ ████████████████████████████████░░ │ 80%
├─────────────────────────────────────┤
│                                     │
│  When would you like the service?   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  📅  Date                   →│   │
│  │      Monday, January 15,     │   │
│  │      2024                    │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  🕐  Time                   →│   │
│  │      10:00 AM                │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ ℹ️  This is your preferred  │   │
│  │    time. The artisan will   │   │
│  │    confirm availability     │   │
│  │    after accepting.         │   │
│  └─────────────────────────────┘   │
│  (Gold info box)                    │
│                                     │
└─────────────────────────────────────┘
│                                     │
│      [Continue →]                   │
└─────────────────────────────────────┘
```

**Features:**
- Two cards: Date and Time
- Each card has icon, label, value, and chevron
- Tapping opens native picker
- Info box with gold background
- Clear, readable date/time format

---

### Step 5: Review & Submit

**Visual Layout:**
```
┌─────────────────────────────────────┐
│  ←  Review Request      Step 5 of 5 │
├─────────────────────────────────────┤
│ ██████████████████████████████████ │ 100%
├─────────────────────────────────────┤
│                                     │
│  Review your service request        │
│  before submitting                  │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 💰 Estimated Cost           │   │
│  │                             │   │
│  │ ₦5,000 - ₦25,000            │   │
│  │                             │   │
│  │ Final cost will be          │   │
│  │ determined by the artisan   │   │
│  │ after assessment            │   │
│  └─────────────────────────────┘   │
│  (Gold bordered card)               │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Service Details             │   │
│  │                             │   │
│  │ Category:    Plumbing       │   │
│  │ Description: My kitchen...  │   │
│  │ Photos:      [📷][📷][📷]  │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Location                    │   │
│  │                             │   │
│  │ 📍 123 Main Street, Lagos   │   │
│  └─────────────────────────────┘   │
│                                     │
│  ┌─────────────────────────────┐   │
│  │ Preferred Time              │   │
│  │                             │   │
│  │ 📅 Monday, January 15, 2024 │   │
│  │    at 10:00 AM              │   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
│                                     │
│  [✓ Submit Request]                 │
└─────────────────────────────────────┘
```

**Features:**
- Prominent cost estimate card with gold border
- Three review sections with dark cards
- Photo thumbnails in grid
- All information clearly displayed
- Large submit button with checkmark icon

---

## Color Palette

```
Primary Colors:
├─ Background:     #0D0D0D (Very Dark)
├─ Card:           #1A1A1A (Dark Gray)
├─ Gold:           #FFC93C (Primary Action)
├─ White:          #FFFFFF (Text)
├─ Gray:           #9FA5B2 (Secondary Text)
├─ Border:         #2A2A2A (Subtle Lines)
├─ Success:        #4CAF50 (Green)
└─ Error:          #F44336 (Red)

Transparency:
├─ Gold Tint:      rgba(255, 201, 60, 0.1)
└─ Gold Dim:       rgba(255, 201, 60, 0.15)
```

## Typography

```
Font Family: DM Sans

Sizes:
├─ Header Title:   18px Bold
├─ Step Title:     16px Bold
├─ Body Text:      15px Regular
├─ Description:    15px Regular
├─ Labels:         14px Medium
├─ Subtitle:       13px Regular
├─ Small:          12px Regular
└─ Estimate:       28px Bold
```

## Spacing

```
Padding:
├─ Screen Horizontal:  20px
├─ Card Padding:       20px
├─ Section Margin:     24px
├─ Item Gap:           16px
└─ Small Gap:          12px

Border Radius:
├─ Cards:              16px
├─ Buttons:            16px
├─ Inputs:             16px
├─ Small Elements:     12px
└─ Icons:              24px (circle)
```

## Animations

```
Entry Animations:
├─ FadeInDown:     Header, sections
├─ FadeInRight:    Photos in grid
├─ FadeIn:         Step content
└─ Springify:      Bouncy effect

Timing:
├─ Delay:          50-200ms stagger
├─ Duration:       300-500ms
└─ Easing:         Spring physics
```

## Interactive States

```
Buttons:
├─ Default:        Gold background, dark text
├─ Pressed:        Slightly darker gold
├─ Disabled:       50% opacity
└─ Loading:        Spinner replaces text

Cards:
├─ Default:        Dark gray, subtle border
├─ Selected:       Gold border, gold tint
├─ Pressed:        Slight scale down
└─ Hover:          N/A (mobile)

Inputs:
├─ Default:        Dark gray, white text
├─ Focused:        Gold border
├─ Error:          Red border
└─ Success:        Green border
```

## Accessibility

```
Touch Targets:
├─ Minimum:        44x44 points
├─ Buttons:        56px height
├─ Cards:          Full width, adequate height
└─ Icons:          24-32px

Contrast:
├─ Text on Dark:   White (#FFFFFF)
├─ Gold on Dark:   #FFC93C (passes WCAG AA)
├─ Gray on Dark:   #9FA5B2 (passes WCAG AA)
└─ Success:        #4CAF50 (passes WCAG AA)

Labels:
├─ All inputs have labels
├─ Icons have semantic meaning
├─ Buttons have clear text
└─ Error messages are descriptive
```

---

**These descriptions provide a complete visual reference for the service creation screen implementation.**
