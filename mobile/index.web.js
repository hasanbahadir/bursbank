import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Web-specific polyfills
if (typeof window !== 'undefined') {
  // Console logging for web
  window.__DEV__ = true;
  
  // Polyfill for React Native Web
  if (!window.navigator.userAgent) {
    window.navigator.userAgent = 'ReactNativeWeb';
  }
}

AppRegistry.registerComponent(appName, () => App);
AppRegistry.runApplication(appName, {
  rootTag: document.getElementById('root'),
});