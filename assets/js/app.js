/**
 * DizinAtlas – Ana uygulama başlatıcı.
 */

import { initLanguage, setLanguage, getLanguage, t } from './services/language-service.js';
import { initTheme } from './core/theme.js';
import { createHeader } from './components/header.js';
import { createFooter } from './components/footer.js';
import { createFilePicker } from './components/file-picker.js';
import { createTreeState } from './core/directory-tree.js';
import { createTreeView } from './components/tree-view.js';
import { mountDeveloperMessage } from './components/developer-message.js';
import { mountBackToTop } from './components/back-to-top.js';
import { showSuccess, showError } from './components/notifications.js';
import {
  renderAboutPage,
  renderHowToUsePage,
  renderPrivacyPage,
  renderFaqPage,
} from './components/page-content.js';
import { applyPageSeo } from './services/seo-service.js';

let currentTreeState = null;
let currentTreeView = null;

function getPageId() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path.replace('.html', '');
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

function renderStaticPage() {
  const main = document.querySelector('#app main');
  if (!main) return;

  const pageId = getPageId();

  switch (pageId) {
    case 'about':
      main.replaceChildren(renderAboutPage({ t }));
      break;
    case 'how-to-use':
      main.replaceChildren(renderHowToUsePage({ t }));
      break;
    case 'privacy':
      main.replaceChildren(renderPrivacyPage({ t }));
      break;
    case 'faq':
      main.replaceChildren(renderFaqPage({ t }));
      break;
    default:
      mountFilePicker();
  }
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

  showSuccess(
    t('messages.scanSuccessTitle'),
    t('messages.scanSuccessText', {
      files: result.stats.files,
      folders: result.stats.folders,
    }),
  );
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
  let message = t('messages.folderSelectError');

  if (code === 'FILE_SYSTEM_API_UNSUPPORTED') {
    message = t('messages.fileSystemUnsupported');
  } else if (code === 'NO_FOLDER') {
    message = t('messages.noFolderDropped');
  } else if (code === 'MULTIPLE_FOLDERS') {
    message = t('messages.multipleFoldersDropped');
  } else if (code === 'EMPTY_DROP') {
    message = t('messages.emptyDrop');
  } else if (code === 'DROP_UNSUPPORTED') {
    message = t('messages.dropUnsupported');
  }

  console.error('Dosya seçici hatası:', error);
  showError(t('messages.errorTitle'), message);
}

async function handleLanguageChange(lang) {
  await setLanguage(lang);

  const pageId = getPageId();
  const isHome = !pageId || pageId === 'index';
  const isTreeMode = isHome && Boolean(currentTreeState);

  renderLayout();
  applyPageSeo();

  if (isTreeMode && currentTreeView) {
    const treeHost = document.getElementById('tree-view-container');
    if (treeHost) {
      currentTreeView.destroy();
      currentTreeView = createTreeView({
        state: currentTreeState,
        onClear: handleClearTree,
      });
      treeHost.replaceChildren(currentTreeView.element);
    }
    return;
  }

  if (isHome) {
    mountFilePicker();
  } else {
    renderStaticPage();
  }
}

async function bootstrap() {
  initTheme();
  await initLanguage();
  renderLayout();
  renderStaticPage();
  applyPageSeo();
  mountDeveloperMessage();
  mountBackToTop();
}

bootstrap().catch((err) => {
  console.error('Uygulama başlatılamadı:', err);
});