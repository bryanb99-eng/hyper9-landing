# Hyper9 Media website

Static HTML on GitHub Pages, served from the root of `main`. No application secrets are required.

The homepage, privacy and terms pages are built from `site-src/` (React, Vite). Never edit
`index.html`, `privacy*.html`, `terms*.html` or `assets/site/` by hand. To change them:

```sh
cd site-src
npm ci && npm run build
rm -rf ../assets/site && cp -r dist/. ..
```

`contact.html`, `contact-received.html`, `thank-you.html` and `book.html` are plain files.
`/privacy-policy` and `/terms-of-service` are the addresses on file for SMS registration: keep them live.

## Checks

Run from the repository root with Node 18 or later:

```sh
node --check contact.js
node --test tests/*.test.cjs
```

For a local preview:

```sh
python3 -m http.server 8000
```

## Audit form (homepage)

Posts to Web3Forms from the page and shows "Request received" only after Web3Forms accepts it.
Without JavaScript it falls back to a normal POST. Logic lives in `site-src/src/lib/auditRequest.js`.

## Contact form

`contact.html` posts through Web3Forms to the business inbox displayed on the page.
`contact.js` provides phone validation, duplicate-submit protection, and explicit
yes/no SMS consent records. Submission uses a normal HTML POST, including without JavaScript.
The delivery service redirects to `contact-received.html` after accepting the form.
The Web3Forms account and recipient are bryan@hyper9media.com (free plan, 250 submissions a month).
No automatic replies or SMS sends are configured by this form.

The text-message checkbox must stay unchecked and optional. Keep its wording aligned
with the appointment-only SMS terms. Every delivered submission includes the form
version; JavaScript submissions also include the displayed wording and a client
timestamp. Use the received email timestamp as the delivery record.

Test only with clearly labelled internal entries and never treat test consent as
permission to send messages. Verify a test arrives in the actual recipient inbox
after any delivery configuration change.
