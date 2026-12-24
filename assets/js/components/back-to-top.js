/**
 * Sağ altta görünen şeffaf "Sayfa başına dön" butonu.
 * 320px'den fazla kaydırıldığında görünür olur.
 */

import { createEl, svgIcon } from '../utils/dom.js';
import { t } from '../services/language-service.js';

const SHOW_AFTER = 320;

export function mountBackToTop() {
  const btn = createEl('button', {
    className: 'back-to-top',
    attrs: {
      type: 'button',
      'aria-label': t('backToTop.ariaLabel'),
      title: t('backToTop.ariaLabel'),
    },
  });
  btn.append(svgIcon('arrowUp', 20));

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.body.appendChild(btn);

  const onScroll = () => {
    if (window.scrollY > SHOW_AFTER) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  return btn;
}