/**
 * Dosya ve klasör ağacı görünümü.
 * Arama, filtre, genişletme/daraltma, kopyalama ve görsel indirme.
 */

import { createEl, svgIcon } from '../utils/dom.js';
import { toggleNode, setAllExpanded, getVisibleNodes } from '../core/directory-tree.js';
import { filterTree, getVisibleNodesFiltered } from '../core/search.js';
import { buildAsciiTree, copyText, downloadTreeAsPng } from '../core/clipboard.js';
import { computeStatistics } from '../core/statistics.js';
import { formatBytes, formatNumber } from '../utils/helpers.js';

const COMMON_EXTENSIONS = [
  { value: '', label: 'Tüm dosyalar' },
  { value: 'js', label: '.js' },
  { value: 'html', label: '.html' },
  { value: 'css', label: '.css' },
  { value: 'json', label: '.json' },
  { value: 'md', label: '.md' },
  { value: 'svg', label: '.svg' },
  { value: 'png', label: '.png' },
  { value: 'jpg', label: '.jpg' },
  { value: 'ts', label: '.ts' },
  { value: 'cs', label: '.cs' },
];

function showToast(icon, title) {
  if (window.Swal) {
    window.Swal.fire({
      icon,
      title,
      toast: true,
      position: 'bottom-end',
      timer: 2200,
      showConfirmButton: false,
    });
  }
}

export function createTreeView({ state, onClear }) {
  const wrapper = createEl('div', { className: 'tree-view' });

  const toolbar = createEl('div', { className: 'tree-toolbar' });
  const toolbarLeft = createEl('div', { className: 'tree-toolbar__group' });
  const toolbarRight = createEl('div', { className: 'tree-toolbar__group tree-toolbar__group--actions' });

  const searchWrap = createEl('div', { className: 'tree-search' });
  const searchInput = createEl('input', {
    className: 'form-control form-control-sm tree-search__input',
    attrs: {
      type: 'search',
      placeholder: 'Dosya veya klasör ara...',
      'aria-label': 'Ağaçta ara',
    },
  });

  const extSelect = createEl('select', {
    className: 'form-select form-select-sm tree-search__select',
    attrs: { 'aria-label': 'Uzantıya göre filtrele' },
  });

  COMMON_EXTENSIONS.forEach((ext) => {
    extSelect.append(createEl('option', {
      text: ext.label,
      attrs: { value: ext.value },
    }));
  });

  searchWrap.append(searchInput, extSelect);

  const expandAllBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-secondary',
    attrs: { type: 'button', title: 'Tümünü Genişlet' },
  });
  expandAllBtn.append(svgIcon('chevronDown', 14), createEl('span', { text: 'Genişlet' }));

  const collapseAllBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-secondary',
    attrs: { type: 'button', title: 'Tümünü Daralt' },
  });
  collapseAllBtn.append(svgIcon('chevronRight', 14), createEl('span', { text: 'Daralt' }));

  const copyBtn = createEl('button', {
    className: 'btn btn-sm btn-primary',
    attrs: { type: 'button', title: 'Ağaç Yapısını Kopyala' },
  });
  copyBtn.append(svgIcon('copy', 14), createEl('span', { text: 'Ağacı Kopyala' }));

  const downloadBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-primary',
    attrs: { type: 'button', title: 'Görsel Olarak İndir (PNG)' },
  });
  downloadBtn.append(svgIcon('download', 14), createEl('span', { text: 'PNG İndir' }));

  const clearBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-danger',
    attrs: { type: 'button', title: 'Ağacı Temizle' },
  });
  clearBtn.append(createEl('span', { text: 'Temizle' }));

  toolbarLeft.append(searchWrap);
  toolbarRight.append(expandAllBtn, collapseAllBtn, copyBtn, downloadBtn, clearBtn);
  toolbar.append(toolbarLeft, toolbarRight);

  const statsBar = createEl('div', { className: 'tree-stats' });
  const extBar = createEl('div', { className: 'tree-stats tree-stats--extensions' });

  const treeContainer = createEl('div', {
    className: 'tree-container',
    attrs: { role: 'tree', 'aria-label': 'Dosya ve klasör ağacı' },
  });

  const emptyState = createEl('div', {
    className: 'tree-empty',
    text: 'Eşleşen dosya veya klasör bulunamadı.',
  });
  emptyState.hidden = true;

  wrapper.append(toolbar, statsBar, extBar, treeContainer, emptyState);

  let filterResult = null;

  function applyFilter() {
    filterResult = filterTree(state, searchInput.value, extSelect.value);
    render();
  }

  searchInput.addEventListener('input', applyFilter);
  extSelect.addEventListener('change', applyFilter);

  expandAllBtn.addEventListener('click', () => {
    setAllExpanded(state, true);
    if (filterResult) filterResult = null;
    render();
  });

  collapseAllBtn.addEventListener('click', () => {
    setAllExpanded(state, false);
    if (filterResult) filterResult = null;
    render();
  });

  copyBtn.addEventListener('click', async () => {
    const text = buildAsciiTree(state);
    const ok = await copyText(text);
    showToast(ok ? 'success' : 'error', ok ? 'Ağaç yapısı kopyalandı.' : 'Panoya kopyalanamadı.');
  });

  downloadBtn.addEventListener('click', async () => {
    const safeName = state.rootName.replace(/[^\w\-]+/g, '-').toLowerCase() || 'dizin';
    const ok = await downloadTreeAsPng(state, `${safeName}-agac.png`);
    showToast(ok ? 'success' : 'error', ok ? 'PNG görseli indirildi.' : 'Görsel oluşturulamadı.');
  });

  clearBtn.addEventListener('click', () => {
    if (typeof onClear === 'function') onClear();
  });

  function renderStats(visibleCount) {
    const stats = computeStatistics(state);

    statsBar.replaceChildren(
      createEl('span', { className: 'tree-stats__item', text: `${formatNumber(stats.files)} dosya` }),
      createEl('span', { className: 'tree-stats__item', text: `${formatNumber(stats.folders)} klasör` }),
      createEl('span', { className: 'tree-stats__item', text: formatBytes(stats.bytes) }),
      createEl('span', { className: 'tree-stats__item tree-stats__item--path', text: state.rootName }),
    );

    if (filterResult && visibleCount !== undefined) {
      statsBar.append(createEl('span', {
        className: 'tree-stats__item tree-stats__item--filter',
        text: `${visibleCount} sonuç gösteriliyor`,
      }));
    }

    extBar.replaceChildren();
    if (stats.topExtensions.length > 0) {
      const label = createEl('span', {
        className: 'tree-stats__label',
        text: 'En sık uzantılar:',
      });
      extBar.append(label);
      stats.topExtensions.forEach(([ext, count]) => {
        extBar.append(createEl('span', {
          className: 'tree-stats__badge',
          text: `.${ext} (${count})`,
        }));
      });
    } else {
      extBar.hidden = true;
    }
  }

  function renderRow(node) {
    const row = createEl('div', {
      className: `tree-row tree-row--${node.type}`,
      attrs: { role: 'treeitem', 'aria-level': String(node.depth + 1) },
      dataset: { id: node.id },
    });

    row.style.setProperty('--tree-depth', String(node.depth));

    if (node.type === 'folder') {
      const isExpanded = filterResult
        ? filterResult.expandedIds.has(node.id)
        : node.expanded;

      const toggle = createEl('button', {
        className: 'tree-row__toggle',
        attrs: {
          type: 'button',
          'aria-label': isExpanded ? 'Daralt' : 'Genişlet',
          'aria-expanded': isExpanded ? 'true' : 'false',
        },
      });
      toggle.append(svgIcon(isExpanded ? 'chevronDown' : 'chevronRight', 14));
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleNode(state, node.id);
        if (filterResult) filterResult = null;
        render();
      });
      row.append(toggle);
    } else {
      row.append(createEl('span', { className: 'tree-row__toggle tree-row__toggle--empty' }));
    }

    const icon = createEl('span', { className: 'tree-row__icon' });
    const isFolderExpanded = filterResult
      ? filterResult.expandedIds.has(node.id)
      : node.expanded;
    icon.append(svgIcon(
      node.type === 'folder' ? (isFolderExpanded ? 'folderOpen' : 'folder') : 'file',
      16,
    ));
    row.append(icon);

    row.append(createEl('span', {
      className: 'tree-row__name',
      text: node.name,
    }));

    if (node.type === 'file' && node.size) {
      row.append(createEl('span', {
        className: 'tree-row__size',
        text: formatBytes(node.size),
      }));
    }

    return row;
  }

  function render() {
    const visible = filterResult
      ? getVisibleNodesFiltered(state, filterResult)
      : getVisibleNodes(state);

    const fragment = document.createDocumentFragment();
    for (const node of visible) {
      fragment.append(renderRow(node));
    }
    treeContainer.replaceChildren(fragment);

    const hasFilter = Boolean((searchInput.value || '').trim() || extSelect.value);
    emptyState.hidden = !(hasFilter && visible.length === 0);
    treeContainer.hidden = hasFilter && visible.length === 0;

    renderStats(hasFilter ? visible.length : undefined);
  }

  render();

  return {
    element: wrapper,
    render,
    destroy() {
      wrapper.remove();
    },
  };
}