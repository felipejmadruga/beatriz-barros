import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { WorkSection } from './components/WorkSection';
import { PROJECTS } from './data/projects';
import type { Project } from './types/project';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="site">
      <Header />
      <main>
        <Hero />
        <WorkSection projects={PROJECTS} onSelectProject={setSelectedProject} />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

