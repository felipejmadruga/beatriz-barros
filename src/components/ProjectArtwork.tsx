import apetiteCover from '../assets/apetite-cover.jpg';
import houzCover from '../assets/houz-cover.jpg';
import modernaCover from '../assets/moderna-cover.jpg';
import type { Project } from '../types/project';

interface ProjectArtworkProps {
  project: Project;
}

export function ProjectArtwork({ project }: ProjectArtworkProps) {
  switch (project.artwork) {
    case 'editorial':
      return (
        <div className="project-art art-editorial">
          <img src={apetiteCover} alt={project.name} loading="lazy" />
        </div>
      );
    case 'cotai':
      return (
        <div className="project-art art-cotai">
          <p className="cotai-headline">
            <span className="cotai-accent">CotAI:</span>{' '}
            <span className="cotai-light">inovação que</span>
            <br />
            <span className="cotai-bold">impulsiona a saúde</span>
          </p>
        </div>
      );
    case 'moderna':
      return (
        <div className="project-art art-moderna">
          <img src={modernaCover} alt={project.name} loading="lazy" />
        </div>
      );
    case 'houz':
      return (
        <div className="project-art art-cover">
          <img src={houzCover} alt={project.name} loading="lazy" />
        </div>
      );
  }
}
