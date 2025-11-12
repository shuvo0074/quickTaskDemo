# Quick Setup Guide

## Quick Start

**⚠️ First, initialize the native iOS and Android folders:**

```bash
# Run the setup script (easiest way)
./setup.sh

# OR manually initialize (see INITIALIZE.md for details)
```

Then:

1. **Install dependencies** (if not already done by setup script)
   ```bash
   npm install
   ```

2. **Setup environment variables**
   - Create a `.env` file in the root directory
   - Add your News API key:
     ```
     NEWS_API_KEY=your_api_key_here
     NEWS_API_BASE_URL=https://newsapi.org/v2
     ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the app**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   ```

## Environment Variables

Create a `.env` file with the following content:

```
NEWS_API_KEY=your_news_api_key_here
NEWS_API_BASE_URL=https://newsapi.org/v2
```

**Note:** For React Native, you may need to use `react-native-config` or `react-native-dotenv` to properly load environment variables. The current implementation uses `process.env` which works in development but may require additional setup for production builds.

### Alternative: Using react-native-config

If you prefer a more robust solution:

1. Install react-native-config:
   ```bash
   npm install react-native-config
   ```

2. Update `babel.config.js` to include the plugin
3. Update the code to use `Config.NEWS_API_KEY` instead of `process.env.NEWS_API_KEY`

## Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### iOS Pod Issues
```bash
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
```

### Android Build Issues
```bash
cd android
./gradlew clean
cd ..
```

### TypeScript Errors
- Ensure all dependencies are installed
- Check that `tsconfig.json` paths are correct
- Restart your IDE/editor

## Next Steps

1. Get your News API key from [newsapi.org](https://newsapi.org)
2. Add it to your `.env` file
3. Run the app and start managing your tasks!

