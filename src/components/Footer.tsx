import { PROFILE_DATA } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060608] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A1AA]">
          <span className="font-display font-bold text-[#F4F4F5]">
            {PROFILE_DATA.handle}
          </span>
          <span aria-hidden="true">·</span>
          <span>Full Stack & Backend Developer</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">© 2026</span>
        </div>

        <nav
          aria-label="Enlaces del pie de página"
          className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]"
        >
          <a href="#proyectos" className="hover:text-[#F4F4F5] transition-colors">
            Proyectos
          </a>
          <a href="#arquitectura" className="hover:text-[#F4F4F5] transition-colors">
            Arquitectura
          </a>
          <a href="#stack" className="hover:text-[#F4F4F5] transition-colors">
            Stack
          </a>
          <a
            href={PROFILE_DATA.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F2B705] transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
