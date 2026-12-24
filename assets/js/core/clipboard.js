/**
 * Ağaç yapısını metin ve görsel olarak dışa aktarma.
 * Dosya içerikleri kesinlikle okunmaz; yalnızca isim ve hiyerarşi kullanılır.
 */

import { getVisibleNodes } from './directory-tree.js';

/**
 * Görünür ağacı ASCII/Unicode ağaç metnine dönüştürür.
 * Yapay zekâ araçlarına yapıştırılmaya uygun düz metin üretir.
 */
export function buildAsciiTree(state) {
  const nodes = getVisibleNodes(state);
  if (nodes.length === 0) return '';

  const lines = [];
  const root = nodes[0];
  lines.push(`${root.name}/`);

  const childrenByParent = new Map();
  for (const node of nodes) {
    if (node.parentId === null) continue;
    if (!childrenByParent.has(node.parentId)) {
      childrenByParent.set(node.parentId, []);
    }
    childrenByParent.get(node.parentId).push(node);
  }

  function walk(parentId, prefix) {
    const children = childrenByParent.get(parentId) || [];
    children.forEach((child, index) => {
      const isLast = index === children.length - 1;
      const connector = isLast ? '└── ' : '├── ';
      const suffix = child.type === 'folder' ? '/' : '';
      lines.push(`${prefix}${connector}${child.name}${suffix}`);

      if (child.type === 'folder' && child.expanded) {
        const nextPrefix = prefix + (isLast ? '    ' : '│   ');
        walk(child.id, nextPrefix);
      }
    });
  }

  walk(root.id, '');

  return `${lines.join('\n')}\n\n— Engin ARSLAN - DizinAtlas tarafından oluşturuldu`;
}

/**
 * Metni panoya kopyalar. Clipboard API başarısız olursa
 * geçici textarea ile fallback dener.
 */
export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      /* fallback'e düşülür */
    }
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();

  let success = false;
  try {
    success = document.execCommand('copy');
  } catch (_) {
    success = false;
  }
  textarea.remove();
  return success;
}

/**
 * Görünür ağacı SVG metnine dönüştürür.
 */
export function buildTreeSvg(state) {
  const nodes = getVisibleNodes(state);
  if (nodes.length === 0) return '';

  const rowHeight = 26;
  const paddingX = 24;
  const paddingY = 24;
  const indent = 20;
  const fontSize = 13;
  const fontFamily = 'JetBrains Mono, Consolas, Menlo, monospace';

  const width = 720;
  const footerHeight = 36;
  const height = paddingY * 2 + nodes.length * rowHeight + footerHeight;

  const esc = (str) => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const parts = [];
  parts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`);
  parts.push(`<rect width="${width}" height="${height}" fill="#ffffff"/>`);
  parts.push(`<style>text{font-family:${fontFamily};font-size:${fontSize}px;fill:#0f172a;} .footer{font-family:-apple-system,Segoe UI,Roboto,sans-serif;font-size:11px;fill:#94a3b8;}</style>`);

  nodes.forEach((node, index) => {
    const x = paddingX + node.depth * indent;
    const y = paddingY + index * rowHeight + rowHeight / 2;
    const label = node.type === 'folder' ? `${node.name}/` : node.name;
    const fill = node.type === 'folder' ? '#2563eb' : '#475569';

    parts.push(`<circle cx="${x - 8}" cy="${y}" r="3" fill="${fill}"/>`);
    parts.push(`<text x="${x}" y="${y + 4}" fill="${fill}">${esc(label)}</text>`);
  });

  const footerY = height - 14;
  parts.push(`<text class="footer" x="${width - paddingX}" y="${footerY}" text-anchor="end">Engin ARSLAN - DizinAtlas tarafından oluşturuldu</text>`);

  parts.push('</svg>');
  return parts.join('\n');
}

/**
 * SVG metnini PNG'ye dönüştürüp indirir.
 */
export async function downloadTreeAsPng(state, fileName = 'dizin-atlas-agac.png') {
  const svgText = buildTreeSvg(state);
  if (!svgText) return false;

  return new Promise((resolve) => {
    const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const scale = 2;
      const canvas = document.createElement('canvas');
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.scale(scale, scale);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, img.width, img.height);
      ctx.drawImage(img, 0, 0);

      canvas.toBlob((blob) => {
        URL.revokeObjectURL(url);
        if (!blob) {
          resolve(false);
          return;
        }
        const pngUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = pngUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(pngUrl);
        resolve(true);
      }, 'image/png');
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };

    img.src = url;
  });
}