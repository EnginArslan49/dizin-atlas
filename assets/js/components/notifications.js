/**
 * Merkezi SweetAlert2 bildirim katmanı.
 * Tüm bildirimler aynı görsel dil ve tema desteğiyle çıkar.
 */

function isDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function applySwalTheme() {
  const dark = isDark();
  if (window.Swal && window.Swal.mixin) {
    window.Swal.mixin({
      customClass: {
        popup: dark ? 'swal-dizin-dark' : 'swal-dizin-light',
      },
    });
  }
}

export function showToast({ icon = 'info', title, text, duration = 2200 }) {
  if (!window.Swal) return;
  applySwalTheme();

  window.Swal.fire({
    icon,
    title,
    ...(text ? { text } : {}),
    toast: true,
    position: 'bottom-end',
    timer: duration,
    timerProgressBar: true,
    showConfirmButton: false,
    showCloseButton: false,
    customClass: {
      popup: isDark() ? 'swal-dizin-toast swal-dizin-dark' : 'swal-dizin-toast swal-dizin-light',
      title: 'swal-dizin-title',
    },
  });
}

export function showSuccess(title, text) {
  showToast({ icon: 'success', title, text });
}

export function showError(title, text) {
  showToast({ icon: 'error', title, text, duration: 3500 });
}

export function showWarning(title, text) {
  showToast({ icon: 'warning', title, text, duration: 3000 });
}

export function showInfo(title, text) {
  showToast({ icon: 'info', title, text });
}

export async function confirmAction({ title, text, confirmText, cancelText }) {
  if (!window.Swal) {
    return window.confirm(text || title || '');
  }
  applySwalTheme();

  const result = await window.Swal.fire({
    title,
    text,
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: confirmText || 'Tamam',
    cancelButtonText: cancelText || 'İptal',
    reverseButtons: true,
    focusCancel: true,
    customClass: {
      popup: isDark() ? 'swal-dizin-modal swal-dizin-dark' : 'swal-dizin-modal swal-dizin-light',
      confirmButton: 'btn btn-primary swal-dizin-confirm',
      cancelButton: 'btn btn-outline-secondary swal-dizin-cancel',
    },
    buttonsStyling: false,
  });

  return Boolean(result.isConfirmed);
}