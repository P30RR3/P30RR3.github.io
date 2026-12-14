import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ARCHITECTURE_BLUEPRINTS } from '../data/portfolio';

export function ArchitectureSection() {
  const [selectedBlueprintId, setSelectedBlueprintId] = useState(
    ARCHITECTURE_BLUEPRINTS[0].id
  );
  const [selectedNodeId, setSelectedNodeId] = useState(
    ARCHITECTURE_BLUEPRINTS[0].nodes[0].id
  );

  const blueprint =
    ARCHITECTURE_BLUEPRINTS.find((b) => b.id === selectedBlueprintId) ??
    ARCHITECTURE_BLUEPRINTS[0];

  const activeNode =
    blueprint.nodes.find((n) => n.id === selectedNodeId) ?? blueprint.nodes[0];

  function handleSelectBlueprint(id: string) {
    const next = ARCHITECTURE_BLUEPRINTS.find((b) => b.id === id);
    setSelectedBlueprintId(id);
    if (next && next.nodes.length > 0) {
      setSelectedNodeId(next.nodes[0].id);
    }
  }

  return (
    <section
      id="arquitectura"
      className="border-t border-white/[0.08] bg-[#08090C] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#F2B705]">
              02. Diseño de Sistemas
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#F4F4F5] sm:text-4xl">
              Cómo conecto interfaz, servidor y protocolo
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              Explora los flujos reales detrás de mis repositorios. Selecciona un
              módulo de la arquitectura para inspeccionar su responsabilidad técnica.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Seleccionar arquitectura"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#0D0E12] p-1 self-start lg:self-auto"
          >
            {ARCHITECTURE_BLUEPRINTS.map((item) => {
              const isActive = item.id === blueprint.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectBlueprint(item.id)}
                  className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isActive
                      ? 'bg-[#F2B705] text-[#060608] font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 space-y-8">
          <div className="flex flex-col gap-2 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-[#F4F4F5]">
                {blueprint.headline}
              </h3>
              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#A1A1AA]">
                {blueprint.description}
              </p>
            </div>
            <span className="font-mono text-xs text-[#F2B705] whitespace-nowrap shrink-0">
              Caso: {blueprint.projectRef}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {blueprint.nodes.map((node, index) => {
              const isSelected = node.id === activeNode.id;
              return (
                <div key={node.id} className="relative flex items-stretch">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                      isSelected
                        ? 'border-[#F2B705] bg-[#14130C]'
                        : 'border-white/10 bg-[#0D0E12] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                        0{index + 1}
                      </span>
                      {index < blueprint.nodes.length - 1 && (
                        <ArrowRight
                          className="hidden h-3.5 w-3.5 text-white/25 md:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="mt-6">
                      <p
                        className={`font-display text-base font-bold ${
                          isSelected ? 'text-[#F2B705]' : 'text-[#F4F4F5]'
                        }`}
                      >
                        {node.title}
                      </p>
                      <p className="mt-1 text-xs text-[#A1A1AA]">{node.role}</p>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="border-t border-white/[0.08] pt-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-start">
              <div className="md:col-span-4">
                <p className="text-xs font-medium text-[#F2B705]">
                  Detalle del componente activo
                </p>
                <p className="mt-1 font-display text-lg font-bold text-[#F4F4F5]">
                  {activeNode.title}
                </p>
                <p className="mt-0.5 text-xs text-[#A1A1AA]">{activeNode.role}</p>
              </div>
              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-[15px]">
                  {activeNode.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
