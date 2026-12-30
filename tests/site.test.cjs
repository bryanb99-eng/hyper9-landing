const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const text = (h) => h.replace(/<!-- -->/g, '').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
const PAGES = ['index.html', 'privacy.html', 'privacy-policy.html', 'terms.html', 'terms-of-service.html'];
const WORDING = read('contact.html').match(/id="sms-consent-copy">([^<]+)</)[1];
const form = {
  name: ' Test ', company: '', email: 'a@b.co', phone: '', trade: 'Hardscape',
  bottleneck: '', message: '', smsConsent: false, website: '',
};
const lib = () => import(path.join(root, 'site-src/src/lib/auditRequest.js'));

test('built pages carry content, stay independent of Base44 and link only to real files', () => {
  for (const page of PAGES) {
    const html = read(page);
    assert.ok(html.includes('AW-17897078213'), page);
    assert.ok(/<h1/.test(html), page);
    assert.ok(!/base44|leadconnectorhq/i.test(html), page);
    for (const [, ref] of html.matchAll(/(?:href|src)="(\/[^"/][^"]*|\/)"/g)) {
      const [file, hash] = ref.split('#');
      const target = file === '/' ? 'index.html' : [file, `${file}.html`].map((f) => f.slice(1))
        .find((f) => fs.existsSync(path.join(root, f)));
      assert.ok(target, `${page} -> ${ref}`);
      if (hash) assert.ok(read(target).includes(`id="${hash}"`), `${page} -> ${ref}`);
    }
  }
});

test('text-message terms stay on every registered address', () => {
  for (const f of ['privacy.html', 'privacy-policy.html']) {
    assert.ok(text(read(f)).includes('SMS consent is not shared with third parties.'), f);
    assert.ok(text(read(f)).includes('Reply STOP at any time to opt out'), f);
  }
  for (const f of ['terms.html', 'terms-of-service.html']) assert.ok(text(read(f)).includes('text STOP'), f);
});

test('audit form consent matches contact form, unticked and optional', async () => {
  const { SMS_CONSENT, buildPayload } = await lib();
  assert.equal(SMS_CONSENT, WORDING);
  const box = read('index.html').match(/<input[^>]*id="sms-consent"[^>]*>/)[0];
  assert.ok(!/ (checked|required)/.test(box));
  assert.equal(buildPayload(form).sms_consent, 'No consent provided. Do not text.');
  assert.equal(buildPayload({ ...form, smsConsent: true }).sms_consent, 'Yes, opted in.');
});

test('phone rules', async () => {
  const { phoneError } = await lib();
  assert.equal(phoneError(form), '');
  assert.ok(phoneError({ ...form, smsConsent: true }));
  assert.ok(phoneError({ ...form, phone: '123' }));
  assert.equal(phoneError({ ...form, phone: '(480) 555-0100', smsConsent: true }), '');
});

test('success only after the delivery service accepts', async () => {
  const { sendAuditRequest } = await lib();
  const reply = (ok, success) => async () => ({ ok, json: async () => ({ success }) });
  await sendAuditRequest(form, reply(true, 'true'));
  await assert.rejects(sendAuditRequest(form, reply(true, 'false')));
  await assert.rejects(sendAuditRequest(form, reply(false, 'true')));
});

test("homepage carries the customer acquisition label", () => {
  const html = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /<title>Hyper9 Media — AI-Powered Customer Acquisition for Hardscape Contractors<\/title>/);
  assert.match(html, /AI-powered customer acquisition for hardscape contractors\. Built for crews/);
  assert.match(html, /Hyper9 Media is an AI-powered customer acquisition agency\./);
  assert.doesNotMatch(html, /Hyper9 Media is an AI automation agency/);
  assert.match(html, /<meta name="description" content="Hyper9 Media is an AI-powered customer acquisition agency for hardscape contractors\. We answer your inquiries/);
  assert.match(html, /<meta property="og:description" content="Hyper9 Media is an AI-powered customer acquisition agency for hardscape contractors\. We answer your inquiries/);
  assert.match(html, /AI-powered customer acquisition for hardscape contractors\. We answer your inquiries/);
  assert.doesNotMatch(html, /AI automation for hardscape contractors/);
  assert.doesNotMatch(html, /automation audit|free audit|run the office|Invoice & Payment/i);
  assert.match(html, /Find my missed jobs/);
});
