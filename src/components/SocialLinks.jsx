import { ArrowUpRight } from 'lucide-react';
import { siGithub, siX } from 'simple-icons';
import { site, isPlaceholder } from '../data/siteConfig';
import Val from './Val';
import { BrandIcon } from './ui';

const items = [
  { label: 'GitHub', href: site.github, icon: siGithub },
  { label: 'LinkedIn', href: site.linkedin, icon: null },
  { label: 'X', href: site.x, icon: siX },
].filter(({ href }) => Boolean(href));

const SocialLinks = ({ className = '' }) => (
  <ul className={`m-0 flex flex-wrap items-center gap-x-6 gap-y-2 p-0 list-none text-[14px] ${className}`.trim()}>
    {items.map(({ label, href, icon }) => (
      <li key={label}>
        {isPlaceholder(href) ? (
          <Val v={href} />
        ) : (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-muted no-underline hover:text-fg"
          >
            {icon ? (
              <BrandIcon icon={icon} size={15} />
            ) : (
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{label}</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </li>
    ))}
  </ul>
);

export default SocialLinks;
