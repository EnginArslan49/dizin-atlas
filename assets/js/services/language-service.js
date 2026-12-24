/**
 * Dil servisi.
 * JSON dosyalarından çeviri yükler, tarayıcı dili ve
 * localStorage tercihini dikkate alır.
 * Eksik anahtarlar için güvenli fallback sağlar.
 */

const LANG_STORAGE_KEY = 'dizinatlas:lang';
const DEFAULT_LANG = 'tr';
const SUPPORTED = ['tr', 'en'];

let translations = {};
let fallbackTranslations = {};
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
  fallbackTranslations = await loadTranslations(DEFAULT_LANG);
  document.documentElement.setAttribute('lang', currentLang);
  return currentLang;
}

export async function setLanguage(lang) {
  if (!SUPPORTED.includes(lang)) return currentLang;
  currentLang = lang;
  translations = await loadTranslations(lang);
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (_) {}
  return currentLang;
}

export function getLanguage() {
  return currentLang;
}

/**
 * Anahtarı çözer ve {param} yer tutucularını değiştirir.
 * Çeviri bulunamazsa varsayılan dile, o da yoksa anahtara döner.
 */
export function t(key, params = {}) {
  const resolved = resolveKey(translations, key)
    ?? resolveKey(fallbackTranslations, key)
    ?? key;

  if (typeof resolved !== 'string') return key;

  return resolved.replace(/\{(\w+)\}/g, (_, name) => {
    if (params && Object.prototype.hasOwnProperty.call(params, name)) {
      return String(params[name]);
    }
    return `{${name}}`;
  });
}

function resolveKey(source, key) {
  if (!source) return undefined;
  const parts = key.split('.');
  let value = source;
  for (const part of parts) {
    if (value && typeof value === 'object' && part in value) {
      value = value[part];
    } else {
      return undefined;
    }
  }
  return typeof value === 'string' ? value : undefined;
}