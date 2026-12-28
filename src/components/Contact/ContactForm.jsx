import { useEffect, useState } from 'react';
import { contact } from '../../data/content.js';
import { send } from './send.js';

// Web3Forms' shared hCaptcha site key for free plans.
const SITE_KEY = '50b2fe65-b00b-4b9e-ad62-3ba471098be2';

// Set in .env (not committed). It still ships in the built site, so hCaptcha must be enforced in Web3Forms.
// Empty = the form is off and visitors are told to email.
const formKey = import.meta.env.VITE_WEB3FORMS_KEY;

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  // hCaptcha renders .h-captcha when its script loads, so load it after the form is on the page.
  useEffect(() => {
    // Loaded once and left in place: a second copy loses track of the box and reset() throws.
    if (!formKey || document.getElementById('hcaptcha-js')) return;
    const script = document.createElement('script');
    script.id = 'hcaptcha-js';
    script.src = 'https://js.hcaptcha.com/1/api.js';
    script.async = true;
    document.body.append(script);
  }, []);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!formKey) return setStatus(`This form isn't switched on yet. Please email ${contact.email}.`);
    if (!data.get('h-captcha-response')) return setStatus('Please tick the "I am human" box.');

    // hCaptcha mimics reCAPTCHA with this extra field, which Web3Forms rejects as a paid feature.
    data.delete('g-recaptcha-response');
    data.append('access_key', formKey);
    data.append('subject', 'New message from your portfolio');
    setSent(false);
    setSending(true);
    setStatus('Sending...');
    const ok = await send(data);
    setSending(false);
    setSent(ok);
    if (ok) form.reset();
    setStatus(ok ? '✔ Message sent successfully! Thank you, I will get back to you soon.' : `That didn't send. Please email ${contact.email}.`);
    window.hcaptcha?.reset(); // each token works once; last, so it can't hide the result
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="n">NAME</label><input id="n" name="name" maxLength="100" required />
      <label htmlFor="e">EMAIL</label><input id="e" name="email" type="email" maxLength="200" required />
      <label htmlFor="m">MESSAGE</label><textarea id="m" name="message" rows="4" maxLength="3000" required />
      {formKey && <div className="h-captcha" data-sitekey={SITE_KEY} data-theme="dark" />}
      <button className="btn" disabled={sending}>SEND ▶</button>
      <p className={sent ? 'sent success' : 'sent'} role="status">{status}</p>
    </form>
  );
}
