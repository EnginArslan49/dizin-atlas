/**
 * Yerel dosya sistemi erişimi.
 *
 * - File System Access API destekleniyorsa showDirectoryPicker() kullanılır.
 * - Desteklenmeyen tarayıcılarda input[webkitdirectory] alternatifi kullanılır.
 * - Sürükle-bırak ile gelen DirectoryEntry / FileList işlenir.
 * - Dosya içerikleri asla okunmaz; yalnızca isim ve boyut bilgisi alınır.
 */

const MAX_DEPTH = 64;

export function isFileSystemAccessSupported() {
  return typeof window.showDirectoryPicker === 'function';
}

/**
 * Kullanıcının klasör seçmesini sağlar.
 * İptal edilirse null döner.
 */
export async function pickDirectory() {
  if (!isFileSystemAccessSupported()) {
    throw new Error('FILE_SYSTEM_API_UNSUPPORTED');
  }

  try {
    const handle = await window.showDirectoryPicker({
      mode: 'read',
      id: 'dizin-atlas-folder',
    });
    return handle;
  } catch (error) {
    if (error && error.name === 'AbortError') return null;
    throw error;
  }
}

/**
 * File System Access API handle'ından ağaç verisi üretir.
 * Salt okunur; dosya içeriği okunmaz.
 */
export async function scanDirectoryHandle(handle, { onProgress } = {}) {
  const stats = { files: 0, folders: 0, bytes: 0 };

  const root = {
    name: handle.name,
    type: 'folder',
    path: handle.name,
    children: [],
    size: 0,
  };

  await walkHandle(handle, root, stats, 0, onProgress);

  return {
    root,
    stats,
    source: 'fs-access',
  };
}

async function walkHandle(handle, parentNode, stats, depth, onProgress) {
  if (depth > MAX_DEPTH) {
    console.warn('Maksimum klasör derinliği aşıldı:', parentNode.path);
    return;
  }

  const entries = [];

  try {
    for await (const [name, childHandle] of handle.entries()) {
      entries.push({ name, handle: childHandle });
    }
  } catch (error) {
    console.warn('Klasör okunamadı:', parentNode.path, error);
    return;
  }

  for (const { name, handle: childHandle } of entries) {
    if (childHandle.kind === 'directory') {
      stats.folders += 1;
      const folderNode = {
        name,
        type: 'folder',
        path: `${parentNode.path}/${name}`,
        children: [],
        size: 0,
      };
      parentNode.children.push(folderNode);
      if (onProgress) onProgress(stats, folderNode.path);
      await walkHandle(childHandle, folderNode, stats, depth + 1, onProgress);
    } else {
      let size = 0;
      try {
        const file = await childHandle.getFile();
        size = file.size;
      } catch (_) {
        /* Erişilemeyen dosyalar 0 boyutla eklenir. */
      }
      stats.files += 1;
      stats.bytes += size;

      parentNode.children.push({
        name,
        type: 'file',
        path: `${parentNode.path}/${name}`,
        size,
      });

      if (onProgress) onProgress(stats, `${parentNode.path}/${name}`);
    }
  }
}

/**
 * input[webkitdirectory] ile seçilen FileList'i ağaç verisine dönüştürür.
 */
export function scanFileList(fileList) {
  const stats = { files: 0, folders: 0, bytes: 0 };
  const rootName = extractRootName(fileList);

  const root = {
    name: rootName,
    type: 'folder',
    path: rootName,
    children: [],
    size: 0,
  };

  const folderMap = new Map();
  folderMap.set(root.path, root);

  for (const file of fileList) {
    const relPath = file.webkitRelativePath || file.name;
    const parts = relPath.split('/').filter(Boolean);

    if (parts.length === 0) continue;

    let parentPath = rootName;
    let parentNode = root;

    for (let i = 1; i < parts.length - 1; i += 1) {
      const name = parts[i];
      const currentPath = `${parentPath}/${name}`;

      if (!folderMap.has(currentPath)) {
        const folderNode = {
          name,
          type: 'folder',
          path: currentPath,
          children: [],
          size: 0,
        };
        folderMap.set(currentPath, folderNode);
        parentNode.children.push(folderNode);
        stats.folders += 1;
      }

      parentNode = folderMap.get(currentPath);
      parentPath = currentPath;
    }

    const fileName = parts[parts.length - 1];
    const filePath = `${parentPath}/${fileName}`;

    parentNode.children.push({
      name: fileName,
      type: 'file',
      path: filePath,
      size: file.size || 0,
    });

    stats.files += 1;
    stats.bytes += file.size || 0;
  }

  sortTree(root);
  return { root, stats, source: 'webkitdirectory' };
}

function extractRootName(fileList) {
  if (!fileList || fileList.length === 0) return 'Klasör';
  const first = fileList[0].webkitRelativePath || '';
  const firstPart = first.split('/').filter(Boolean)[0];
  return firstPart || 'Klasör';
}

/**
 * Sürükle-bırak ile bırakılan öğeleri ağaç verisine dönüştürür.
 * FileSystemEntry API'si kullanılır; desteklenmiyorsa null döner.
 */
export async function scanDroppedEntries(entries) {
  const stats = { files: 0, folders: 0, bytes: 0 };

  const folderEntries = [];
  for (const entry of entries) {
    if (entry.isDirectory) {
      folderEntries.push(entry);
    }
  }

  if (folderEntries.length === 0) {
    return { error: 'NO_FOLDER' };
  }

  if (folderEntries.length > 1) {
    return { error: 'MULTIPLE_FOLDERS' };
  }

  const entry = folderEntries[0];
  const root = {
    name: entry.name,
    type: 'folder',
    path: entry.name,
    children: [],
    size: 0,
  };

  await walkEntry(entry, root, stats, 0);

  sortTree(root);
  return { root, stats, source: 'drag-drop' };
}

function walkEntry(entry, parentNode, stats, depth) {
  if (depth > MAX_DEPTH) {
    console.warn('Maksimum klasör derinliği aşıldı:', parentNode.path);
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    if (entry.isFile) {
      entry.file(
        (file) => {
          stats.files += 1;
          stats.bytes += file.size || 0;
          parentNode.children.push({
            name: entry.name,
            type: 'file',
            path: `${parentNode.path}/${entry.name}`,
            size: file.size || 0,
          });
          resolve();
        },
        () => resolve(),
      );
      return;
    }

    if (entry.isDirectory) {
      const reader = entry.createReader();
      const allEntries = [];

      const readBatch = () => {
        reader.readEntries(
          async (batch) => {
            if (batch.length === 0) {
              const results = await Promise.all(
                allEntries.map((child) => {
                  if (child.isDirectory) {
                    stats.folders += 1;
                    const folderNode = {
                      name: child.name,
                      type: 'folder',
                      path: `${parentNode.path}/${child.name}`,
                      children: [],
                      size: 0,
                    };
                    parentNode.children.push(folderNode);
                    return walkEntry(child, folderNode, stats, depth + 1);
                  }
                  return walkEntry(child, parentNode, stats, depth + 1);
                }),
              );
              void results;
              resolve();
              return;
            }
            allEntries.push(...batch);
            readBatch();
          },
          () => resolve(),
        );
      };

      readBatch();
      return;
    }

    resolve();
  });
}

/**
 * Ağaç düğümlerini klasör önce, alfabetik sıralar.
 */
function sortTree(node) {
  if (!node || !Array.isArray(node.children)) return;

  node.children.sort((a, b) => {
    if (a.type !== b.type) return a.type === 'folder' ? -1 : 1;
    return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
  });

  for (const child of node.children) {
    if (child.type === 'folder') sortTree(child);
  }
}

/**
 * Tarama sonrası toplam boyutları hesaplar.
 */
export function computeFolderSizes(node) {
  if (!node) return 0;

  if (node.type === 'file') {
    return node.size || 0;
  }

  let total = 0;
  for (const child of node.children) {
    total += computeFolderSizes(child);
  }
  node.size = total;
  return total;
}