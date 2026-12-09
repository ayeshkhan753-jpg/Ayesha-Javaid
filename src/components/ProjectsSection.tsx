import { ArrowUpRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  onCollaborateProject: (projectTitle: string) => void;
}

export function ProjectsSection({ onCollaborateProject }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="projects" className="bg-[#E6E6E8] text-[#0B0B0D]">
      {/* Portfolio Section Intro */}
      <div className="border-b border-[#0B0B0D]/10 bg-[#E6E6E8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#D92332]">
                05 · FEATURED PROJECTS &amp; CONCEPTS
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0B0B0D] sm:text-4xl">
                Selected Concepts &amp;{' '}
                <span className="text-[#D92332]">Digital Builds.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#3F3F46] sm:text-base">
              Each showcase below presents a planned or conceptual digital solution,
              explicitly documented with problem framing, features, and architecture.
            </p>
          </div>
        </div>
      </div>

      {/* Alternating Light Grey & Dark Charcoal Project Showcases */}
      <div className="divide-y divide-[#0B0B0D]/10">
        {PROJECTS.map((project, index) => {
          const isDarkBand = index % 2 === 1;
          const isReversed = index % 2 === 1;
          const hasImageError = Boolean(failedImages[project.id]);

          return (
            <div
              key={project.id}
              className={`py-14 sm:py-18 lg:py-20 ${
                isDarkBand
                  ? 'bg-[#151518] text-white'
                  : 'bg-[#E6E6E8] text-[#0B0B0D]'
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
                  {/* Visual Preview Card */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className={`group relative block w-full overflow-hidden rounded-sm border text-left transition-transform duration-200 hover:-translate-y-1 ${
                        isDarkBand
                          ? 'border-white/15 bg-[#0B0B0D]'
                          : 'border-[#0B0B0D]/15 bg-white'
                      }`}
                    >
                      {!hasImageError ? (
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center p-8 text-center">
                          <Layers className="h-10 w-10 text-[#D92332]" />
                          <p className="font-display mt-3 text-lg font-bold">
                            {project.title}
                          </p>
                          <p className="mt-1 text-xs opacity-70">
                            Concept Visual Placeholder
                          </p>
                        </div>
                      )}
                      <div
                        className={`flex items-center justify-between gap-4 border-t px-5 py-3 text-xs ${
                          isDarkBand
                            ? 'border-white/10 bg-[#0B0B0D] text-[#A6A6AA]'
                            : 'border-[#0B0B0D]/10 bg-white text-[#52525B]'
                        }`}
                      >
                        <span className="truncate font-medium">
                          {project.statusLabel}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#D92332]">
                          <span>Inspect Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Editorial Project Copy */}
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="font-mono text-xs font-semibold tracking-wider text-[#D92332]">
                      PROJECT {project.number}
                    </p>
                    <h3 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                      {project.title}
                    </h3>
                    <p
                      className={`mt-1 text-base font-medium ${
                        isDarkBand ? 'text-[#A6A6AA]' : 'text-[#3F3F46]'
                      }`}
                    >
                      {project.subtitle}
                    </p>

                    <p
                      className={`mt-5 text-base leading-relaxed ${
                        isDarkBand ? 'text-[#E6E6E8]' : 'text-[#27272A]'
                      }`}
                    >
                      {project.conceptSummary}
                    </p>

                    {/* Clean Unboxed Key Features List */}
                    <ul
                      className={`mt-6 space-y-2 border-t pt-5 text-sm ${
                        isDarkBand
                          ? 'border-white/10 text-[#E6E6E8]'
                          : 'border-[#0B0B0D]/15 text-[#27272A]'
                      }`}
                    >
                      {project.features.slice(0, 4).map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D92332]"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#D92332] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B81C29]"
                      >
                        <span>View Project Concept</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onCollaborateProject={onCollaborateProject}
      />
    </section>
  );
}
