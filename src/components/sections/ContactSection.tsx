'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Loader2 } from 'lucide-react';
import { siteContent } from '@/content';
import { contactSchema, extractFieldErrors, type ContactFieldErrors } from '@/lib/contactSchema';
import { Button, ContentNeeded, ExternalLink, isTodoValue, Section } from '@/components/ui';

const FIELD_CLASSES =
  'block w-full min-h-11 rounded-[var(--radius-md)] border bg-bg px-3 py-2 text-[var(--text-base)] text-fg ' +
  'placeholder:text-gray-4 focus-visible:outline-2 focus-visible:outline-offset-[2px] focus-visible:outline-accent ' +
  'disabled:opacity-60';

function FormField({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[var(--text-sm)] font-medium text-fg">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[var(--text-sm)] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactSection() {
  const { contact, hero, form: formCopy, buttons } = siteContent;
  const hasRealEmail = !isTodoValue(contact.email);

  const [copied, setCopied] = useState(false);
  const openedAt = useRef<number>(0);
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' });
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const handleCopyEmail = async () => {
    if (!hasRealEmail) return;
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (name === 'name' || name === 'email' || name === 'message') {
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors = extractFieldErrors(parsed.error);
      setErrors(nextErrors);
      const firstKey = (['name', 'email', 'message'] as const).find((k) => Boolean(nextErrors[k]));
      if (firstKey) {
        document.getElementById(`contact-${firstKey}`)?.focus();
      }
      return;
    }

    setSending(true);
    try {
      const elapsed = openedAt.current ? Date.now() - openedAt.current : 0;
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          website: values.website,
          elapsed,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        errors?: ContactFieldErrors;
      };

      if (response.status === 422 && data.errors) {
        setErrors(data.errors);
        const firstKey = (['name', 'email', 'message'] as const).find(
          (k) => Boolean(data.errors?.[k])
        );
        if (firstKey) document.getElementById(`contact-${firstKey}`)?.focus();
        return;
      }

      if (!response.ok) {
        setSubmitError(data.error ?? formCopy.errors.server);
        return;
      }

      setValues({ name: '', email: '', message: '', website: '' });
      setErrors({});
      setSent(true);
    } catch {
      setSubmitError(formCopy.errors.network);
    } finally {
      setSending(false);
    }
  };

  return (
    <Section id="contact" kicker={contact.kicker} heading={contact.heading}>
      <p className="mb-10 max-w-2xl text-[var(--text-base)] leading-[1.65] text-muted">
        {!isTodoValue(hero.availabilityLine) && !isTodoValue(contact.replyTime) ? (
          <>
            {hero.availabilityLine.replace(/\.$/, '')}. Typical reply time:{' '}
            {contact.replyTime.replace(/\.$/, '')}.
          </>
        ) : (
          <>
            {contact.lead}{' '}
            <span className="mt-2 flex flex-wrap gap-2">
              {isTodoValue(hero.availabilityLine) && (
                <ContentNeeded value={hero.availabilityLine} />
              )}
              {isTodoValue(contact.replyTime) && <ContentNeeded value={contact.replyTime} />}
            </span>
          </>
        )}
      </p>

      <div className="grid gap-12 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-6">
          <dl className="m-0 border-b border-border">
            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className="font-mono text-[var(--text-sm)] text-muted">Email</dt>
              <dd className="m-0 flex min-w-0 flex-wrap items-center gap-3 break-words text-[var(--text-base)]">
                {hasRealEmail ? (
                  <>
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex min-h-11 items-center text-fg underline underline-offset-4 decoration-border-strong hover:text-accent hover:decoration-accent"
                    >
                      {contact.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-sm)] border border-border bg-bg px-3 font-mono text-[12px] text-muted hover:border-border-strong hover:bg-surface hover:text-fg cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                          <span>{buttons.copiedEmail}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{buttons.copyEmail}</span>
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <ContentNeeded value={contact.email} />
                )}
              </dd>
            </div>

            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className="font-mono text-[var(--text-sm)] text-muted">LinkedIn</dt>
              <dd className="m-0 min-w-0 break-words text-[var(--text-base)]">
                <ExternalLink href={contact.linkedin} className="min-h-11">
                  linkedin.com/in/nana-kofi-agyin
                </ExternalLink>
              </dd>
            </div>

            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className="font-mono text-[var(--text-sm)] text-muted">GitHub</dt>
              <dd className="m-0 min-w-0 break-words text-[var(--text-base)]">
                <ExternalLink href={contact.github} className="min-h-11">
                  github.com/Nana-Kofi-Agyin
                </ExternalLink>
              </dd>
            </div>

            <div className="grid gap-1 border-t border-border py-4 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <dt className="font-mono text-[var(--text-sm)] text-muted">Location</dt>
              <dd className="m-0 text-[var(--text-base)] text-fg">{contact.location}</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6">
          {sent ? (
            <div
              role="status"
              aria-live="polite"
              className="space-y-4 rounded-[var(--radius-lg)] border border-accent/40 bg-surface p-6"
            >
              <p className="font-semibold text-fg">{formCopy.successTitle}</p>
              <p className="text-[var(--text-sm)] text-muted">{formCopy.successBody}</p>
              <Button
                variant="secondary"
                size="md"
                onClick={() => {
                  openedAt.current = Date.now();
                  setSent(false);
                }}
              >
                {formCopy.resetLabel}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate aria-busy={sending} className="space-y-4">
              <FormField id="contact-name" label={formCopy.nameLabel} error={errors.name}>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  disabled={sending}
                  maxLength={100}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  value={values.name}
                  onChange={handleChange}
                  className={`${FIELD_CLASSES} ${errors.name ? 'border-danger' : 'border-border-strong'}`}
                />
              </FormField>

              <FormField id="contact-email" label={formCopy.emailLabel} error={errors.email}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  disabled={sending}
                  maxLength={254}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  value={values.email}
                  onChange={handleChange}
                  className={`${FIELD_CLASSES} ${errors.email ? 'border-danger' : 'border-border-strong'}`}
                />
              </FormField>

              <FormField id="contact-message" label={formCopy.messageLabel} error={errors.message}>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={sending}
                  maxLength={5000}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  value={values.message}
                  onChange={handleChange}
                  className={`${FIELD_CLASSES} resize-y ${errors.message ? 'border-danger' : 'border-border-strong'}`}
                />
              </FormField>

              {/* Honeypot: hidden from visitors and screen readers */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={handleChange}
                />
              </div>

              <Button type="submit" variant="primary" size="md" disabled={sending}>
                {sending && (
                  <Loader2
                    className="h-4 w-4 animate-spin motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                )}
                <span>{sending ? formCopy.submittingLabel : formCopy.submitLabel}</span>
              </Button>

              {submitError && (
                <p role="alert" aria-live="assertive" className="text-[var(--text-sm)] text-danger">
                  {submitError}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
