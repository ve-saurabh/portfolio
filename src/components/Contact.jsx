import { useEffect, useRef, useState } from 'react';
import { useContactForm } from '../context/ContactContext';
import { MIN_FILL_MS, sendMessage, validate } from '../lib/contact';
import { contactDetails, contactSection, projectTypes } from '../data/content';

const EMPTY = { name: '', email: '', message: '', website: '' };

function Errors({ message }) {
  return message ? <ul className="errorlist"><li>{message}</li></ul> : null;
}

function ContactForm() {
  const { projectType, setProjectType } = useContactForm();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent
  const shownAt = useRef(0);

  useEffect(() => { shownAt.current = Date.now(); }, []);

  const set = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    const all = { ...values, projectType };
    const found = validate(all);
    setErrors(found);
    if (Object.keys(found).length) return;
    if (values.website) {
      // Honeypot filled: almost certainly a bot. Pretend it worked, send nothing.
      setValues(EMPTY);
      setStatus('sent');
      return;
    }
    if (Date.now() - shownAt.current < MIN_FILL_MS) {
      // Time trap: submitted faster than a person could fill the form. A real
      // (very quick) visitor just sees a gentle retry message.
      setErrors({ form: 'That was quick! Please wait a moment and send again.' });
      return;
    }
    setStatus('sending');
    try {
      await sendMessage(all);
      setValues(EMPTY);
      setStatus('sent');
    } catch (err) {
      setErrors({ form: err.message });
      setStatus('idle');
    }
  }

  return (
    <form id="contact-form" noValidate onSubmit={onSubmit}>
      <Errors message={errors.form} />
      <label>Your name<input type="text" name="name" maxLength={120} required placeholder="Jane Doe" autoComplete="name" value={values.name} onChange={set('name')} /></label>
      <Errors message={errors.name} />
      <label>Your email<input type="email" name="email" maxLength={254} required placeholder="you@company.com" autoComplete="email" value={values.email} onChange={set('email')} /></label>
      <Errors message={errors.email} />
      <label>Project type
        <select name="project_type" id="type" value={projectType} onChange={(e) => setProjectType(e.target.value)}>
          {projectTypes.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
        </select>
      </label>
      <Errors message={errors.projectType} />
      <label>Message<textarea name="message" rows={4} maxLength={2000} placeholder="A few lines about your project, timeline or budget (optional)" value={values.message} onChange={set('message')} /></label>
      <Errors message={errors.message} />
      <div className="hp" aria-hidden="true">
        <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} /></label>
      </div>
      <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <div className={`ok${status === 'sent' ? ' show' : ''}`} id="ok" role="status">
        {status === 'sent' && (
          <>
            <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="m7.5 12.5 3 3 6-7" /></svg>
            <span>{contactSection.successMessage}</span>
          </>
        )}
      </div>
    </form>
  );
}

export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap cwrap">
        <div>
          <h2>{contactSection.title}</h2>
          {contactSection.intro && <p>{contactSection.intro}</p>}
          {contactDetails.length > 0 && (
            <ul className="cdetails">
              {contactDetails.map((d) => (
                <li key={d.label}>{d.href ? <a href={d.href}>{d.label}</a> : d.label}</li>
              ))}
            </ul>
          )}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
