import { site } from '../../data/siteConfig';
import SocialLinks from '../SocialLinks';
import { Container } from '../ui';

const Footer = () => (
  <footer className="no-print border-t border-border bg-bg">
    <Container className="flex flex-col justify-between gap-4 py-8 text-[14px] text-muted sm:flex-row sm:items-center">
      <p className="font-mono text-[13px] text-muted">
        &copy; {new Date().getFullYear()} {site.name}
      </p>
      <SocialLinks />
    </Container>
  </footer>
);

export default Footer;
