/**
 * Navigasyon bileşeni.
 * Sayfa bağlantılarını ve aktif durumu yönetir.
 */

export const NAV_ITEMS = [
  { id: 'home', href: 'index.html', key: 'nav.home' },
  { id: 'how-to-use', href: 'how-to-use.html', key: 'nav.howToUse' },
  { id: 'faq', href: 'faq.html', key: 'nav.faq' },
  { id: 'privacy', href: 'privacy.html', key: 'nav.privacy' },
  { id: 'about', href: 'about.html', key: 'nav.about' },
];

export function getActivePageId() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const match = NAV_ITEMS.find((item) => item.href === path);
  return match ? match.id : 'home';
}