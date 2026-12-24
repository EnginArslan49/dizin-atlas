/**
 * Tema yöneticisi.
 * - Varsayılan tema: light
 * - Kullanıcı tercihi localStorage üzerinde saklanır
 * - Sistem teması otomatik algılanmaz; kullanıcı seçimi esastır
 */

import { getItem, setItem } from '../services/storage-service.js';

const THEME_KEY = 'theme';
const DEFAULT_THEME = 'light';
const VALID_THEMES = ['light', 'dark'];

let listeners = [];

export function getStoredTheme() {
  const stored = getItem(THEME_KEY);
  return VALID_THEMES.includes(stored) ? stored : null;
}

export function getCurrentTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  return VALID_THEMES.includes(attr) ? attr : DEFAULT_THEME;
}

export function applyTheme(theme) {
  const safe = VALID_THEMES.includes(theme) ? theme : DEFAULT_THEME;
  document.documentElement.setAttribute('data-theme', safe);

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', safe === 'dark' ? '#0b1120' : '#ffffff');
  }

  listeners.forEach((fn) => {
    try {
      fn(safe);
    } catch (error) {
      console.warn('Tema dinleyicisi hata verdi:', error);
    }
  });

  return safe;
}

export function setTheme(theme) {
  const safe = applyTheme(theme);
  setItem(THEME_KEY, safe);
  return safe;
}

export function toggleTheme() {
  const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
  return setTheme(next);
}

export function initTheme() {
  const stored = getStoredTheme();
  applyTheme(stored || DEFAULT_THEME);
}

export function onThemeChange(callback) {
  if (typeof callback !== 'function') return () => {};
  listeners.push(callback);
  return () => {
    listeners = listeners.filter((fn) => fn !== callback);
  };
}