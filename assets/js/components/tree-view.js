/**
 * Dosya ve klasör ağacı görünümü.
 */

import { createEl, svgIcon } from '../utils/dom.js';
import { t } from '../services/language-service.js';
import { toggleNode, setAllExpanded, getVisibleNodes } from '../core/directory-tree.js';
import { filterTree, getVisibleNodesFiltered } from '../core/search.js';
import { buildAsciiTree, copyText, downloadTreeAsPng } from '../core/clipboard.js';
import { computeStatistics } from '../core/statistics.js';
import { formatBytes, formatNumber } from '../utils/helpers.js';
import { showSuccess, showError } from './notifications.js';

const COMMON_EXTENSION_VALUES = ['js', 'html', 'css', 'json', 'md', 'svg', 'png', 'jpg', 'ts', 'cs'];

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
      placeholder: t('tree.searchPlaceholder'),
      'aria-label': t('tree.searchAriaLabel'),
    },
  });

  const extSelect = createEl('select', {
    className: 'form-select form-select-sm tree-search__select',
    attrs: { 'aria-label': t('tree.extFilterAriaLabel') },
  });

  extSelect.append(createEl('option', {
    text: t('tree.allFiles'),
    attrs: { value: '' },
  }));
  COMMON_EXTENSION_VALUES.forEach((ext) => {
    extSelect.append(createEl('option', {
      text: `.${ext}`,
      attrs: { value: ext },
    }));
  });

  searchWrap.append(searchInput, extSelect);

  const expandAllBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-secondary',
    attrs: { type: 'button', title: t('tree.expandAllTitle') },
  });
  expandAllBtn.append(svgIcon('chevronDown', 14), createEl('span', { text: t('tree.expandAll') }));

  const collapseAllBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-secondary',
    attrs: { type: 'button', title: t('tree.collapseAllTitle') },
  });
  collapseAllBtn.append(svgIcon('chevronRight', 14), createEl('span', { text: t('tree.collapseAll') }));

  const copyBtn = createEl('button', {
    className: 'btn btn-sm btn-primary',
    attrs: { type: 'button', title: t('tree.copyTreeTitle') },
  });
  copyBtn.append(svgIcon('copy', 14), createEl('span', { text: t('tree.copyTree') }));

  const downloadBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-primary',
    attrs: { type: 'button', title: t('tree.downloadPngTitle') },
  });
  downloadBtn.append(svgIcon('download', 14), createEl('span', { text: t('tree.downloadPng') }));

  const clearBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-danger',
    attrs: { type: 'button', title: t('tree.clearTitle') },
  });
  clearBtn.append(createEl('span', { text: t('tree.clear') }));

  toolbarLeft.append(searchWrap);
  toolbarRight.append(expandAllBtn, collapseAllBtn, copyBtn, downloadBtn, clearBtn);
  toolbar.append(toolbarLeft, toolbarRight);

  const statsBar = createEl('div', { className: 'tree-stats' });
  const extBar = createEl('div', { className: 'tree-stats tree-stats--extensions' });

  const treeContainer = createEl('div', {
    className: 'tree-container',
    attrs: { role: 'tree', 'aria-label': t('tree.ariaLabel') },
  });

  const emptyState = createEl('div', {
    className: 'tree-empty',
    text: t('tree.noResults'),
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
    if (ok) showSuccess(t('messages.copySuccess'));
    else showError(t('messages.errorTitle'), t('messages.copyError'));
  });

  downloadBtn.addEventListener('click', async () => {
    const safeName = state.rootName.replace(/[^\w\-]+/g, '-').toLowerCase() || 'dizin';
    const ok = await downloadTreeAsPng(state, `${safeName}-agac.png`);
    if (ok) showSuccess(t('messages.pngSuccess'));
    else showError(t('messages.errorTitle'), t('messages.pngError'));
  });

  clearBtn.addEventListener('click', () => {
    if (typeof onClear === 'function') onClear();
  });

  function renderStats(visibleCount) {
    const stats = computeStatistics(state);

    statsBar.replaceChildren(
      createEl('span', {
        className: 'tree-stats__item',
        text: t('tree.filesCount', { count: formatNumber(stats.files) }),
      }),
      createEl('span', {
        className: 'tree-stats__item',
        text: t('tree.foldersCount', { count: formatNumber(stats.folders) }),
      }),
      createEl('span', { className: 'tree-stats__item', text: formatBytes(stats.bytes) }),
      createEl('span', { className: 'tree-stats__item tree-stats__item--path', text: state.rootName }),
    );

    if (filterResult && visibleCount !== undefined) {
      statsBar.append(createEl('span', {
        className: 'tree-stats__item tree-stats__item--filter',
        text: t('tree.resultsCount', { count: visibleCount }),
      }));
    }

    extBar.replaceChildren();
    if (stats.topExtensions.length > 0) {
      extBar.append(createEl('span', {
        className: 'tree-stats__label',
        text: t('tree.topExtensions'),
      }));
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
          'aria-label': isExpanded ? t('tree.collapse') : t('tree.expand'),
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

    const MAX_VISIBLE_RENDER = 5000;

  function render() {
    let visible = filterResult
      ? getVisibleNodesFiltered(state, filterResult)
      : getVisibleNodes(state);

    let truncated = false;
    if (visible.length > MAX_VISIBLE_RENDER) {
      visible = visible.slice(0, MAX_VISIBLE_RENDER);
      truncated = true;
    }

    const fragment = document.createDocumentFragment();
    for (const node of visible) {
      fragment.append(renderRow(node));
    }
    treeContainer.replaceChildren(fragment);

    if (truncated) {
      const note = createEl('div', {
        className: 'tree-truncated',
        text: `İlk ${MAX_VISIBLE_RENDER} öğe gösteriliyor. Daha fazlası için arama veya filtre kullanın.`,
      });
      treeContainer.append(note);
    }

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