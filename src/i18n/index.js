import i18n from 'i18next'
import { initReactI18next } from "react-i18next"
import LanguageDetector from 'i18next-browser-languagedetector'

import uz from '../locales/uz/translation.json'
import ru from '../locales/ru/translation.json'

i18n
.use(LanguageDetector)
.use(initReactI18next)
.init({
    resources: {
        uz: {
            translation: uz
        },
        ru: {
            translation: ru
        }
    },
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false
    },
    detection: {
        order: ['localStorage', 'navigator', 'htmlTag'],
        caches: ['localStorage']
    }
})