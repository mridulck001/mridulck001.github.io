import { Cpu, Layers, Radio, Server } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../data/profile'

const layerIcons = {
  sensors: Radio,
  embedded: Cpu,
  edgeai: Layers,
  software: Server,
}

export function ArchitecturePanel() {
  const [activeId, setActiveId] = useState(profile.aiotLayers[0].id)
  const activeLayer =
    profile.aiotLayers.find((layer) => layer.id === activeId) || profile.aiotLayers[0]

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            Interactive Stack Explorer
          </span>
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            End-to-End AI, Software &amp; Hardware Architecture
          </h3>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">Select a layer</span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div
          role="tablist"
          aria-label="Architecture Layers"
          className="flex flex-col gap-2.5 lg:col-span-5"
        >
          {profile.aiotLayers.map((layer) => {
            const Icon = layerIcons[layer.id] || Layers
            const isSelected = layer.id === activeId
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(layer.id)}
                className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border)] bg-[var(--bg-alt)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                    isSelected
                      ? 'border-[var(--accent-border)] bg-[var(--surface)] text-[var(--accent-primary)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {layer.kicker}
                  </span>
                  <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {layer.title}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        <div
          role="tabpanel"
          className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-alt)] p-5 lg:col-span-7"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
              {activeLayer.kicker}
            </span>
            <h4 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
              {activeLayer.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {activeLayer.desc}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {activeLayer.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--border)] pt-4">
            <span className="block font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              Applied In
            </span>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              {activeLayer.applied}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
