import { AboutSection } from '@/components/sections/AboutSection';
import { CertificationsSection } from '@/components/sections/CertificationsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { Hero } from '@/components/sections/Hero';
import { SelectedWork } from '@/components/sections/SelectedWork';
import { StackSection } from '@/components/sections/StackSection';

export default function HomePage() {
  return (
    <main id="main" className="animate-enter">
      <Hero />
      <SelectedWork />
      <AboutSection />
      <ExperienceSection />
      <StackSection />
      <CertificationsSection />
      <ContactSection />
    </main>
  );
}
