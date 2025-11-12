# QuickTask App

A modern task management mobile application built with React Native, TypeScript, and Redux Toolkit. Features task management with reminders, news feed integration, and a beautiful dark/light theme.

## Features

### Task Management
- ✅ Add, view, edit, and delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Local persistence using AsyncStorage
- ✅ Set reminders with push notifications
- ✅ Beautiful task list with completed/pending sections

### News Feed
- ✅ Integrated News API (newsapi.org)
- ✅ Display news articles in a scrollable list
- ✅ Pull-to-refresh functionality
- ✅ Article images and details
- ✅ Error handling and loading states

### Navigation
- ✅ Bottom Tab Navigation (Tasks, News, Profile)
- ✅ Stack Navigation for task details
- ✅ Smooth transitions between screens
- ✅ Type-safe navigation with TypeScript

### UI/UX
- ✅ Reusable TypeScript components (Button, Input, Card)
- ✅ Loading states and error handling
- ✅ Empty states for no data
- ✅ Dark/Light theme toggle
- ✅ Performance optimized with useMemo and useCallback

## Tech Stack

- **React Native** 0.73.2
- **TypeScript** 5.3.3
- **Redux Toolkit** 2.0.1
- **React Navigation** 6.1.9 (Stack + Bottom Tabs)
- **AsyncStorage** 1.21.0
- **Notifee** 7.8.2 (Notifications)
- **React Native Paper** 5.11.3 (UI Components)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **React Native CLI**: `npm install -g react-native-cli`
- **Xcode** (for iOS development on macOS)
- **Android Studio** (for Android development)
- **Java Development Kit (JDK)** 11 or higher

## Installation

**⚠️ Important:** This project contains the source code, but you need to initialize the native iOS and Android folders first.

### Quick Setup (Recommended)

Run the setup script to automatically initialize the native folders:

```bash
./setup.sh
```

### Manual Setup

If you prefer to set up manually:

1. **Initialize native folders**
   ```bash
   # Create a temporary React Native project
   npx react-native init QuickTaskTemp --template react-native-template-typescript
   
   # Copy native folders to your project
   cp -r QuickTaskTemp/ios .
   cp -r QuickTaskTemp/android .
   
   # Clean up
   rm -rf QuickTaskTemp
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

For detailed instructions, see [INITIALIZE.md](./INITIALIZE.md).

4. **Setup environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   touch .env
   ```
   
   Add your News API key to `.env`:
   ```
   NEWS_API_KEY=your_news_api_key_here
   NEWS_API_BASE_URL=https://newsapi.org/v2
   ```

   **Get your News API key:**
   - Visit [https://newsapi.org](https://newsapi.org)
   - Sign up for a free account
   - Copy your API key from the dashboard

   **Note:** For React Native, environment variables may require additional setup. The app uses `process.env` which works in development. For production builds, consider using `react-native-config` (see SETUP.md for details).

## Running the Project

### iOS

1. **Start Metro bundler**
   ```bash
   npm start
   # or
   yarn start
   ```

2. **Run on iOS Simulator**
   ```bash
   npm run ios
   # or
   yarn ios
   ```

3. **Run on iOS Device**
   - Open `ios/QuickTask.xcworkspace` in Xcode
   - Select your device
   - Click Run

### Android

1. **Start Metro bundler**
   ```bash
   npm start
   # or
   yarn start
   ```

2. **Run on Android Emulator**
   ```bash
   npm run android
   # or
   yarn android
   ```

   **Note:** Make sure you have an Android emulator running or a device connected via USB with USB debugging enabled.

## Project Structure

```
QuickTask/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── TaskItem.tsx
│   │   ├── NewsItem.tsx
│   │   ├── EmptyState.tsx
│   │   └── LoadingSpinner.tsx
│   ├── screens/             # Screen components
│   │   ├── TasksScreen.tsx
│   │   ├── NewsScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── TaskDetailScreen.tsx
│   │   ├── AddTaskScreen.tsx
│   │   └── EditTaskScreen.tsx
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── store/               # Redux store and slices
│   │   ├── index.ts
│   │   ├── hooks.ts
│   │   └── slices/
│   │       ├── tasks.slice.ts
│   │       ├── news.slice.ts
│   │       └── theme.slice.ts
│   ├── services/            # API and service layers
│   │   ├── storage.service.ts
│   │   ├── news.service.ts
│   │   └── notification.service.ts
│   ├── theme/               # Theme configuration
│   │   ├── colors.ts
│   │   └── index.ts
│   ├── types/               # TypeScript type definitions
│   │   └── index.ts
│   └── utils/               # Utility functions
│       └── date.utils.ts
├── App.tsx                  # Main app component
├── index.js                 # Entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Key Features Implementation

### State Management (Redux Toolkit)
- **Tasks Slice**: Manages task CRUD operations with AsyncStorage persistence
- **News Slice**: Handles news API calls and state
- **Theme Slice**: Manages dark/light theme preference

### Performance Optimizations
- **useMemo**: Used for filtering and computed values
- **useCallback**: Used for event handlers to prevent unnecessary re-renders
- **React.memo**: Applied to all reusable components
- **Optimized FlatList**: Proper keyExtractor and renderItem memoization

### Navigation
- Type-safe navigation with TypeScript interfaces
- Stack navigator for task detail/edit screens
- Bottom tab navigator for main app sections

### Notifications
- Notifee integration for scheduled reminders
- Android notification channels
- iOS notification permissions

## API Setup

### News API
1. Sign up at [https://newsapi.org](https://newsapi.org)
2. Get your free API key (500 requests/day)
3. Add it to your `.env` file
4. The app will automatically use it for fetching news

## Troubleshooting

### Common Issues

1. **Metro bundler cache issues**
   ```bash
   npm start -- --reset-cache
   ```

2. **iOS build issues**
   ```bash
   cd ios && pod install && cd ..
   ```

3. **Android build issues**
   - Clean build: `cd android && ./gradlew clean && cd ..`
   - Check Android SDK and build tools versions

4. **TypeScript errors**
   ```bash
   npm run lint
   ```

5. **Module resolution errors**
   - Ensure babel.config.js has module-resolver plugin configured
   - Restart Metro bundler

## Development

### Code Style
- TypeScript strict mode enabled
- ESLint configured
- Prettier for code formatting

### Testing
```bash
npm test
```

## Build for Production

### iOS
```bash
cd ios
xcodebuild -workspace QuickTask.xcworkspace -scheme QuickTask -configuration Release
```

### Android
```bash
cd android
./gradlew assembleRelease
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Screenshots

See the `screenshots/` folder for app screenshots.

## Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ using React Native and TypeScript**

