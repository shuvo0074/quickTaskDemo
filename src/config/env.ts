// Environment configuration
// For React Native, you may need to use react-native-config or similar
// For now, we'll use a simple approach with process.env

export const ENV = {
  NEWS_API_KEY: process.env.NEWS_API_KEY || '',
  NEWS_API_BASE_URL: process.env.NEWS_API_BASE_URL || 'https://newsapi.org/v2',
};

// Validate required environment variables
export const validateEnv = (): boolean => {
  if (!ENV.NEWS_API_KEY) {
    console.warn(
      'Warning: NEWS_API_KEY is not set. News features may not work properly.',
    );
    return false;
  }
  return true;
};

