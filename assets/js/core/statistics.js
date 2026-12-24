/**
 * Ağaç istatistiklerini hesaplar.
 */

export function computeStatistics(state) {
  let fileCount = 0;
  let folderCount = 0;
  let totalBytes = 0;
  const extensionCounts = new Map();

  for (const node of state.nodeMap.values()) {
    if (node.type === 'file') {
      fileCount += 1;
      totalBytes += node.size || 0;

      const dotIndex = node.name.lastIndexOf('.');
      const ext = dotIndex > 0 ? node.name.slice(dotIndex + 1).toLowerCase() : '';
      if (ext) {
        extensionCounts.set(ext, (extensionCounts.get(ext) || 0) + 1);
      }
    } else if (node.parentId !== null) {
      folderCount += 1;
    }
  }

  const topExtensions = Array.from(extensionCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return {
    files: fileCount,
    folders: folderCount,
    bytes: totalBytes,
    topExtensions,
  };
}