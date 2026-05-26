# Artisan Components

This directory contains reusable components for the artisan onboarding flow.

## ProgressIndicator

A visual component that displays progress through a multi-step flow with circles and connecting lines.

### Usage

```tsx
import { ProgressIndicator } from '@/components/artisan';

// In your screen component
<ProgressIndicator currentStep={2} totalSteps={3} />
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `currentStep` | `number` | Yes | The current step number (1-indexed) |
| `totalSteps` | `number` | Yes | Total number of steps in the flow |

### Visual States

- **Current Step**: Yellow border with yellow inner circle
- **Completed Steps**: Fully filled yellow circles with yellow connecting lines
- **Incomplete Steps**: Gray border with gray inner circle and gray connecting lines

### Example

```tsx
// Step 1 of 3 (Skills Selection)
<ProgressIndicator currentStep={1} totalSteps={3} />

// Step 2 of 3 (Document Upload)
<ProgressIndicator currentStep={2} totalSteps={3} />

// Step 3 of 3 (Success)
<ProgressIndicator currentStep={3} totalSteps={3} />
```

### Design

- Uses app's primary color (#FFC93C) for active/completed states
- Uses textSecondary color (#9FA5B2) for inactive states
- Follows the app's design system with consistent spacing
- Responsive and works on all screen sizes

## SkillChip

A selectable chip component for displaying and selecting individual skills in the artisan onboarding flow.

### Usage

```tsx
import { SkillChip } from '@/components/artisan';
import { useState } from 'react';

// In your screen component
const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

const handleSkillPress = (skill: string) => {
  setSelectedSkills(prev =>
    prev.includes(skill)
      ? prev.filter(s => s !== skill)
      : [...prev, skill]
  );
};

<SkillChip
  label="Plumbing"
  selected={selectedSkills.includes('Plumbing')}
  onPress={() => handleSkillPress('Plumbing')}
/>
```

### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `label` | `string` | Yes | The skill name to display |
| `selected` | `boolean` | Yes | Whether the chip is currently selected |
| `onPress` | `() => void` | Yes | Callback function when chip is pressed |

### Visual States

- **Selected**: Yellow background (#FFC93C) with black text
- **Unselected**: Gray background (#9FA5B2) with white text

### Example

```tsx
const skills = ['Plumbing', 'Electrician', 'Carpenter', 'Mechanic'];
const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

const toggleSkill = (skill: string) => {
  setSelectedSkills(prev =>
    prev.includes(skill)
      ? prev.filter(s => s !== skill)
      : [...prev, skill]
  );
};

<View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
  {skills.map(skill => (
    <SkillChip
      key={skill}
      label={skill}
      selected={selectedSkills.includes(skill)}
      onPress={() => toggleSkill(skill)}
    />
  ))}
</View>
```

### Design

- Uses app's primary color (#FFC93C) for selected state
- Uses textSecondary color (#9FA5B2) for unselected state
- Rounded pill shape with full border radius
- Follows the app's design system with consistent spacing and typography
- Dark theme compatible with appropriate text contrast
