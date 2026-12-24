/**
 * Ağaç üzerinde arama ve filtreleme mantığı.
 * Eşleşen düğümler ve onların üst klasörleri görünür kalır.
 */

export function filterTree(state, query, extension) {
  const normalizedQuery = (query || '').trim().toLowerCase();
  const normalizedExt = (extension || '').trim().toLowerCase().replace(/^\./, '');

  if (!normalizedQuery && !normalizedExt) {
    return null;
  }

  const visibleIds = new Set();
  const expandedIds = new Set();

  function matches(node) {
    const name = node.name.toLowerCase();
    let queryOk = true;
    let extOk = true;

    if (normalizedQuery) {
      queryOk = name.includes(normalizedQuery);
    }

    if (normalizedExt) {
      if (node.type === 'folder') {
        extOk = name.includes(normalizedExt);
      } else {
        const dotIndex = name.lastIndexOf('.');
        const fileExt = dotIndex >= 0 ? name.slice(dotIndex + 1) : '';
        extOk = fileExt === normalizedExt;
      }
    }

    return queryOk && extOk;
  }

  function walk(id) {
    const node = state.nodeMap.get(id);
    if (!node) return false;

    let hasMatchingDescendant = false;

    if (node.type === 'folder' && Array.isArray(node.childrenIds)) {
      for (const childId of node.childrenIds) {
        if (walk(childId)) {
          hasMatchingDescendant = true;
        }
      }
    }

    const isMatch = matches(node);
    const isVisible = isMatch || hasMatchingDescendant;

    if (isVisible) {
      visibleIds.add(id);
      if (node.parentId) {
        expandedIds.add(node.parentId);
      }
    }

    return isVisible;
  }

  if (state.rootId) walk(state.rootId);

  return { visibleIds, expandedIds };
}

export function getVisibleNodesFiltered(state, filterResult) {
  const result = [];

  function walk(id) {
    const node = state.nodeMap.get(id);
    if (!node) return;

    if (filterResult && !filterResult.visibleIds.has(id)) return;

    result.push(node);

    if (node.type === 'folder') {
      const shouldExpand = filterResult
        ? filterResult.expandedIds.has(id)
        : node.expanded;

      if (shouldExpand) {
        for (const childId of node.childrenIds) {
          walk(childId);
        }
      }
    }
  }

  if (state.rootId) walk(state.rootId);
  return result;
}