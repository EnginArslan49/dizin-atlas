/**
 * Dosya ve klasör ağacı görünümü.
 * Arama, uzantı filtresi, genişletme/daraltma ve lazy rendering.
 */

import { createEl, svgIcon } from '../utils/dom.js';
import { toggleNode, setAllExpanded, getVisibleNodes } from '../core/directory-tree.js';
import { filterTree, getVisibleNodesFiltered } from '../core/search.js';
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

export function createTreeView({ state, onClear }) {
  const wrapper = createEl('div', { className: 'tree-view' });

  const toolbar = createEl('div', { className: 'tree-toolbar' });
  const toolbarLeft = createEl('div', { className: 'tree-toolbar__group' });
  const toolbarRight = createEl('div', { className: 'tree-toolbar__group' });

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
    const opt = createEl('option', {
      text: ext.label,
      attrs: { value: ext.value },
    });
    extSelect.append(opt);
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

  const clearBtn = createEl('button', {
    className: 'btn btn-sm btn-outline-danger',
    attrs: { type: 'button', title: 'Ağacı Temizle' },
  });
  clearBtn.append(createEl('span', { text: 'Temizle' }));

  toolbarLeft.append(searchWrap);
  toolbarRight.append(expandAllBtn, collapseAllBtn, clearBtn);
  toolbar.append(toolbarLeft, toolbarRight);

  const statsBar = createEl('div', { className: 'tree-stats' });
  const treeContainer = createEl('div', {
    className: 'tree-container',
    attrs: { role: 'tree', 'aria-label': 'Dosya ve klasör ağacı' },
  });

  const emptyState = createEl('div', {
    className: 'tree-empty',
    text: 'Eşleşen dosya veya klasör bulunamadı.',
  });
  emptyState.hidden = true;

  wrapper.append(toolbar, statsBar, treeContainer, emptyState);

  let filterResult = null;

  function applyFilter() {
    filterResult = filterTree(state, searchInput.value, extSelect.value);
    render();
  }

  searchInput.addEventListener('input', applyFilter);
  extSelect.addEventListener('change', applyFilter);

  expandAllBtn.addEventListener('click', () => {
    setAllExpanded(state, true);
    applyFilter();
  });

  collapseAllBtn.addEventListener('click', () => {
    setAllExpanded(state, false);
    applyFilter();
  });

  clearBtn.addEventListener('click', () => {
    if (typeof onClear === 'function') onClear();
  });

  function updateStats(visibleCount) {
    let fileCount = 0;
    let folderCount = 0;
    let totalBytes = 0;

    for (const node of state.nodeMap.values()) {
      if (node.type === 'file') {
        fileCount += 1;
        totalBytes += node.size || 0;
      } else if (node.parentId !== null) {
        folderCount += 1;
      }
    }

    statsBar.replaceChildren(
      createEl('span', { className: 'tree-stats__item', text: `${formatNumber(fileCount)} dosya` }),
      createEl('span', { className: 'tree-stats__item', text: `${formatNumber(folderCount)} klasör` }),
      createEl('span', { className: 'tree-stats__item', text: formatBytes(totalBytes) }),
      createEl('span', { className: 'tree-stats__item tree-stats__item--path', text: state.rootName }),
    );

    if (filterResult && visibleCount !== undefined) {
      statsBar.append(createEl('span', {
        className: 'tree-stats__item tree-stats__item--filter',
        text: `${visibleCount} sonuç gösteriliyor`,
      }));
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

    const name = createEl('span', {
      className: 'tree-row__name',
      text: node.name,
    });
    row.append(name);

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

    updateStats(hasFilter ? visible.length : undefined);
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