'use strict';

(() => {
  const form = document.getElementById('contact-form');
  const phone = document.getElementById('phone');
  const consent = document.getElementById('sms-consent');
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type="submit"]');

  function validatePhone() {
    phone.required = consent.checked;
    const digits = phone.value.replace(/\D/g, '');
    phone.setCustomValidity(phone.value && (digits.length < 7 || digits.length > 15)
      ? 'Please enter a valid phone number, including the area code.'
      : '');
  }

  function record(name, value) {
    let input = form.elements.namedItem(name);
    if (!input) {
      input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      form.append(input);
    }
    input.value = value;
  }

  phone.addEventListener('input', validatePhone);
  consent.addEventListener('change', validatePhone);
  validatePhone();

  // Keep normal browser POST navigation: only the delivery service can confirm
  // acceptance and redirect to the receipt page. Never show success on a timer.
  form.addEventListener('submit', (event) => {
    validatePhone();
    if (!form.reportValidity() || button.disabled) {
      event.preventDefault();
      return;
    }
    record('sms_consent_record', consent.checked ? 'Yes, opted in.' : 'No consent provided. Do not text.');
    record('sms_consent_wording', document.getElementById('sms-consent-copy').textContent);
    record('submitted_at_utc', new Date().toISOString());
    button.disabled = true;
    button.textContent = 'Sending…';
    status.textContent = 'Sending your message. Please wait for the confirmation page.';
  });

  // Back navigation may restore the page from the browser's back-forward cache.
  window.addEventListener('pageshow', () => {
    button.disabled = false;
    button.textContent = 'Send message';
    status.textContent = '';
    validatePhone();
  });
})();
