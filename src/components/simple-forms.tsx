'use client';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { useState } from 'react';
import { isEmail } from '@/lib/forms';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  return (
    <form
      className="newsletter-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!isEmail(email.trim())) {
          setError('Indiquez une adresse e-mail valide.');
          return;
        }
        if (!consent) {
          setError('Veuillez cocher la case pour tester l’inscription.');
          return;
        }
        setError('');
        setSuccess(true);
        setEmail('');
      }}
    >
      {success ? (
        <div role="status" className="newsletter-success">
          <CheckCircle2 size={24} />
          <span>
            Formulaire testé avec succès.
            <br />
            <small>Aucun abonnement créé, aucune donnée envoyée ou conservée.</small>
          </span>
          <button type="button" onClick={() => setSuccess(false)} className="text-link">
            Réessayer
          </button>
        </div>
      ) : (
        <>
          <label htmlFor="newsletter-email" className="sr-only">
            Votre adresse e-mail
          </label>
          <div className="newsletter-field">
            <Mail size={20} />
            <input
              id="newsletter-email"
              autoComplete="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail"
              maxLength={254}
              aria-invalid={!!error}
              aria-describedby="newsletter-message"
            />
            <button aria-label="Tester l’inscription à la newsletter" type="submit">
              <ArrowRight size={24} />
            </button>
          </div>
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            J’accepte de tester ce formulaire de démonstration.
          </label>
        </>
      )}
      <p
        id="newsletter-message"
        className={error ? 'form-error' : 'fine-print'}
        role={error ? 'alert' : undefined}
      >
        {error || 'Mode démo · aucune inscription à un service externe.'}
      </p>
    </form>
  );
}
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [data, setData] = useState({
    name: '',
    email: '',
    subject: 'Une question sur le concept',
    message: '',
    consent: false,
  });
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (data.name.trim().length < 2) next.name = 'Indiquez votre nom.';
    if (!isEmail(data.email.trim())) next.email = 'Indiquez une adresse e-mail valide.';
    if (data.message.trim().length < 15) next.message = 'Écrivez au moins 15 caractères.';
    if (!data.consent) next.consent = 'Confirmez le mode démonstration.';
    setErrors(next);
    if (!Object.keys(next).length) {
      setSent(true);
      setData({
        name: '',
        email: '',
        subject: 'Une question sur le concept',
        message: '',
        consent: false,
      });
    }
  }
  if (sent)
    return (
      <div className="form-success" role="status">
        <CheckCircle2 size={38} />
        <h2>Votre formulaire a bien été testé.</h2>
        <p>
          Le service de contact n’est pas encore connecté. Aucun message n’a été envoyé et vos
          coordonnées n’ont pas été conservées.
        </p>
        <button className="button button-green" onClick={() => setSent(false)}>
          Revenir au formulaire
        </button>
      </div>
    );
  return (
    <form noValidate onSubmit={submit} className="contact-form">
      <div className="demo-notice">Formulaire de démonstration · aucun message envoyé.</div>
      <div className="form-grid">
        {(['name', 'email'] as const).map((key) => (
          <div className="field" key={key}>
            <label htmlFor={`contact-${key}`}>
              {key === 'name' ? 'Votre nom' : 'Votre e-mail'} <span>*</span>
            </label>
            <input
              id={`contact-${key}`}
              name={key}
              type={key === 'email' ? 'email' : 'text'}
              autoComplete={key === 'name' ? 'name' : 'email'}
              required
              maxLength={key === 'email' ? 254 : 100}
              value={data[key]}
              onChange={(e) => setData({ ...data, [key]: e.target.value })}
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `contact-error-${key}` : undefined}
            />
            {errors[key] && (
              <p id={`contact-error-${key}`} className="form-error">
                {errors[key]}
              </p>
            )}
          </div>
        ))}
      </div>
      <div className="field">
        <label htmlFor="contact-subject">Sujet</label>
        <select
          id="contact-subject"
          value={data.subject}
          onChange={(e) => setData({ ...data, subject: e.target.value })}
        >
          <option>Une question sur le concept</option>
          <option>Le prototype et le concept Atelier</option>
          <option>Le lancement de la collection</option>
          <option>Une autre question</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="contact-message">
          Votre message <span>*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          maxLength={3000}
          required
          value={data.message}
          onChange={(e) => setData({ ...data, message: e.target.value })}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-error-message' : undefined}
        />
        {errors.message && (
          <p id="contact-error-message" className="form-error">
            {errors.message}
          </p>
        )}
      </div>
      <label className="checkbox-label">
        <input
          type="checkbox"
          checked={data.consent}
          onChange={(e) => setData({ ...data, consent: e.target.checked })}
        />
        Je comprends que ce formulaire est une démonstration sans envoi.
      </label>
      {errors.consent && (
        <p className="form-error" role="alert">
          {errors.consent}
        </p>
      )}
      <button className="button button-green" type="submit">
        Tester mon message <ArrowRight size={18} />
      </button>
      <p className="fine-print">
        Les champs marqués * sont obligatoires. N’indiquez aucune information sensible.
      </p>
    </form>
  );
}
