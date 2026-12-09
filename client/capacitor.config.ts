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
      // DARK = light icons for a dark background
      style: 'DARK',
      backgroundColor: '#060D1F',
      // Android insets are handled natively in MainActivity.java
      overlaysWebView: false,
    },
    // Insets are handled by MainActivity.java (Android), so the plugin must not add them too
    SystemBars: {
      insetsHandling: 'disable',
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
    // 'never' = the web view is full-screen, so env(safe-area-inset-*) returns real values.
    // 'automatic' pushes content down natively and makes env() return 0.
    contentInset: 'never',
    preferredContentMode: 'mobile',
  },
};

export default config;