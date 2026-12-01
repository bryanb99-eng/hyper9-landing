const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function fixture(options = {}) {
  const elements = {};
  const records = {};
  const windowListeners = {};
  for (const id of ['phone', 'sms-consent', 'form-status', 'sms-consent-copy']) {
    elements[id] = {
      value: '', checked: false, required: false, textContent: '',
      listeners: {}, addEventListener(event, callback) { this.listeners[event] = callback; },
      setCustomValidity(message) { this.validityMessage = message; },
    };
  }
  elements['sms-consent'].value = 'Appointment texts consent wording';
  elements['sms-consent-copy'].textContent = 'Appointment texts consent wording';
  const button = { disabled: false, textContent: 'Send message' };
  elements['contact-form'] = {
    querySelector: () => button,
    elements: { namedItem: (name) => records[name] },
    append: (input) => { records[input.name] = input; },
    listeners: {},
    addEventListener(event, callback) { this.listeners[event] = callback; },
    reportValidity: () => options.valid !== false && !elements.phone.validityMessage
      && (!elements.phone.required || !!elements.phone.value),
  };
  const context = {
    document: { getElementById: (id) => elements[id], createElement: () => ({}) },
    window: { addEventListener: (name, handler) => { windowListeners[name] = handler; } },
  };
  vm.runInNewContext(fs.readFileSync('contact.js', 'utf8'), context);
  return {
    elements, button, records, windowListeners,
    submit() {
      let prevented = false;
      elements['contact-form'].listeners.submit({ preventDefault() { prevented = true; } });
      return { prevented };
    },
  };
}

test('SMS consent defaults unchecked and phone is not required', () => {
  const f = fixture();
  assert.equal(f.elements['sms-consent'].checked, false);
  assert.equal(f.elements.phone.required, false);
});

test('native submission works without SMS consent and records do not text', () => {
  const f = fixture();
  assert.equal(f.submit().prevented, false);
  assert.match(f.records.sms_consent_record.value, /No consent/);
  assert.ok(f.records.submitted_at_utc.value);
  assert.equal(f.button.disabled, true);
  assert.doesNotMatch(f.elements['form-status'].textContent, /has been sent/);
});

test('opt-in requires a phone and records exact wording when provided', () => {
  const f = fixture();
  f.elements['sms-consent'].checked = true;
  f.elements['sms-consent'].listeners.change();
  assert.equal(f.submit().prevented, true);
  assert.equal(f.elements.phone.required, true);
  f.elements.phone.value = '+1 (202) 555-0100';
  assert.equal(f.submit().prevented, false);
  assert.equal(f.records.sms_consent_record.value, 'Yes, opted in.');
  assert.equal(f.records.sms_consent_wording.value, 'Appointment texts consent wording');
});

test('invalid phone prevents submission', () => {
  const f = fixture();
  f.elements.phone.value = 'not a phone';
  assert.equal(f.submit().prevented, true);
  assert.equal(f.button.disabled, false);
});

test('required field validation prevents submission', () => {
  assert.equal(fixture({ valid: false }).submit().prevented, true);
});

test('duplicate submits are prevented while the first is pending', () => {
  const f = fixture();
  assert.equal(f.submit().prevented, false);
  assert.equal(f.submit().prevented, true);
});

test('back navigation re-enables the form without losing entries', () => {
  const f = fixture();
  f.elements.phone.value = '2025550100';
  f.submit();
  f.windowListeners.pageshow();
  assert.equal(f.button.disabled, false);
  assert.equal(f.elements.phone.value, '2025550100');
  assert.equal(f.elements['form-status'].textContent, '');
  f.submit();
  assert.equal(Object.keys(f.records).length, 3);
});

test('contact HTML has voluntary consent, working policy paths, and version', () => {
  const html = fs.readFileSync('contact.html', 'utf8');
  const checkbox = html.match(/<input[^>]*id="sms-consent"[^>]*>/)[0];
  assert.doesNotMatch(checkbox, /\b(?:checked|required)\b/);
  assert.match(html, /href="\/privacy-policy\.html"/);
  assert.match(html, /href="\/terms-of-service\.html"/);
  assert.match(html, /form_version/);
  assert.match(html, /Reply STOP to opt out or HELP for help/);
  assert.match(html, /Message and data rates may apply/);
  assert.match(html, /action="https:\/\/formsubmit.co\/bryan@hyper9media.com" method="POST"/);
  assert.doesNotMatch(html, /\bquick\b/i);
});
