#!/bin/bash

# QuickTask React Native Project Setup Script
# This script initializes the iOS and Android native folders

set -e

echo "🚀 QuickTask Setup Script"
echo "=========================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Check if ios/ and android/ folders already exist
if [ -d "ios" ] && [ -d "android" ]; then
    echo "✅ iOS and Android folders already exist!"
    echo "Skipping initialization..."
    exit 0
fi

echo "📦 Creating temporary React Native project..."
TEMP_DIR="QuickTaskTemp_$(date +%s)"

# Initialize a temporary React Native project
# TypeScript is default in RN 0.71+, so no template needed
npx @react-native-community/cli init "$TEMP_DIR" --skip-install --version 0.73.2

if [ ! -d "$TEMP_DIR/ios" ] || [ ! -d "$TEMP_DIR/android" ]; then
    echo "❌ Error: Failed to create native folders"
    rm -rf "$TEMP_DIR"
    exit 1
fi

echo "📁 Copying native folders..."
cp -r "$TEMP_DIR/ios" .
cp -r "$TEMP_DIR/android" .

# Copy additional files if they exist
[ -f "$TEMP_DIR/.watchmanconfig" ] && cp "$TEMP_DIR/.watchmanconfig" . || true
[ -f "$TEMP_DIR/.prettierrc.js" ] && [ ! -f ".prettierrc.js" ] && cp "$TEMP_DIR/.prettierrc.js" . || true

echo "🧹 Cleaning up..."
rm -rf "$TEMP_DIR"

echo "📦 Installing dependencies..."
npm install

# Install iOS pods if on macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    if [ -d "ios" ]; then
        echo "🍎 Installing iOS pods..."
        cd ios && pod install && cd ..
    fi
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Create a .env file with your NEWS_API_KEY"
echo "2. Run: npm run ios (for iOS)"
echo "3. Run: npm run android (for Android)"
echo ""

