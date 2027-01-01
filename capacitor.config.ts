import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.migueliziosop.hardaxvt',
  appName: 'HARDAX VT Intelligence',
  webDir: 'dist',
  android: {
    backgroundColor: '#000000'
  },
  plugins: {
    // Use Capacitor's native HTTP stack on Android/iOS to avoid WebView CORS
    // restrictions when calling the VirusTotal API directly.
    CapacitorHttp: {
      enabled: true
    },
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#000000'
    }
  }
};

export default config;
