/**
 * localStorage için güvenli sarmalayıcı.
 * Gizli mod veya katı gizlilik ayarlarında oluşan hataları yutar;
 * uygulama temel işlevlerini kaybetmeden çalışmaya devam eder.
 */

const PREFIX = 'dizinatlas:';

export function getItem(key, fallback = null) {
  try {
    const value = window.localStorage.getItem(PREFIX + key);
    return value === null ? fallback : value;
  } catch (_) {
    return fallback;
  }
}

export function setItem(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, String(value));
    return true;
  } catch (_) {
    return false;
  }
}

export function removeItem(key) {
  try {
    window.localStorage.removeItem(PREFIX + key);
    return true;
  } catch (_) {
    return false;
  }
}