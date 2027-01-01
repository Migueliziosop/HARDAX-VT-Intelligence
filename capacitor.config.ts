import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.migueliziosop.hardaxvt',
  appName: 'HARDAX VT Intelligence',
  webDir: 'dist',
  android: {
    backgroundColor: '#000000'
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      backgroundColor: '#000000'
    }
  }
};

export default config;
