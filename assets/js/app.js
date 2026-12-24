/**
 * DizinAtlas – Ana uygulama başlatıcı.
 */

import { initLanguage, setLanguage, getLanguage, t } from './services/language-service.js';
import { createHeader } from './components/header.js';
import { createFooter } from './components/footer.js';
import { createFilePicker } from './components/file-picker.js';
import { createTreeState } from './core/directory-tree.js';
import { createTreeView } from './components/tree-view.js';

const THEME_STORAGE_KEY = 'dizinatlas:theme';

let currentTreeState = null;
let currentTreeView = null;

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

function mountFilePicker() {
  const container = document.getElementById('file-picker-container');
  if (!container) return;

  container.replaceChildren();

  const picker = createFilePicker({
    onTreeReady: handleTreeReady,
    onError: handlePickerError,
  });

  container.append(picker);
}

function handleTreeReady(result) {
  const main = document.querySelector('#app main');
  if (!main) return;

  currentTreeState = createTreeState(result.root);

  const treeHost = document.createElement('div');
  treeHost.id = 'tree-view-container';
  treeHost.className = 'container py-4';

  currentTreeView = createTreeView({
    state: currentTreeState,
    onClear: handleClearTree,
  });

  treeHost.append(currentTreeView.element);

  main.replaceChildren(treeHost);

  if (window.Swal) {
    window.Swal.fire({
      icon: 'success',
      title: 'Klasör tarandı',
      text: `${result.stats.files} dosya, ${result.stats.folders} klasör bulundu.`,
      timer: 2200,
      showConfirmButton: false,
      toast: true,
      position: 'bottom-end',
    });
  }
}

function handleClearTree() {
  currentTreeState = null;
  if (currentTreeView) {
    currentTreeView.destroy();
    currentTreeView = null;
  }

  const main = document.querySelector('#app main');
  if (!main) return;

  main.innerHTML = `
    <section class="welcome">
      <div class="welcome__inner">
        <img src="assets/images/favicon.svg" alt="" class="welcome__logo" aria-hidden="true">
        <h1 class="welcome__title">DizinAtlas</h1>
        <div id="file-picker-container"></div>
      </div>
    </section>
  `;

  mountFilePicker();
}

function handlePickerError(error) {
  const code = error && error.message ? error.message : 'UNKNOWN';
  let message = 'Klasör seçilemedi. Lütfen tekrar deneyin.';

  if (code === 'FILE_SYSTEM_API_UNSUPPORTED') {
    message = 'Tarayıcınız modern klasör seçimini desteklemiyor. Alternatif seçici kullanılacak.';
  } else if (code === 'NO_FOLDER') {
    message = 'Lütfen bir klasör sürükleyip bırakın (dosya değil).';
  } else if (code === 'MULTIPLE_FOLDERS') {
    message = 'Lütfen yalnızca tek bir klasör sürükleyip bırakın.';
  } else if (code === 'EMPTY_DROP') {
    message = 'Sürüklenen içerikte klasör bulunamadı.';
  } else if (code === 'DROP_UNSUPPORTED') {
    message = 'Bu tarayıcı sürükle-bırak klasör okumayı desteklemiyor. "Klasör Seç" butonunu kullanın.';
  }

  console.error('Dosya seçici hatası:', error);

  if (window.Swal) {
    window.Swal.fire({
      icon: 'error',
      title: 'Hata',
      text: message,
      toast: true,
      position: 'bottom-end',
      timer: 3500,
      showConfirmButton: false,
    });
  }
}

async function handleLanguageChange(lang) {
  await setLanguage(lang);
  renderLayout();
}

async function bootstrap() {
  applyInitialTheme();
  await initLanguage();
  renderLayout();
  mountFilePicker();
}

bootstrap().catch((err) => {
  console.error('Uygulama başlatılamadı:', err);
});