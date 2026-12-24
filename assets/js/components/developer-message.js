/**
 * Engin ARSLAN geliştirici mesajı bileşeni.
 *
 * Davranış:
 * - Ekranın sol alt köşesinde yuvarlak mavi buton olarak durur.
 * - Tıklanınca TR/EN aktif dile göre profesyonel modal açar.
 * - Modalda "GitHub Deposu" ve "Kapat" butonları bulunur.
 * - Modal dışına tıklansa bile buton kaybolmaz.
 * - Yalnızca "Kapat" butonuna basıldığında buton kaldırılır
 *   ve durum localStorage'da saklanır.
 */

import { createEl, svgIcon } from '../utils/dom.js';
import { t } from '../services/language-service.js';
import { getItem, setItem } from '../services/storage-service.js';

const SEEN_KEY = 'developer-message-seen';

export function hasSeenDeveloperMessage() {
  return getItem(SEEN_KEY) === 'true';
}

export function markDeveloperMessageSeen() {
  setItem(SEEN_KEY, 'true');
}

export function openDeveloperMessage() {
  if (!window.Swal) return Promise.resolve({ isConfirmed: false });

  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const githubUrl = t('developer.githubUrl');

  const bodyHtml = `
    <div class="dev-message">
      <p>${t('developer.body1')}</p>
      <p>${t('developer.body2')}</p>
      <p>${t('developer.body3')}</p>
      <p>${t('developer.body4')}</p>
      <p class="dev-message__thanks">${t('developer.thanks')}</p>
      <p class="dev-message__signature"><strong>${t('developer.developerName')}</strong></p>
    </div>
  `;

  return window.Swal.fire({
    title: t('developer.modalTitle'),
    html: bodyHtml,
    width: 560,
    showCancelButton: true,
    confirmButtonText: t('developer.closeButton'),
    cancelButtonText: t('developer.githubButton'),
    reverseButtons: true,
    allowOutsideClick: true,
    allowEscapeKey: true,
    focusConfirm: true,
    customClass: {
      popup: dark ? 'swal-dizin-modal swal-dizin-dark' : 'swal-dizin-modal swal-dizin-light',
      confirmButton: 'btn btn-primary',
      cancelButton: 'btn btn-outline-secondary',
      htmlContainer: 'dev-message__container',
    },
    buttonsStyling: false,
    didOpen: (popup) => {
      const cancelBtn = popup.querySelector('.swal2-cancel');
      if (cancelBtn) {
        cancelBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.open(githubUrl, '_blank', 'noopener,noreferrer');
        });
      }
    },
  });
}

export function mountDeveloperMessage() {
  if (hasSeenDeveloperMessage()) return null;

  const btn = createEl('button', {
    className: 'developer-fab',
    attrs: {
      type: 'button',
      'aria-label': t('developer.buttonAriaLabel'),
      title: t('developer.buttonAriaLabel'),
    },
  });
  btn.append(svgIcon('chat', 22));

  btn.addEventListener('click', async () => {
    const result = await openDeveloperMessage();

    if (result && result.isConfirmed) {
      markDeveloperMessageSeen();
      btn.classList.add('developer-fab--leaving');
      window.setTimeout(() => btn.remove(), 300);
    }
  });

  document.body.appendChild(btn);
  return btn;
}