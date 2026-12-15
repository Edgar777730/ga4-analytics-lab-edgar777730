'use strict';

const ENDPOINT = 'https://script.google.com/macros/s/AKfycbwUyzk1M6R5qyYIok1Q0E6G_NDPXcsg-tBI7O5v8VHq91tgy_S_qUwGZqU25qoUroVo/exec';

function makeRequestId() {
  if (window.crypto?.randomUUID) {
    return 'REQ-' + window.crypto.randomUUID().toUpperCase();
  }
  const hex = () => Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, '0').toUpperCase();
  return `REQ-${hex()}-${hex().slice(0, 4)}-4${hex().slice(0, 3)}-8${hex().slice(0, 3)}-${hex()}${hex().slice(0, 4)}`;
}

document.querySelector('#lead-form')?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const statusEl = document.querySelector('#form-status');
  const submitBtn = form.querySelector('button[type="submit"]');
  const params = new URLSearchParams(window.location.search);

  const payload = new URLSearchParams({
    request_id: makeRequestId(),
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    direction: form.elements.direction.value,
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || ''
  });

  if (submitBtn) submitBtn.disabled = true;
  if (statusEl) statusEl.textContent = 'Отправляем заявку...';

  try {
    const res = await fetch(ENDPOINT, { method: 'POST', body: payload });
    const data = await res.json();
    if (data.ok) {
      window.gtag?.('event', 'generate_lead', { lead_source: 'contact_form' });
      if (statusEl) statusEl.textContent = `Заявка сохранена в Google Sheets (${data.request_id}).`;
      form.reset();
    } else {
      if (statusEl) statusEl.textContent = `Ошибка приёмника: ${data.error || 'unknown_error'}`;
    }
  } catch (err) {
    if (statusEl) statusEl.textContent = 'Не удалось отправить заявку. Проверьте доступ веб-приложения.';
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

document.querySelector('#program-cta')?.addEventListener('click', () => {
  const preview = document.querySelector('#program-preview');
  if (preview) preview.hidden = false;
  window.gtag?.('event', 'cta_click', { button_name: 'program', page_section: 'hero' });
});
