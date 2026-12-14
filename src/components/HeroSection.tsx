import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';
import { HERO_METRICS, PROFILE_DATA } from '../data/portfolio';

interface HeroSectionProps {
  avatarUrl: string;
  publicRepos: number;
}

export function HeroSection({ avatarUrl, publicRepos }: HeroSectionProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [avatarImgError, setAvatarImgError] = useState(false);

  const metrics = HERO_METRICS.map((item) =>
    item.label === 'Repositorios Públicos'
      ? { ...item, value: String(publicRepos) }
      : item
  );

  return (
    <section id="inicio" className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-6 lg:py-2">
          <div className="space-y-6">
            <p className="text-xs font-medium tracking-wide text-[#A1A1AA]">
              <span>{PROFILE_DATA.role}</span>
              <span className="mx-2 text-white/25" aria-hidden="true">
                ·
              </span>
              <span className="font-mono text-[#F2B705]">{PROFILE_DATA.githubUsername}</span>
            </p>

            <h1 className="max-w-xl font-display text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-[#F4F4F5]">
              {PROFILE_DATA.headline}
            </h1>

            <p className="max-w-lg text-[15px] leading-relaxed text-[#A1A1AA] sm:text-base">
              {PROFILE_DATA.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#proyectos"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#060608] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#f5c431] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060608]"
            >
              <span>Explorar proyectos</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0D0E12] px-5 py-3 text-sm font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-[#14161D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#0D0E12]">
            {!heroImgError ? (
              <img
                src={PROFILE_DATA.heroImage}
                alt={PROFILE_DATA.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#11131A] via-[#090A0D] to-[#1A1508] p-8 text-center">
                <Terminal className="mb-3 h-8 w-8 text-[#F2B705]" />
                <p className="font-display text-lg font-semibold text-[#F4F4F5]">
                  {PROFILE_DATA.handle}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Sistemas Backend & Full Stack
                </p>
              </div>
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/90 via-[#060608]/20 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-6">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-[#12141A]">
                  {!avatarImgError ? (
                    <img
                      src={avatarUrl}
                      alt={`Avatar de GitHub de ${PROFILE_DATA.githubUsername}`}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarImgError(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-[#F2B705]">
                      GH
                    </div>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold text-[#F4F4F5]">
                    {PROFILE_DATA.handle}
                  </p>
                  <p className="truncate text-xs text-[#D4D4D8]">
                    TypeScript · Go · React 19 · Docker
                  </p>
                </div>
              </div>

              <span className="hidden sm:inline-block shrink-0 font-mono text-xs tabular-nums text-[#F2B705]">
                github.com/P30RR3
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 border-y border-white/[0.08] lg:grid-cols-4">
        {metrics.map((metric, idx) => (
          <div
            key={metric.label}
            className={`px-4 py-6 sm:px-6 ${
              idx % 2 === 1 ? 'border-l border-white/[0.08]' : ''
            } ${idx >= 2 ? 'border-t border-white/[0.08] lg:border-t-0' : ''} ${
              idx > 0 ? 'lg:border-l lg:border-white/[0.08]' : ''
            }`}
          >
            <p className="font-mono text-2xl font-medium tabular-nums text-[#F4F4F5] sm:text-3xl">
              {metric.value}
            </p>
            <p className="mt-1.5 text-xs text-[#A1A1AA]">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
