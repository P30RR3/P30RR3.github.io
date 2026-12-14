import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolio';

const PROJECT_SCOPES = [
  'Plataforma Web Full Stack',
  'Bot Discord / Go / Node.js',
  'Integración IA / API / RCON',
  'Colaboración / Equipo',
];

export function ContactSection() {
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [scope, setScope] = useState(PROJECT_SCOPES[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleCopyDiscord() {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.discordHandle);
      setCopiedDiscord(true);
      setTimeout(() => setCopiedDiscord(false), 2200);
    } catch {
      setCopiedDiscord(false);
    }
  }

  function buildSummaryText() {
    return `Hola gg.haze,\n\nSoy ${name.trim()} (${contact.trim()}).\nÁrea de interés: ${scope}\n\nDetalles del proyecto:\n${message.trim()}`;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError('Completa tu nombre, un medio de contacto y los detalles del proyecto.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      setCopiedBrief(false);
    }
  }

  return (
    <section
      id="contacto"
      className="border-t border-white/[0.08] bg-[#08090C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#F2B705]">04. Contacto</p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
                ¿Construimos tu próximo sistema?
              </h2>
              <p className="text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                Disponible para oportunidades remotas, proyectos freelance a medida,
                arquitecturas backend y plataformas completas de punta a punta.
              </p>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-xs text-[#A1A1AA]">Discord Directo</p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[#F4F4F5]">
                    {PROFILE_DATA.discordHandle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyDiscord}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-[#0D0E12] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  {copiedDiscord ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copiar usuario</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="text-xs text-[#A1A1AA]">Repositorio GitHub</p>
                  <p className="mt-0.5 font-mono text-sm font-medium text-[#F4F4F5]">
                    github.com/{PROFILE_DATA.githubUsername}
                  </p>
                </div>
                <a
                  href={PROFILE_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#0D0E12] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <span>Abrir perfil</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#0D0E12] p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Tu nombre o estudio
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej. Carlos Mendoza"
                        className="w-full rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#F2B705] focus:outline-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-handle"
                        className="block text-xs font-medium text-[#D4D4D8]"
                      >
                        Discord o Correo electrónico
                      </label>
                      <input
                        id="contact-handle"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="usuario / nombre@dominio.com"
                        className="w-full rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#F2B705] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[#D4D4D8]">
                      Tipo de proyecto
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_SCOPES.map((item) => {
                        const active = scope === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setScope(item)}
                            className={`min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                              active
                                ? 'border-[#F2B705] bg-[#F2B705]/15 text-[#F2B705]'
                                : 'border-white/10 bg-[#060608] text-[#A1A1AA] hover:border-white/25 hover:text-[#F4F4F5]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#D4D4D8]"
                    >
                      Cuéntame sobre la arquitectura o idea
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Objetivos, stack actual, plazos estimados..."
                      className="w-full resize-y rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:border-[#F2B705] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[#A1A1AA]">
                      Genera un resumen listo para enviar por Discord o GitHub.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-6 py-2.5 text-xs font-semibold text-[#060608] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#f5c431] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Preparar mensaje</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#F2B705]">
                      Brief listo para enviar
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
                      Mensaje preparado para {PROFILE_DATA.handle}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#A1A1AA]">
                      Copia este resumen formateado y envíalo directamente por Discord a{' '}
                      <span className="font-mono text-[#F4F4F5]">
                        {PROFILE_DATA.discordHandle}
                      </span>
                      .
                    </p>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#060608] p-4 font-mono text-xs leading-relaxed text-[#D4D4D8]">
                    {buildSummaryText()}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2 text-xs font-semibold text-[#060608] whitespace-nowrap shrink-0 hover:bg-[#f5c431]"
                    >
                      {copiedBrief ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Brief copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Copiar mensaje</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex min-h-[40px] items-center rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-[#D4D4D8] whitespace-nowrap shrink-0 hover:border-white/30 hover:text-[#F4F4F5]"
                    >
                      Editar datos
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
