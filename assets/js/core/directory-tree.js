/**
 * Ağaç verisini düzleştirilmiş düğüm listesine dönüştürür.
 * Görüntüleme katmanı bu listeyi kullanarak lazy rendering yapar.
 */

export function createTreeState(root) {
  const nodeMap = new Map();
  let nextId = 1;

  function register(node, depth, parentId) {
    const id = `n${nextId++}`;
    const item = {
      id,
      name: node.name,
      type: node.type,
      path: node.path,
      size: node.size || 0,
      depth,
      parentId,
      childrenIds: [],
      expanded: depth < 1,
    };
    nodeMap.set(id, item);

    if (node.type === 'folder' && Array.isArray(node.children)) {
      for (const child of node.children) {
        const childId = register(child, depth + 1, id);
        item.childrenIds.push(childId);
      }
    }

    return id;
  }

  const rootId = register(root, 0, null);

  return {
    rootId,
    nodeMap,
    rootName: root.name,
    stats: {
      files: 0,
      folders: 0,
      bytes: 0,
    },
  };
}

export function toggleNode(state, id) {
  const node = state.nodeMap.get(id);
  if (!node || node.type !== 'folder') return false;
  node.expanded = !node.expanded;
  return true;
}

export function setAllExpanded(state, expanded) {
  for (const node of state.nodeMap.values()) {
    if (node.type === 'folder') node.expanded = expanded;
  }
}

export function getVisibleNodes(state) {
  const result = [];

  function walk(id) {
    const node = state.nodeMap.get(id);
    if (!node) return;
    result.push(node);
    if (node.type === 'folder' && node.expanded) {
      for (const childId of node.childrenIds) {
        walk(childId);
      }
    }
  }

  if (state.rootId) walk(state.rootId);
  return result;
}

/**
 * Seçilen klasörün istatistiklerini (dosya, klasör, boyut) hesaplar.
 */
export function calculateStats(node) {
  const stats = { files: 0, folders: 0, bytes: 0 };

  function walk(n) {
    if (!n) return;
    if (n.type === 'file') {
      stats.files += 1;
      stats.bytes += n.size || 0;
    } else {
      stats.folders += 1;
      if (Array.isArray(n.children)) n.children.forEach(walk);
    }
  }

  walk(node);
  return stats;
}