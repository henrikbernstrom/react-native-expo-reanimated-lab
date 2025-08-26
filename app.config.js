// app.config.js
// Dynamic Expo config using environment variables
module.exports = ({ config }) => {
  const APP_NAME = process.env.APP_NAME || 'Tone Lab';
  const APP_SLUG = process.env.APP_SLUG || 'tone-lab';
  const VERSION = process.env.APP_VERSION || '0.1.0';

  return {
    name: APP_NAME,
    slug: APP_SLUG,
    version: VERSION,
    scheme: 'tone-lab',
    orientation: 'portrait',
    icon: './assets/icon.png',
    userInterfaceStyle: 'automatic',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#000000',
    },
    ios: {
      supportsTablet: true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#000000',
      },
    },
    web: {
      bundler: 'metro',
      output: 'single',
    },
    extra: {
      env: process.env.NODE_ENV || 'development',
      apiBaseUrl: process.env.API_BASE_URL || '',
    },
    experiments: {
      typedRoutes: true,
    },
  };
};
