import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WorkSection } from './components/WorkSection';
import { PROJECTS } from './data/projects';

export function App() {
  return (
    <div className="site">
      <Header />
      <main>
        <Hero />
        <WorkSection projects={PROJECTS} />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
