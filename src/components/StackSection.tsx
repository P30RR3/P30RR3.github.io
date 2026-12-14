import { STACK_GROUPS } from '../data/portfolio';

export function StackSection() {
  return (
    <section id="stack" className="border-t border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <p className="text-xs font-medium text-[#F2B705]">03. Stack Tecnológico</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
            Herramientas verificadas en producción
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
            Tecnologías aplicadas directamente en los repositorios públicos de
            P30RR3, desde bots concurrentes en Go hasta plataformas web en React 19.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-12">
          {STACK_GROUPS.map((group) => (
            <div key={group.title} className="space-y-6">
              <div className="border-b border-white/[0.12] pb-4">
                <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs text-[#A1A1AA]">{group.description}</p>
              </div>

              <ul className="divide-y divide-white/[0.06]">
                {group.items.map((item) => (
                  <li key={item.name} className="py-4 first:pt-0 last:pb-0">
                    <p className="font-display text-sm font-semibold text-[#F4F4F5]">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.context}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
