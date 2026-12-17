import { siteContent } from '@/content';
import { ContentNeeded, ExternalLink, isTodoValue, Section, Tag } from '@/components/ui';

export function CertificationsSection() {
  return (
    <Section id="certifications" kicker="Credentials" heading="Certifications">
      <ul className="m-0 max-w-3xl list-none space-y-4 p-0">
        {siteContent.certifications.map((cert, index) => {
          const isFeatured = index === 0;
          const hasVerifyUrl = Boolean(cert.credentialUrl && !isTodoValue(cert.credentialUrl));

          return (
            <li
              key={cert.name}
              className={`rounded-[var(--radius-lg)] border p-6 ${
                isFeatured ? 'border-accent/40 bg-surface' : 'border-border bg-bg'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-[var(--text-xl)] font-semibold leading-[1.3] tracking-[-0.02em] text-fg">
                      {cert.name}
                    </h3>
                    {isFeatured && hasVerifyUrl && <Tag tone="accent">Verified</Tag>}
                  </div>
                  <p className="mt-1 text-[var(--text-base)] text-muted">{cert.issuer}</p>
                  <p className="mt-2 font-mono text-[var(--text-sm)] text-muted">
                    Issued {cert.issued} · valid to {cert.validUntil}
                  </p>
                </div>

                <div className="text-[var(--text-sm)] font-medium">
                  {hasVerifyUrl && cert.credentialUrl ? (
                    <ExternalLink href={cert.credentialUrl}>Verify</ExternalLink>
                  ) : (
                    cert.credentialUrl && <ContentNeeded value={cert.credentialUrl} />
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
