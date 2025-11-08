import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      brand: 'SVKB AND ASSOCIATES',
      home: 'Home',
      services: 'Services',
      about: 'About',
      resources: 'Resources',
      appointment: 'Appointment',
      contact: 'Contact'
    }
  },
  mr: {
    translation: {
      brand: 'एसव्हीकेबी अँड असोसिएट्स',
      home: 'मुख्यपृष्ठ',
      services: 'सेवा',
      about: 'माहिती',
      resources: 'संसाधने',
      appointment: 'अपॉइंटमेंट',
      contact: 'संपर्क'
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;


