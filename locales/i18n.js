import ReactNative from 'react-native';
import I18n from 'react-native-i18n';
// import {I18nManager} from 'react-native';

// Import all locales
import en from './en.json';
import ur from './ur.json';

import { getValue } from '../utilities/storageWrapper.js';

// Should the app fallback to English if user locale doesn't exists
I18n.fallbacks = true;

// Define the supported translations
I18n.translations = {
  en,
  ur
};

const currentLocale = I18n.currentLocale();

// Is it a RTL language?
export function isRTL() {
  const currentLocale = I18n.currentLocale();
  return currentLocale.indexOf('ur') === 0;
}

// Allow RTL alignment in RTL languages
// ReactNative.I18nManager.allowRTL(isRTL);
ReactNative.I18nManager.allowRTL(I18n.locale in I18n.translations);

// The method we'll use instead of a regular string
export function strings(name, params = {}) {
  return I18n.t(name, params);
};

I18n.start = ReactNative.I18nManager.isRTL ? 'right' : 'left';
I18n.end = ReactNative.I18nManager.isRTL ? 'left' : 'right';

export default I18n;