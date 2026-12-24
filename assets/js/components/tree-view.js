/**
 * Dosya ve klasör ağacı görünümü.
 *
 * - Klasörleri genişletme/daraltma
 * - Tümünü genişletme/daraltma
 * - Ağaç temizleme ve yeni klasör seçme
 * - Lazy rendering: yalnızca görünür düğümler DOM'a eklenir
 */

import { createEl, svgIcon } from '../utils/dom.js';
import { toggleNode, setAllExpanded, getVisibleNodes } from '../core/directory-tree.js';
import { formatBytes, formatNumber } from '../utils/helpers.js';

export function createTreeView({
  state,
  onClear,
  onStatsChange,
}) {
  const wrapper = createEl('div', { className: 'tree-view' });

  const toolbar = createEl('div', { className: 'tree-toolbar' });
  const toolbarLeft = createEl('div', { className: 'tree-toolbar__group' });
  const toolbarRight = createEl('div', { className: 'tree-toolbar__group' });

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

  toolbarLeft.append(expandAllBtn, collapseAllBtn);
  toolbarRight.append(clearBtn);
  toolbar.append(toolbarLeft, toolbarRight);

  const statsBar = createEl('div', { className: 'tree-stats' });
  const treeContainer = createEl('div', {
    className: 'tree-container',
    attrs: { role: 'tree', 'aria-label': 'Dosya ve klasör ağacı' },
  });

  wrapper.append(toolbar, statsBar, treeContainer);

  expandAllBtn.addEventListener('click', () => {
    setAllExpanded(state, true);
    render();
  });

  collapseAllBtn.addEventListener('click', () => {
    setAllExpanded(state, false);
    render();
  });

  clearBtn.addEventListener('click', () => {
    if (typeof onClear === 'function') onClear();
  });

  function updateStats() {
    const nodes = getVisibleNodes(state);
    let fileCount = 0;
    let folderCount = 0;
    for (const node of state.nodeMap.values()) {
      if (node.type === 'file') fileCount += 1;
      else if (node.parentId !== null) folderCount += 1;
    }

    const totalBytes = Array.from(state.nodeMap.values())
      .filter((n) => n.type === 'file')
      .reduce((sum, n) => sum + (n.size || 0), 0);

    statsBar.replaceChildren(
      createEl('span', { className: 'tree-stats__item', text: `${formatNumber(fileCount)} dosya` }),
      createEl('span', { className: 'tree-stats__item', text: `${formatNumber(folderCount)} klasör` }),
      createEl('span', { className: 'tree-stats__item', text: formatBytes(totalBytes) }),
      createEl('span', { className: 'tree-stats__item tree-stats__item--path', text: state.rootName }),
    );

    if (typeof onStatsChange === 'function') {
      onStatsChange({ files: fileCount, folders: folderCount, bytes: totalBytes });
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
      const toggle = createEl('button', {
        className: 'tree-row__toggle',
        attrs: {
          type: 'button',
          'aria-label': node.expanded ? 'Daralt' : 'Genişlet',
          'aria-expanded': node.expanded ? 'true' : 'false',
        },
      });
      toggle.append(svgIcon(node.expanded ? 'chevronDown' : 'chevronRight', 14));
      toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleNode(state, node.id);
        render();
      });
      row.append(toggle);
    } else {
      row.append(createEl('span', { className: 'tree-row__toggle tree-row__toggle--empty' }));
    }

    const icon = createEl('span', { className: 'tree-row__icon' });
    icon.append(svgIcon(node.type === 'folder' ? (node.expanded ? 'folderOpen' : 'folder') : 'file', 16));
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
    const visible = getVisibleNodes(state);
    const fragment = document.createDocumentFragment();
    for (const node of visible) {
      fragment.append(renderRow(node));
    }
    treeContainer.replaceChildren(fragment);
    updateStats();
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