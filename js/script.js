'use strict';

document.querySelector('#lead-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  window.gtag?.('event', 'generate_lead', { lead_source: 'contact_form' });
  document.querySelector('#form-status').textContent = 'Форма проверена.';
});

document.querySelector('#program-cta')?.addEventListener('click', () => {
  document.querySelector('#program-preview').hidden = false;
  window.gtag?.('event', 'cta_click', { button_name: 'program', page_section: 'hero' });
});
