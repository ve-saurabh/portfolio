import { projectTypes } from '../data/content';

/*
 * Contact form logic. The Django site saved messages and emailed the owner;
 * a static site has no server, so submissions go to a form-to-email service
 * set by VITE_CONTACT_ENDPOINT (e.g. a Formspree form URL:
 * https://formspree.io/f/<id>). The rules below mirror core/forms.py; the
 * service must still apply its own spam protection and rate limits.
 */
export const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TYPE_KEYS = projectTypes.map(([k]) => k);

/** Returns { field: message } for invalid fields (empty when valid). */
export function validate({ name, email, projectType, message }) {
  const errors = {};
  const n = name.trim(), e = email.trim();
  if (!n) errors.name = 'This field is required.';
  else if (n.length > 120) errors.name = 'Ensure this value has at most 120 characters.';
  if (!e) errors.email = 'This field is required.';
  else if (e.length > 254 || !EMAIL_RE.test(e)) errors.email = 'Enter a valid email address.';
  if (!TYPE_KEYS.includes(projectType)) errors.projectType = 'Select a valid choice.';
  if (message.length > 2000) errors.message = 'Ensure this value has at most 2000 characters.';
  return errors;
}

/** Sends the message. Resolves on success; throws an Error with a visitor-facing message otherwise. */
export async function sendMessage(values) {
  if (!CONTACT_ENDPOINT) {
    throw new Error('The contact form isn’t connected yet. Please try again later.');
  }
  const typeLabel = projectTypes.find(([k]) => k === values.projectType)[1];
  const name = values.name.trim().replace(/\s+/g, ' ');
  let res;
  try {
    res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email: values.email.trim(),
        project_type: typeLabel,
        message: values.message.trim(),
        _subject: `New enquiry from ${name} · ${typeLabel}`.slice(0, 200),
      }),
    });
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  if (res.status === 429) throw new Error('Too many messages from your connection. Please try again in an hour.');
  if (!res.ok) throw new Error('Something went wrong sending your message. Please try again.');
}
