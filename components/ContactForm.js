'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

export default function ContactForm({ lang, t }) {
  const [status, setStatus] = useState('idle');

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('_honey')) return;

    setStatus('sending');
    try {
      // Le mail reçu reste en français, quelle que soit la langue du visiteur.
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Demande de devis – ${data.get('business') || data.get('name')}`,
          _template: 'table',
          _replyto: data.get('email'),
          Nom: data.get('name'),
          Commerce: data.get('business'),
          'E-mail': data.get('email'),
          Activité: data.get('type'),
          'Pack souhaité': data.get('pack'),
          Téléphone: data.get('phone') || '—',
          Langue: lang.toUpperCase(),
          Projet: data.get('message'),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) !== 'true') throw new Error(json.message || 'Envoi impossible');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <div className="form__row">
        <label className="field">
          <span>{t.name}</span>
          <input name="name" required autoComplete="name" placeholder={t.namePh} />
        </label>
        <label className="field">
          <span>{t.business}</span>
          <input name="business" required autoComplete="organization" placeholder={t.businessPh} />
        </label>
      </div>
      <div className="form__row">
        <label className="field">
          <span>{t.email}</span>
          <input name="email" type="email" required autoComplete="email" placeholder={t.emailPh} />
        </label>
        <label className="field">
          <span>{t.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder={t.phonePh} />
        </label>
      </div>
      <label className="field">
        <span>{t.type}</span>
        <select name="type" defaultValue={t.types[0]}>
          {t.types.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </label>
      <fieldset className="field field--radio">
        <legend>{t.pack}</legend>
        {t.packs.map((p) => (
          <label key={p.value}>
            <input type="radio" name="pack" value={p.value} defaultChecked={p.default} /> <span>{p.label}</span>
          </label>
        ))}
      </fieldset>
      <label className="field">
        <span>{t.message}</span>
        <textarea name="message" required rows={4} placeholder={t.messagePh} />
      </label>
      <button type="submit" className="btn btn--primary btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? t.sending : t.submit} <span aria-hidden="true">→</span>
      </button>
      <p className={`form__note form__note--${status}`} role="status">
        {status === 'sent' && t.sent}
        {status === 'error' && (
          <>
            {t.errorStart} <a href={`mailto:${site.email}`}>{site.email}</a>.
          </>
        )}
        {(status === 'idle' || status === 'sending') && t.note}
      </p>
    </form>
  );
}
