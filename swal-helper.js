/* Shared SweetAlert2 wrapper — Cobalt standard + Danger-Red critical confirm */
function csAlert(title, text = '', icon = 'info') {
  if (typeof Swal !== 'undefined') {
    const isDanger = icon === 'error' || icon === 'warning';
    return Swal.fire({
      title,
      text,
      icon,
      width: 400,
      heightAuto: false,
      scrollbarPadding: false,
      iconColor: isDanger ? '#dc2626' : undefined,
      confirmButtonColor: isDanger ? '#dc2626' : '#0052cc',
      confirmButtonText: 'OK',
      customClass: { popup: isDanger ? 'cs-swal-danger' : 'cs-swal-popup' }
    });
  }
  window.alert(text ? `${title}\n${text}` : title);
  return Promise.resolve();
}

function csConfirm({ title, text, confirmText = 'Confirm', cancelText = 'Cancel', icon = 'warning', danger = true }) {
  if (typeof Swal !== 'undefined') {
    return Swal.fire({
      title,
      text,
      icon,
      width: 410,
      heightAuto: false,
      scrollbarPadding: false,
      iconColor: danger ? '#dc2626' : '#0052cc',
      showCancelButton: true,
      confirmButtonColor: danger ? '#dc2626' : '#0052cc',
      cancelButtonColor: '#475569',
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      reverseButtons: true,
      customClass: { popup: danger ? 'cs-swal-danger' : 'cs-swal-popup' }
    }).then(res => res.isConfirmed);
  }
  return Promise.resolve(window.confirm(text || title));
}
