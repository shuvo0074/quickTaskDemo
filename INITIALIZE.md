# Project Initialization Guide

This project contains the source code for a React Native app. To run it, you need to initialize the native iOS and Android folders.

## Option 1: Initialize in Current Directory (Recommended)

If you're in the QuickTask directory and want to initialize it here:

```bash
# Make sure you're in the QuickTask directory
cd /path/to/QuickTask

# Initialize React Native project (this will create ios/ and android/ folders)
npx react-native init QuickTaskTemp --template react-native-template-typescript

# Copy the native folders to your project
cp -r QuickTaskTemp/ios .
cp -r QuickTaskTemp/android .
cp QuickTaskTemp/.watchmanconfig . 2>/dev/null || true

# Clean up
rm -rf QuickTaskTemp

# Install dependencies
npm install

# Install iOS pods (macOS only)
cd ios && pod install && cd ..
```

## Option 2: Start Fresh (Alternative)

If you prefer to start with a fresh React Native project:

```bash
# Create a new React Native project
npx react-native init QuickTask --template react-native-template-typescript

# Copy all source files from this repository
# Copy the following:
# - src/ folder
# - App.tsx
# - package.json (merge dependencies)
# - tsconfig.json
# - babel.config.js
# - All other config files

# Then install dependencies
npm install
cd ios && pod install && cd ..
```

## Option 3: Use the Setup Script

Run the initialization script:

```bash
chmod +x setup.sh
./setup.sh
```

## Verification

After initialization, you should have:
- ✅ `ios/` folder with Xcode project
- ✅ `android/` folder with Android project
- ✅ All source files in `src/`
- ✅ All configuration files

Then you can run:
```bash
npm run ios      # for iOS
npm run android  # for Android
```

