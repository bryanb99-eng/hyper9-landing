# Hyper9 Media website

Static HTML on GitHub Pages. No package installation, build step, or application secrets are required.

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

## Contact form

`contact.html` posts through FormSubmit to the business inbox displayed on the page.
`contact.js` provides phone validation, duplicate-submit protection, and explicit
yes/no SMS consent records. Submission uses a normal HTML POST, including without JavaScript.
The delivery service redirects to `contact-received.html` after accepting the form.
The recipient must be activated with FormSubmit before submissions are delivered.
No automatic replies or SMS sends are configured by this form.

The text-message checkbox must stay unchecked and optional. Keep its wording aligned
with the appointment-only SMS terms. Every delivered submission includes the form
version; JavaScript submissions also include the displayed wording and a client
timestamp. Use the received email timestamp as the delivery record.

Test only with clearly labelled internal entries and never treat test consent as
permission to send messages. Verify a test arrives in the actual recipient inbox
after any delivery configuration change.
