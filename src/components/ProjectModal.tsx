import { ArrowUpRight, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onCollaborateProject: (projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onCollaborateProject,
}: ProjectModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-white/15 bg-[#0B0B0D] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0B0B0D]/95 px-6 py-5 backdrop-blur-md sm:px-8">
          <div>
            <p className="font-mono text-xs font-medium text-[#D92332]">
              PROJECT {project.number} · {project.statusLabel}
            </p>
            <h3
              id="project-modal-title"
              className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              {project.title} —{' '}
              <span className="text-[#E6E6E8]">{project.subtitle}</span>
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-[#151518] text-white transition-colors hover:border-[#D92332] hover:text-[#D92332]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-8 p-6 sm:p-8">
          {/* Large Preview Image + Caption */}
          <div className="overflow-hidden rounded-sm border border-white/10 bg-[#151518]">
            {!imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-[#151518] p-8 text-center">
                <Layers className="h-10 w-10 text-[#D92332]" />
                <p className="font-display mt-3 text-lg font-bold text-white">
                  {project.title} Concept Visual
                </p>
                <p className="mt-1 text-sm text-[#A6A6AA]">
                  Concept preview placeholder
                </p>
              </div>
            )}
            <div className="border-t border-white/10 bg-[#151518] px-5 py-3 text-xs text-[#A6A6AA]">
              {project.screenshotNote}
            </div>
          </div>

          {/* Overview */}
          <div>
            <h4 className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
              PROJECT OVERVIEW
            </h4>
            <p className="mt-2.5 text-base leading-relaxed text-[#E6E6E8]">
              {project.overview}
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-sm border border-white/10 bg-[#151518] p-5">
              <h4 className="font-mono text-xs font-medium tracking-wider text-[#A6A6AA]">
                THE PROBLEM
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E6E6E8]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-sm border border-white/10 bg-[#E6E6E8] p-5 text-[#0B0B0D]">
              <h4 className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
                CONCEPT SOLUTION
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#18181B]">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Main Features & Planned Technologies */}
          <div className="grid grid-cols-1 gap-8 border-t border-white/10 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
                MAIN FEATURES
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#E6E6E8]">
                {project.features.map((feature, index) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#D92332]">
                      0{index + 1}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
                TECHNOLOGIES &amp; ARCHITECTURE
              </h4>
              <ul className="mt-3 divide-y divide-white/10 border-y border-white/10 text-sm text-[#E6E6E8]">
                {project.technologies.map((tech) => (
                  <li key={tech} className="py-2.5">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Transparent Placeholder Links (Never Faked URLs) */}
          <div className="rounded-sm border border-white/10 bg-[#151518] p-5">
            <h4 className="font-mono text-xs font-medium tracking-wider text-[#A6A6AA]">
              PROJECT LINKS &amp; DEPLOYMENT STATUS
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-sm border border-white/10 bg-[#0B0B0D] px-4 py-3">
                <p className="text-xs text-[#A6A6AA]">Live Demo Link</p>
                <p className="mt-1 font-medium text-[#E6E6E8]">
                  {project.liveDemoStatus}
                </p>
              </div>
              <div className="rounded-sm border border-white/10 bg-[#0B0B0D] px-4 py-3">
                <p className="text-xs text-[#A6A6AA]">GitHub Repository Link</p>
                <p className="mt-1 font-medium text-[#E6E6E8]">
                  {project.githubStatus}
                </p>
              </div>
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="min-h-11 rounded-sm border border-white/20 px-5 py-2.5 text-sm font-medium text-[#E6E6E8] transition-colors hover:border-white"
            >
              Back to Projects
            </button>
            <button
              type="button"
              onClick={() => {
                const title = project.title;
                onClose();
                onCollaborateProject(title);
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#D92332] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B81C29]"
            >
              <span>Inquire About Similar Build</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
