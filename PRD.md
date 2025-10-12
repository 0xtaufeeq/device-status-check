# Device Status Detector

A playful tech demonstration that creatively determines device power status with witty logic and beautiful design.

**Experience Qualities**:
1. **Delightful** - Users should smile at the clever logic and smooth interactions
2. **Sophisticated** - Clean, minimal aesthetic that feels premium and polished  
3. **Intuitive** - Instantly understandable with clear visual hierarchy

**Complexity Level**: Micro Tool (single-purpose)
- Simple concept executed with exceptional design and attention to detail

## Essential Features

### Device Detection & Status Display
- **Functionality**: Detects device type (desktop, tablet, mobile) and displays "power status"
- **Purpose**: Create an amusing tech demo that showcases device detection capabilities
- **Trigger**: Page loads automatically
- **Progression**: Page load → Device detection → Animated status reveal → Result display with device icon
- **Success criteria**: Correctly identifies device type and displays appropriate humorous "status"

### Responsive Design Adaptation
- **Functionality**: Layout adapts perfectly across device sizes with appropriate typography scaling
- **Purpose**: Ensure optimal experience regardless of device
- **Trigger**: Screen size change or different device access
- **Progression**: Device detection → Layout calculation → Component positioning → Smooth transitions
- **Success criteria**: Perfect visual harmony on mobile, tablet, and desktop

## Edge Case Handling
- **Unknown Device Types**: Graceful fallback to "Computer" with generic icon
- **Slow Connections**: Immediate basic layout with progressive enhancement
- **JavaScript Disabled**: Static "Your device appears to be on" message

## Design Direction
The design should feel like a premium tech product - clean, minimal, and sophisticated with subtle playful elements that don't compromise the elegant aesthetic.

## Color Selection
Complementary (opposite colors) - Using a refined dark background with bright accent for high contrast and modern appeal.

- **Primary Color**: Deep charcoal `oklch(0.15 0.005 240)` - Professional, tech-forward foundation
- **Secondary Colors**: Soft gray `oklch(0.25 0.002 240)` for cards and elevated surfaces  
- **Accent Color**: Electric green `oklch(0.7 0.15 140)` - Represents "power on" status and key interactions
- **Foreground/Background Pairings**: 
  - Background (Deep Charcoal): Light gray text `oklch(0.9 0.01 240)` - Ratio 12.1:1 ✓
  - Card (Soft Gray): White text `oklch(0.98 0.005 240)` - Ratio 14.2:1 ✓  
  - Accent (Electric Green): Dark text `oklch(0.2 0.01 240)` - Ratio 8.1:1 ✓

## Font Selection
Inter font family conveys modern tech sophistication with excellent readability across all device sizes.

- **Typographic Hierarchy**: 
  - H1 (Main Status): Inter Bold/48px/tight letter spacing
  - H2 (Device Type): Inter Medium/24px/normal spacing
  - Body (Details): Inter Regular/16px/relaxed spacing
  - Caption (Subtext): Inter Regular/14px/wide letter spacing

## Animations
Subtle, purposeful animations that enhance the tech demo feeling without being distracting - focus on smooth state transitions and delightful micro-interactions.

- **Purposeful Meaning**: Smooth reveal animations communicate the "detection process" while power status changes feel responsive
- **Hierarchy of Movement**: Primary focus on status reveal, secondary on device icon animations

## Component Selection
- **Components**: Card for main display area, Button for any interactions, Badge for device type indicator
- **Customizations**: Custom device icons using Phosphor icons, custom status indicator with pulsing animation
- **States**: Hover effects on interactive elements, smooth loading states during "detection"
- **Icon Selection**: Device-specific icons (Monitor, DeviceMobile, DeviceTablet) from Phosphor
- **Spacing**: Consistent 8px base unit using Tailwind's spacing scale (p-2, p-4, p-8, p-16)
- **Mobile**: Single column layout with larger touch targets, optimized typography scaling from desktop to mobile