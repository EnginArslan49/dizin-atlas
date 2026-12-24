/**
 * DizinAtlas – Ana uygulama başlatıcı.
 */

import { initLanguage, setLanguage, getLanguage, t } from './services/language-service.js';
import { createHeader } from './components/header.js';
import { createFooter } from './components/footer.js';

const THEME_STORAGE_KEY = 'dizinatlas:theme';

function applyInitialTheme() {
  let stored = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch (_) {}
  const theme = stored === 'dark' || stored === 'light' ? stored : 'light';
  document.documentElement.setAttribute('data-theme', theme);
}

function renderLayout() {
  const root = document.getElementById('app');
  if (!root) return;

  root.querySelectorAll('.app-header, .app-footer').forEach((el) => el.remove());

  const header = createHeader({
    t,
    currentLang: getLanguage(),
    onLangChange: handleLanguageChange,
  });

  const footer = createFooter({ t });

  root.prepend(header);
  root.append(footer);
}

async function handleLanguageChange(lang) {
  await setLanguage(lang);
  renderLayout();
}

async function bootstrap() {
  applyInitialTheme();
  await initLanguage();
  renderLayout();
}

bootstrap().catch((err) => {
  console.error('Uygulama başlatılamadı:', err);
});