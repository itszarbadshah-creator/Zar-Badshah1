import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.zarbadshah.app',
  appName: 'Zarbadshah',
  webDir: 'dist',
  backgroundColor: '#1B0716',
  android: {
    backgroundColor: '#1B0716'
  },
  ios: {
    backgroundColor: '#1B0716',
    contentInset: 'automatic'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#1B0716',
      showSpinner: false,
      androidScaleType: 'CENTER_CROP'
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#1B0716'
    }
  }
};

export default config;
