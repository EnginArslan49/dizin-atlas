/**
 * Dil servisi.
 * JSON dosyalarından çeviri yükler, tarayıcı dili ve
 * localStorage tercihini dikkate alır.
 */

const LANG_STORAGE_KEY = 'dizinatlas:lang';
const DEFAULT_LANG = 'tr';
const SUPPORTED = ['tr', 'en'];

let translations = {};
let currentLang = DEFAULT_LANG;

async function loadTranslations(lang) {
  const res = await fetch(`locales/${lang}.json`);
  if (!res.ok) throw new Error(`Dil dosyası yüklenemedi: ${lang}`);
  return res.json();
}

function resolveInitialLang() {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && SUPPORTED.includes(stored)) return stored;
  } catch (_) {
    /* localStorage erişilemezse tarayıcı diline bakılır. */
  }
  const nav = (navigator.language || 'tr').slice(0, 2).toLowerCase();
  return SUPPORTED.includes(nav) ? nav : DEFAULT_LANG;
}

export async function initLanguage() {
  currentLang = resolveInitialLang();
  translations = await loadTranslations(currentLang);
  document.documentElement.setAttribute('lang', currentLang);
  return currentLang;
}

export async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return currentLang;
  currentLang = lang;
  translations = await loadTranslations(lang);
  document.documentElement.setAttribute('lang', lang);
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (_) {}
  return currentLang;
}

export function getLanguage() {
  return currentLang;
}

export function t(key, fallback = '') {
  const parts = key.split('.');
  let value = translations;
  for (const part of parts) {
    if (value && typeof value === 'object' && part in value) {
      value = value[part];
    } else {
      return fallback || key;
    }
  }
  return typeof value === 'string' ? value : (fallback || key);
}