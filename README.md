# Forever - Marriage-Minded Dating App

A modern, sophisticated React Native dating app designed for people serious about finding lasting love.

## Overview

**Forever** balances warmth with sophistication, creating a mature and intentional dating experience. Unlike typical swipe apps, Forever focuses on authentic connections and meaningful conversations for those ready to build something real.

## Design Philosophy

### Visual Identity

**Color Palette:**
- **Primary**: Deep rose gold (#9D6B6B) and muted burgundy (#7A3B3B) - representing commitment and romance
- **Secondary**: Soft cream (#F5F1ED) and warm beige (#E8DDD0) - conveying comfort and home
- **Accents**: Sage green (#A8B8A5) for growth and dusty blue (#8FA3B0) for trust

**Typography:**
- **Headers**: Playfair Display (modern serif for elegance and timelessness)
- **Body**: Inter (clean sans-serif for readability and approachability)

**UI Principles:**
- Rounded corners throughout
- Generous white space (breathing room)
- Clean, minimal aesthetic
- Smooth animations and transitions
- Warm, encouraging copy tone

## Key Features

### 1. Thoughtful Onboarding
- Warm, reassuring splash screen
- Clean phone login with OTP verification
- Gentle micro-interactions (pulse animations, smooth transitions)

### 2. Deep Profile Creation
Unlike surface-level dating apps, profiles include:
- **Life Vision Board**: "In 5 years, I see myself..."
- **Deal-Breakers & Must-Haves**: Religion, kids, location flexibility, lifestyle
- **Values Check**: Select top 5 core values
- **Love Languages**: How they give and receive love
- **Real Questions**:
  - "What does a successful marriage look like to you?"
  - "How do you handle conflict?"
  - "What's your timeline for settling down?"
  - "Describe your ideal Sunday morning together"

### 3. Bumble-Style Discovery Feed
- Large, full-screen profile cards
- Swipeable card stack with smooth animations
- Intention badges prominently displayed:
  - "Engaged within 1 year"
  - "Exploring for life partner"
  - "Ready when right person comes"
- Swipe gestures with visual feedback
- "Super like" feature with special notification

### 4. Match Celebration
- Beautiful match animation with confetti/sparkles
- Encouraging message to start a conversation
- Quick access to chat

### 5. Meaningful Chat Interface
- Clean message bubbles (Bumble-style)
- **Conversation Starters**: Auto-suggested thoughtful questions
- **Milestone Markers**: After 10 messages, prompt to take conversation to a call
- **Ice-breaker Games**: "Would you rather..." tailored to relationships

### 6. Special Features
- **Date Ideas Hub**: Curated meaningful first date suggestions organized by category (Cozy, Active, Cultural, Meaningful)
- **Success Stories Feed**: Real couples who met on the app
- **Matches List**: View all your connections with unread indicators

## Tech Stack

- **Framework**: React Native (Expo)
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Animations**: React Native Reanimated, Animated API
- **Gestures**: React Native Gesture Handler
- **UI Components**: Custom component library with consistent theming
- **Fonts**: Expo Google Fonts (Playfair Display + Inter)
- **Haptics**: Expo Haptics for satisfying feedback

## Project Structure

```
datetomarry/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.js
│   │   ├── Input.js
│   │   ├── Badge.js
│   │   └── index.js
│   ├── screens/             # App screens
│   │   ├── SplashScreen.js
│   │   ├── OnboardingScreen.js
│   │   ├── PhoneLoginScreen.js
│   │   ├── OTPVerificationScreen.js
│   │   ├── ProfileCreationScreen.js
│   │   ├── DiscoveryScreen.js
│   │   ├── MatchScreen.js
│   │   ├── ChatScreen.js
│   │   ├── MatchesScreen.js
│   │   ├── ProfileScreen.js
│   │   ├── DateIdeasScreen.js
│   │   └── index.js
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.js
│   ├── theme/               # Design system
│   │   ├── colors.js
│   │   ├── typography.js
│   │   ├── spacing.js
│   │   └── index.js
│   ├── constants/           # App constants and data
│   │   └── index.js
│   └── utils/               # Utility functions
├── assets/                  # Images, fonts, etc.
├── App.js                   # Root component
└── package.json
```

## Getting Started

### Prerequisites
- Node.js (v14 or newer)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your mobile device (for testing)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your device:
   - Scan the QR code with Expo Go (Android)
   - Scan with Camera app (iOS)

Or run on simulators:
```bash
npm run ios      # iOS Simulator (macOS only)
npm run android  # Android Emulator
npm run web      # Web browser
```

## UI/UX Highlights

### Animations & Micro-Interactions
- **Splash screen**: Fade in + scale animation
- **Onboarding**: Horizontal scroll with animated pagination dots
- **OTP Input**: Auto-focus with gentle pulse animation
- **Card swipe**: Smooth rotation and translation with "LIKE"/"PASS" overlays
- **Match screen**: Celebration animation with floating hearts
- **Haptic feedback**: Throughout the app for tactile satisfaction

### Thoughtful Empty States
- Encouraging messages when you're out of profiles
- Helpful prompts for starting conversations
- Weekly reflection check-ins

### Accessibility
- High contrast colors for readability
- Clear, descriptive labels
- Generous touch targets (minimum 44x44pt)

## Design Inspiration

Think: **Sunday morning coffee shop meets elegant dinner party**
- Cozy but intentional
- Playful but mature
- Hopeful but grounded

## Future Enhancements

- [ ] Relationship Readiness Score quiz
- [ ] In-app voice/video calling
- [ ] Photo verification
- [ ] Advanced filters and preferences
- [ ] Success stories feed with user submissions
- [ ] Weekly reflection prompts
- [ ] Dark mode with warm palette
- [ ] Push notifications for matches and messages
- [ ] Profile photo upload with prompts
- [ ] Location-based matching

## Contributing

This is a demonstration project showcasing modern React Native development with a focus on UX and thoughtful design.

## License

MIT

---

**Built with ♥ for those seeking Forever**
