import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { site, isPlaceholder } from '../../data/siteConfig';
import { validateContact, LIMITS } from '../../lib/contactValidation';
import SocialLinks from '../SocialLinks';
import Val from '../Val';
import { Button, Section } from '../ui';

const baseField =
  'block w-full min-h-[44px] rounded-[var(--radius-md)] border bg-bg px-3 py-2 text-[15px] text-fg ' +
  'placeholder:text-subtle focus-visible:outline-2 focus-visible:outline-offset-[2px] focus-visible:outline-accent';

const Field = ({ id, label, error, children }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium text-fg">
      {label}
    </label>
    {children}
    {error && (
      <p id={`${id}-error`} role="alert" className="mt-1.5 text-[14px] text-danger">
        {error}
      </p>
    )}
  </div>
);

const CompactContactForm = () => {
  const openedAt = useRef(0);
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const result = validateContact(form);
    if (!result.ok) {
      setErrors(result.errors);
      const firstKey = Object.keys(result.errors)[0];
      document.getElementById(`contact-${firstKey}`)?.focus();
      return;
    }

    setSending(true);
    try {
      const elapsed = openedAt.current ? Date.now() - openedAt.current : 0;
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...result.values,
          website: form.website,
          elapsed,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        const firstKey = Object.keys(data.errors)[0];
        document.getElementById(`contact-${firstKey}`)?.focus();
        return;
      }

      if (!res.ok) {
        setSubmitError(
          data.error || `Could not send your message. Email me directly at ${site.email}.`
        );
        return;
      }

      setForm({ name: '', email: '', message: '', website: '' });
      setErrors({});
      setSent(true);
    } catch {
      setSubmitError(
        `Could not reach the server. Check your connection or email ${site.email}.`
      );
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="space-y-4 rounded-[var(--radius-lg)] border border-accent bg-surface p-6"
      >
        <p className="font-semibold text-fg">Message sent.</p>
        <p className="text-[14px] text-muted">
          I usually reply <Val v={site.responseTime} />.
        </p>
        <Button
          variant="secondary"
          size="md"
          onClick={() => {
            openedAt.current = Date.now();
            setSent(false);
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Field id="contact-name" label="Name" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          maxLength={LIMITS.name}
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          value={form.name}
          onChange={handleChange}
          className={`${baseField} ${errors.name ? 'border-danger' : 'border-border-strong'}`}
        />
      </Field>

      <Field id="contact-email" label="Email" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          maxLength={LIMITS.email}
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
          value={form.email}
          onChange={handleChange}
          className={`${baseField} ${errors.email ? 'border-danger' : 'border-border-strong'}`}
        />
      </Field>

      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows="4"
          required
          maxLength={LIMITS.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          value={form.message}
          onChange={handleChange}
          className={`${baseField} resize-y ${errors.message ? 'border-danger' : 'border-border-strong'}`}
        />
      </Field>

      {/* Honeypot: hidden from people and screen readers */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={handleChange}
        />
      </div>

      <Button type="submit" variant="primary" size="md" disabled={sending}>
        {sending ? 'Sending...' : 'Send message'}
      </Button>

      {submitError && (
        <p role="alert" aria-live="assertive" className="text-[14px] text-danger">
          {submitError}
        </p>
      )}
    </form>
  );
};

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Get in touch"
      description="Email me directly or send a short note if you are hiring for a remote full-stack role or want to discuss a project."
    >
      <div className="grid gap-12 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">
          <dl className="m-0 border-b border-border">
            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="font-mono text-[13px] text-muted">Email</dt>
              <dd className="m-0 flex flex-wrap items-center gap-3 text-[15px]">
                {isPlaceholder(site.email) ? (
                  <Val v={site.email} />
                ) : (
                  <>
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-8 items-center gap-1.5 rounded-[var(--radius-sm)] border border-border px-2.5 font-mono text-[12px] text-muted hover:border-border-strong hover:text-fg cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy email</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </dd>
            </div>
            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="font-mono text-[13px] text-muted">Location</dt>
              <dd className="m-0 text-[15px]">{site.location}</dd>
            </div>
            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[8rem_1fr] sm:gap-4">
              <dt className="font-mono text-[13px] text-muted">Reply time</dt>
              <dd className="m-0 text-[15px]">
                <Val v={site.responseTime} />
              </dd>
            </div>
          </dl>

          <SocialLinks className="mt-6" />
        </div>

        <div className="md:col-span-6">
          <CompactContactForm />
        </div>
      </div>
    </Section>
  );
};

export default Contact;
