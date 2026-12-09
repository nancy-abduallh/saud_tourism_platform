import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.satourism.app',
  appName: 'SA للسياحة',
  webDir: 'capacitor-www',
  backgroundColor: '#060D1F',
  server: {
    url: 'https://saudtourism.ksaplatforms.com',
    cleartext: false,
    errorPath: 'offline.html',
    allowNavigation: [
      'saudtourism.ksaplatforms.com',
      '*.saudtourism.ksaplatforms.com',
      'ksaplatforms.com',
      '*.ksaplatforms.com',
    ],
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2200,
      launchAutoHide: true,
      backgroundColor: '#060D1F',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#060D1F',
      overlaysWebView: true,
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
  },
  android: {
    backgroundColor: '#060D1F',
    allowMixedContent: false,
    captureInput: true,
  },
  ios: {
    backgroundColor: '#060D1F',
    contentInset: 'automatic',
    preferredContentMode: 'mobile',
  },
};

export default config;
