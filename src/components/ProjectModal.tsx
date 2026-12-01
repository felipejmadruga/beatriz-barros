import { useEffect, useRef } from 'react';
import type { Project } from '../types/project';
import { ArrowIcon } from './Icons';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        ref={dialogRef}
        id="project-dialog"
        className="project-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            closeButtonRef.current?.focus();
          }
        }}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="close-dialog"
          aria-label="Fechar projeto"
          onClick={onClose}
        >
          Fechar <span>×</span>
        </button>
        <ProjectArtwork project={project} />
        <div className="dialog-content">
          <span className="eyebrow">
            {project.kind} · {project.year}
          </span>
          <h2 id="dialog-title">{project.title}</h2>
          <p>{project.details}</p>
          <h3>O que faz parte da história</h3>
          <ul>
            {project.deliverables.map((item) => (
              <li key={item}>
                <ArrowIcon />
                {item}
              </li>
            ))}
          </ul>
          <span className="dialog-note">
            Projeto conceitual ilustrativo. Conteúdo e entregas apresentados como exemplo de portfólio.
          </span>
        </div>
      </section>
    </div>
  );
}

