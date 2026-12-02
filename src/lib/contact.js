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
const LINK_RE = /https?:\/\/|www\./gi;
const MAX_LINKS = 2;

/** Minimum time (ms) between the form appearing and a submit; faster is almost always a bot. */
export const MIN_FILL_MS = 3000;

const countLinks = (s) => (s.match(LINK_RE) || []).length;

/** Returns { field: message } for invalid fields (empty when valid). */
export function validate({ name, email, projectType, message }) {
  const errors = {};
  const n = name.trim(), e = email.trim();
  if (!n) errors.name = 'This field is required.';
  else if (n.length > 120) errors.name = 'Ensure this value has at most 120 characters.';
  else if (countLinks(n)) errors.name = 'Please enter your name without links.';
  if (!e) errors.email = 'This field is required.';
  else if (e.length > 254 || !EMAIL_RE.test(e)) errors.email = 'Enter a valid email address.';
  if (!TYPE_KEYS.includes(projectType)) errors.projectType = 'Select a valid choice.';
  if (message.length > 2000) errors.message = 'Ensure this value has at most 2000 characters.';
  else if (countLinks(message) > MAX_LINKS) errors.message = `Please include at most ${MAX_LINKS} links.`;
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
        // Honeypot, re-checked by the service (Formspree drops submissions where _gotcha is non-empty).
        _gotcha: values.website || '',
      }),
    });
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  if (res.status === 429) throw new Error('Too many messages from your connection. Please try again in an hour.');
  if (!res.ok) throw new Error('Something went wrong sending your message. Please try again.');
}
