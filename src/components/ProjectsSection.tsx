import { useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Layers } from 'lucide-react';
import {
  PROJECTS,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/portfolio';
import type { LiveGitHubRepo } from '../hooks/useGitHubStats';

interface ProjectsSectionProps {
  liveRepos: LiveGitHubRepo[];
  onSelectProject: (project: ProjectCaseStudy) => void;
}

const FILTER_OPTIONS: Array<{ value: ProjectCategory; label: string }> = [
  { value: 'all', label: 'Todos' },
  { value: 'fullstack', label: 'Full Stack' },
  { value: 'go-bots', label: 'Go & Bots' },
  { value: 'automation-ai', label: 'Automatización & IA' },
];

function formatDateEs(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return isoDate.slice(0, 10);
  }
}

export function ProjectsSection({
  liveRepos,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  const marqueeText =
    'proyectos seleccionados · arquitectura backend · tcp rcon · go 1.26 · oauth2 · postgresql · redis · gemini ai · ';

  return (
    <section id="proyectos" className="border-t border-white/[0.08]">
      <div className="overflow-hidden border-b border-white/[0.08] bg-[#090A0D] py-3">
        <div className="animate-marquee flex w-max whitespace-nowrap text-xs font-medium tracking-wide text-[#A1A1AA]">
          <span className="pr-4">{marqueeText.repeat(3)}</span>
          <span className="pr-4" aria-hidden="true">
            {marqueeText.repeat(3)}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#F2B705]">01. Portafolio Técnico</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Sistemas diseñados para producción
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              Cada repositorio combina diseño de interfaz, lógica de servidor tolerante a
              fallos y automatización real conectada a servicios externos.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0E12] p-1 self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.value)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isActive
                      ? 'bg-[#F2B705] text-[#060608] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const isLead = activeFilter === 'all' && index === 0;
            const imgFailed = failedImages[project.id];

            return (
              <article
                key={project.id}
                className={`group overflow-hidden rounded-2xl border border-white/10 bg-[#0D0E12] transition-colors duration-200 hover:border-white/25 ${
                  isLead
                    ? 'lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 items-stretch'
                    : 'lg:col-span-6 flex flex-col'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Explorar arquitectura de ${project.title}`}
                  className={`relative overflow-hidden bg-[#12141A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F2B705] ${
                    isLead
                      ? 'lg:col-span-7 min-h-[260px] lg:min-h-[380px]'
                      : 'aspect-[4/3] w-full'
                  }`}
                >
                  {!imgFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full min-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#141720] to-[#08090C] p-6 text-center">
                      <Layers className="mb-2 h-8 w-8 text-[#F2B705]" />
                      <span className="font-display text-base font-semibold text-[#F4F4F5]">
                        {project.title}
                      </span>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0E12]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`flex flex-1 flex-col justify-between gap-6 p-6 sm:p-8 ${
                    isLead ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A1A1AA]">
                      <span className="text-[#F2B705] font-medium">
                        {project.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{project.repoName}</span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-[#F4F4F5]">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#D4D4D8]">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      {project.summary}
                    </p>

                    <p className="text-xs leading-relaxed text-[#D4D4D8]">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="space-y-5 pt-2">
                    <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-4">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-mono text-sm font-medium tabular-nums text-[#F4F4F5]">
                            {m.value}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#A1A1AA] truncate">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white/[0.06] px-4 py-2 text-xs font-semibold text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F2B705] hover:text-[#060608] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                      >
                        <span>Explorar arquitectura</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <div className="flex items-center gap-4">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2B705] whitespace-nowrap shrink-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
                          >
                            <span>Demo en vivo</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F4F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          <span>Código</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-16 border-t border-white/[0.08] pt-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
                Índice de Repositorios en GitHub
              </h3>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Datos sincronizados directamente desde github.com/P30RR3
              </p>
            </div>
            <a
              href="https://github.com/P30RR3?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F2B705] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Ver perfil completo</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-medium text-[#A1A1AA]">
                  <th className="py-3 pr-4 font-medium">Repositorio</th>
                  <th className="py-3 px-4 font-medium">Descripción</th>
                  <th className="py-3 px-4 font-medium">Lenguaje</th>
                  <th className="py-3 px-4 font-medium text-right">Último Push</th>
                  <th className="py-3 pl-4 font-medium text-right">Enlace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {liveRepos.map((repo) => (
                  <tr
                    key={repo.id}
                    className="transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="py-4 pr-4 font-mono text-xs font-medium text-[#F4F4F5] whitespace-nowrap">
                      {repo.name}
                    </td>
                    <td className="py-4 px-4 text-xs text-[#A1A1AA] max-w-md">
                      {repo.description || 'Repositorio de perfil y documentación.'}
                    </td>
                    <td className="py-4 px-4 font-mono text-xs text-[#D4D4D8] whitespace-nowrap">
                      {repo.language || 'Markdown'}
                    </td>
                    <td className="py-4 px-4 text-right font-mono text-xs tabular-nums text-[#A1A1AA] whitespace-nowrap">
                      {formatDateEs(repo.pushed_at)}
                    </td>
                    <td className="py-4 pl-4 text-right whitespace-nowrap">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#F2B705] hover:underline"
                      >
                        <span>Abrir</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
