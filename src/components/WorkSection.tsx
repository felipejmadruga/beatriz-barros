import type { Project } from '../types/project';
import { ArrowIcon } from './Icons';
import { ProjectArtwork } from './ProjectArtwork';

interface WorkSectionProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export function WorkSection({ projects, onSelectProject }: WorkSectionProps) {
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
          {projects.map((project) => {
            const content = (
              <>
                <ProjectArtwork project={project} showTag={false} />
                <div className="project-meta">
                  <span>{project.label}</span>
                </div>
                <div className="project-title">
                  <h3>{project.name}</h3>
                  <ArrowIcon diagonal />
                </div>
              </>
            );

            if (project.externalUrl) {
              return (
                <a
                  key={project.id}
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card"
                  aria-label={`Ver projeto ${project.name} (abre em nova aba)`}
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={project.id}
                type="button"
                className="project-card"
                aria-label={`Ver projeto ${project.name}`}
                onClick={() => onSelectProject(project)}
              >
                {content}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

