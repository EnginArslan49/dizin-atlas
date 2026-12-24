/**
 * Engin ARSLAN geliştirici mesajı bileşeni.
 *
 * Davranış:
 * - Sağ alt köşede yuvarlak mavi bir buton görünür.
 * - Tıklanınca profesyonel bir SweetAlert2 modalı açar.
 * - Kullanıcı modalı açıp kapattıktan sonra buton bir daha
 *   gösterilmez; durum localStorage'da saklanır.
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
  if (!window.Swal) return Promise.resolve();

  const dark = document.documentElement.getAttribute('data-theme') === 'dark';

  const bodyHtml = `
    <div class="dev-message">
      <p class="dev-message__greeting">${t('developer.greeting')} 👋</p>
      <p>${t('developer.body1')}</p>
      <p>${t('developer.body2')}</p>
      <p>${t('developer.body3')}</p>
      <p>${t('developer.body4')}</p>
      <p class="dev-message__thanks">${t('developer.thanks')}</p>
      <p class="dev-message__signature">— <strong>${t('developer.developerName')}</strong></p>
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
    focusConfirm: true,
    customClass: {
      popup: dark ? 'swal-dizin-modal swal-dizin-dark' : 'swal-dizin-modal swal-dizin-light',
      confirmButton: 'btn btn-primary',
      cancelButton: 'btn btn-outline-secondary',
      htmlContainer: 'dev-message__container',
    },
    buttonsStyling: false,
  }).then((result) => {
    if (result.dismiss === window.Swal.DismissReason.cancel) {
      window.open('https://github.com/EnginArslan49?tab=repositories', '_blank', 'noopener,noreferrer');
    }
    return result;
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
    await openDeveloperMessage();
    markDeveloperMessageSeen();
    btn.classList.add('developer-fab--leaving');
    window.setTimeout(() => btn.remove(), 300);
  });

  document.body.appendChild(btn);
  return btn;
}