import { useEffect } from 'react';
import { ArrowUpRight, ExternalLink, FolderTree, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B0C10] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full overflow-hidden bg-[#12141A] sm:h-72">
          <img
            src={project.image}
            alt={project.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/45 to-transparent"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-[#060608]/80 text-[#F4F4F5] backdrop-blur-md transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-6 sm:px-8">
            <p className="text-xs font-medium text-[#F2B705]">
              {project.categoryLabel}
              <span className="mx-2 text-white/30" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[#D4D4D8]">{project.repoName}</span>
            </p>
            <h2
              id="case-study-title"
              className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F4F4F5] sm:text-3xl"
            >
              {project.title}
            </h2>
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 border-b border-white/[0.08] pb-8 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#A1A1AA]">
                Desafío Técnico
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#A1A1AA]">
                Arquitectura Implementada
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <h3 className="font-display text-base font-bold text-[#F4F4F5]">
                Capacidades Clave
              </h3>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2B705]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                <h4 className="text-xs font-semibold text-[#A1A1AA]">
                  Distribución de Lenguajes
                </h4>
                <div className="mt-2.5 flex h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  {project.languages.map((lang, idx) => (
                    <div
                      key={lang.name}
                      style={{ width: `${lang.percent}%` }}
                      className={idx === 0 ? 'bg-[#F2B705]' : 'bg-[#52525B]'}
                    />
                  ))}
                </div>
                <p className="mt-2 font-mono text-xs tabular-nums text-[#A1A1AA]">
                  {project.languages
                    .map((l) => `${l.name} ${l.percent}%`)
                    .join(' · ')}
                </p>
              </div>
            </div>

            <div className="space-y-3 md:col-span-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F4F4F5]">
                <FolderTree className="h-4 w-4 text-[#F2B705]" />
                <span>Estructura del Repositorio</span>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#060608] p-4 font-mono text-xs leading-relaxed text-[#D4D4D8]">
                <ul className="space-y-2">
                  {project.directoryTree.map((line) => (
                    <li key={line} className="break-words">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <p className="text-xs text-[#A1A1AA]">{project.stack.join(' · ')}</p>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#F2B705] hover:text-[#F2B705]"
                >
                  <span>Abrir sitio en vivo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2 text-xs font-semibold text-[#060608] whitespace-nowrap shrink-0 transition-colors hover:bg-[#f5c431]"
              >
                <span>Ver repositorio en GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
