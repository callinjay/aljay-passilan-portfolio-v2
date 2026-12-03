import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profile } from '../data/content.js';

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {
      /* ignore */
    }
    ta.remove();
  }
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const onCopy = async () => {
    await copyText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  // No backend: the form composes an email in the visitor's own mail app.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Project inquiry from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="contact">
        <div className="contact__info">
          <p className="section-head__eyebrow reveal">Contact</p>
          <h2 id="contact-title" className="contact__title reveal">
            Let’s work together<span className="text-red">.</span>
          </h2>
          <p className="contact__lead reveal">
            Need someone to manage your YouTube workflow, create engaging thumbnails, or help keep your daily operations
            organized? Let’s talk.
          </p>

          <div className="contact__actions reveal">
            <a className="btn btn--red btn--lg" href={`mailto:${profile.email}`}>
              <Mail size={18} /> Email me
            </a>
            <button type="button" className="btn btn--surface btn--lg" onClick={onCopy}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Copied!' : 'Copy email'}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </div>

          <ul className="contact__details reveal">
            <li>
              <span className="info__icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </li>
            <li>
              <span className="info__icon">
                <Phone size={18} aria-hidden="true" />
              </span>
              <div>
                <span>Phone</span>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </div>
            </li>
            <li>
              <span className="info__icon">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <span>Location</span>
                <p>{profile.location} · works remotely</p>
              </div>
            </li>
          </ul>

          {profile.socials.length > 0 && (
            <ul className="contact__socials">
              {profile.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="chip">
                    {s.label} <ArrowUpRight size={14} />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form className="form reveal" onSubmit={onSubmit}>
          <h3 className="form__title">Send a quick message</h3>
          <div className="field">
            <label htmlFor="cf-name">Your name</label>
            <input id="cf-name" name="name" required autoComplete="name" value={form.name} onChange={update('name')} />
          </div>
          <div className="field">
            <label htmlFor="cf-email">Your email</label>
            <input
              id="cf-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={update('email')}
            />
          </div>
          <div className="field">
            <label htmlFor="cf-message">What do you need help with?</label>
            <textarea id="cf-message" name="message" rows={5} required value={form.message} onChange={update('message')} />
          </div>
          <button type="submit" className="btn btn--red btn--block">
            <Send size={17} /> Compose email
          </button>
          <p className="form__note" role="status" aria-live="polite">
            {sent
              ? `Your email app should open with the message ready to send. If it didn't, write to ${profile.email}.`
              : 'This opens your email app with your message pre-filled — nothing is sent until you press send there.'}
          </p>
        </form>
      </div>
    </section>
  );
}
