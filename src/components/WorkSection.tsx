import type { Project } from '../types/project';
import { ArrowIcon } from './Icons';
import { ProjectArtwork } from './ProjectArtwork';

interface WorkSectionProps {
  projects: Project[];
}

export function WorkSection({ projects }: WorkSectionProps) {
  return (
    <section className="work-section" id="trabalhos">
      <div className="container">
        <div className="section-heading">
          <div>
            <h2>
              Palavras em <em>ação.</em>
            </h2>
          </div>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
              aria-label={`Ver projeto ${project.name} (abre em nova aba)`}
            >
              <ProjectArtwork project={project} />
              <div className="project-meta">
                <span>{project.label}</span>
                <span>{project.year}</span>
              </div>
              <div className="project-title">
                <h3>{project.name}</h3>
                <ArrowIcon diagonal />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
