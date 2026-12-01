import apetiteCover from '../assets/apetite-cover.jpg';
import type { Project } from '../types/project';

interface ProjectArtworkProps {
  project: Project;
  showTag?: boolean;
}

export function ProjectArtwork({ project, showTag = true }: ProjectArtworkProps) {
  switch (project.artwork) {
    case 'editorial':
      return (
        <div className="project-art art-editorial">
          <img src={apetiteCover} alt={project.name} loading="lazy" />
        </div>
      );
    case 'humana':
      return (
        <div className="project-art art-humana">
          <span className="mock-brand">
            humana<span>®</span>
          </span>
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <p>
            O futuro
            <br />
            é mais
            <br />
            <em>humano.</em>
          </p>
          <span className="art-caption">CONEXÕES REAIS. NOVAS POSSIBILIDADES.</span>
          {showTag && <span className="art-tag">COPYWRITING</span>}
        </div>
      );
    case 'casa':
      return (
        <div className="project-art art-casa">
          <div className="casa-paper">
            <span className="casa-logo">
              casa
              <br />
              aberta<span>↗</span>
            </span>
            <div className="paper-rule" />
            <p>
              Um lugar para
              <br />
              novas histórias.
            </p>
            <span className="paper-small">ENCONTROS, IDEIAS E OUTRAS POSSIBILIDADES.</span>
          </div>
          {showTag && <span className="art-tag">ASSESSORIA DE IMPRENSA</span>}
        </div>
      );
    case 'essencia':
      return (
        <div className="project-art art-essencia">
          <span className="essencia-brand">
            essência<span>®</span>
          </span>
          <div className="flower">
            <i />
            <i />
            <i />
            <i />
          </div>
          <p>
            menos ruído.
            <br />
            <em>mais sentido.</em>
          </p>
          {showTag && <span className="art-tag">COPYWRITING</span>}
          <span className="essencia-note">
            O QUE IMPORTA
            <br />
            VEM DE DENTRO.
          </span>
        </div>
      );
  }
}

