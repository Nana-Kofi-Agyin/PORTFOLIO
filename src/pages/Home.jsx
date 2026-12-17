import Hero from '../components/sections/Hero';
import Work from '../components/sections/Projects';
import { AiWorkflowSection, CollaborationSection, NowSection } from '../components/sections/HiringSignals';
import About from '../components/sections/About';
import Contact from '../components/sections/Contact';

const Home = () => (
  <>
    <Hero />
    <Work />
    <AiWorkflowSection />
    <CollaborationSection />
    <About />
    <NowSection />
    <Contact />
  </>
);

export default Home;
