/**
 * Klasör seçme ve sürükle-bırak arayüz bileşeni.
 * Buton + drag-drop alanı oluşturur; tarama sonucunu
 * üst katmana callback ile iletir.
 */

import { createEl, svgIcon } from '../utils/dom.js';
import {
  isFileSystemAccessSupported,
  pickDirectory,
  scanDirectoryHandle,
  scanFileList,
  scanDroppedEntries,
} from '../core/file-system.js';

export function createFilePicker({ onTreeReady, onError, onProgress }) {
  const wrapper = createEl('div', { className: 'file-picker' });

  const dropZone = createEl('div', {
    className: 'drop-zone',
    attrs: {
      role: 'button',
      tabindex: '0',
      'aria-label': 'Klasör seçmek için tıklayın veya sürükleyip bırakın',
    },
  });

  const iconWrap = createEl('div', { className: 'drop-zone__icon' });
  iconWrap.append(svgIcon('folderPlus', 32));

  const title = createEl('h2', {
    className: 'drop-zone__title',
    text: 'Klasör seçin veya buraya sürükleyin',
  });

  const subtitle = createEl('p', {
    className: 'drop-zone__subtitle',
    text: 'Dosyalarınız cihazınızdan çıkmaz, içerikler okunmaz.',
  });

  const button = createEl('button', {
    className: 'btn btn-primary',
    attrs: { type: 'button' },
  });
  button.append(svgIcon('folder', 18), createEl('span', { text: 'Klasör Seç' }));

  dropZone.append(iconWrap, title, subtitle, button);

  const fallbackInput = createEl('input', {
    attrs: {
      type: 'file',
      webkitdirectory: 'true',
      directory: 'true',
      multiple: 'true',
      hidden: 'true',
    },
  });

  wrapper.append(dropZone, fallbackInput);

  let busy = false;

  async function startBusy() {
    if (busy) return false;
    busy = true;
    dropZone.classList.add('is-busy');
    return true;
  }

  function stopBusy() {
    busy = false;
    dropZone.classList.remove('is-busy');
  }

  async function handleButtonClick() {
    if (!isFileSystemAccessSupported()) {
      fallbackInput.value = '';
      fallbackInput.click();
      return;
    }

    try {
      const handle = await pickDirectory();
      if (!handle) return;

      const started = await startBusy();
      if (!started) return;

      const result = await scanDirectoryHandle(handle, { onProgress });
      stopBusy();

      if (typeof onTreeReady === 'function') onTreeReady(result);
    } catch (error) {
      stopBusy();
      if (typeof onError === 'function') onError(error);
    }
  }

  button.addEventListener('click', (e) => {
    e.stopPropagation();
    handleButtonClick();
  });

  dropZone.addEventListener('click', handleButtonClick);

  dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleButtonClick();
    }
  });

  fallbackInput.addEventListener('change', () => {
    const files = fallbackInput.files;
    if (!files || files.length === 0) return;

    const result = scanFileList(files);
    if (typeof onTreeReady === 'function') onTreeReady(result);
  });

  ['dragenter', 'dragover'].forEach((evt) => {
    wrapper.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropZone.classList.add('is-dragover');
    });
  });

  ['dragleave', 'drop'].forEach((evt) => {
    wrapper.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (evt === 'dragleave' && wrapper.contains(e.relatedTarget)) return;
      dropZone.classList.remove('is-dragover');
    });
  });

  wrapper.addEventListener('drop', async (e) => {
    const items = e.dataTransfer && e.dataTransfer.items;
    if (!items || items.length === 0) {
      if (typeof onError === 'function') onError(new Error('EMPTY_DROP'));
      return;
    }

    const entries = [];
    for (const item of items) {
      const entry = typeof item.webkitGetAsEntry === 'function'
        ? item.webkitGetAsEntry()
        : null;
      if (entry) entries.push(entry);
    }

    if (entries.length === 0) {
      if (typeof onError === 'function') onError(new Error('DROP_UNSUPPORTED'));
      return;
    }

    const started = await startBusy();
    if (!started) return;

    try {
      const result = await scanDroppedEntries(entries);
      stopBusy();
      if (result.error) {
        if (typeof onError === 'function') onError(new Error(result.error));
        return;
      }
      if (typeof onTreeReady === 'function') onTreeReady(result);
    } catch (error) {
      stopBusy();
      if (typeof onError === 'function') onError(error);
    }
  });

  return wrapper;
}