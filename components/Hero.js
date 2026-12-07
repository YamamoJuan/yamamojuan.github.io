import React from 'react';
import { OPERATOR } from '@/data/portfolio';
import TopologyVisual from '@/components/TopologyVisual';

export default function Hero({ onOpenTerminal }) {
  return (
    <section
      id="top"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 px-5 sm:px-6 overflow-hidden border-b border-sentinel-border"
    >
      {/* Subtle top architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 sentinel-grid opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-sentinel-bg/10 via-sentinel-bg/70 to-sentinel-bg"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Top Metadata Strip */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pb-8 mb-10 border-b border-sentinel-border/80 font-mono text-[11px] tracking-[0.14em] uppercase">
          <span className="text-sentinel-text">PORTFOLIO / 2026</span>
          <span className="text-sentinel-border" aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 text-sentinel-emerald">
            <span className="w-1.5 h-1.5 rounded-full bg-sentinel-emerald" />
            IDENTITY VERIFIED
          </span>
          <span className="text-sentinel-border" aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 text-sentinel-lime">
            <span className="w-1.5 h-1.5 rounded-full bg-sentinel-lime" />
            AVAILABLE FOR OPPORTUNITIES
          </span>
        </div>

        {/* Asymmetric Two-Column Console Layout */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* LEFT: Editorial Identity & Actions */}
          <div className="lg:col-span-7 flex flex-col">
            <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-semibold tracking-tightest text-sentinel-text leading-[1.06] mb-6">
              Building systems.
              <br />
              <span className="text-sentinel-muted">Breaking assumptions.</span>
            </h1>

            <p className="text-base sm:text-lg text-sentinel-text/90 leading-relaxed max-w-xl mb-8">
              {OPERATOR.subtitle}
            </p>

            {/* Structured Identity Block */}
            <div className="sentinel-panel p-4 sm:p-5 mb-8 max-w-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-sentinel-border">
                <span className="font-mono text-[10px] tracking-[0.16em] text-sentinel-dim uppercase">
                  OPERATOR IDENTITY
                </span>
                <span className="font-mono text-[10px] tracking-wider text-sentinel-emerald">
                  ID // YAMAMOJUAN
                </span>
              </div>
              <p className="font-mono text-sm sm:text-base font-semibold tracking-wide text-sentinel-text">
                {OPERATOR.fullName}
              </p>
              <p className="font-mono text-xs text-sentinel-emerald mt-1">
                {OPERATOR.role}
              </p>
              <p className="text-sm text-sentinel-muted mt-3 leading-relaxed">
                {OPERATOR.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-sentinel-green hover:bg-sentinel-emerald text-sentinel-text font-mono text-xs tracking-[0.12em] uppercase border border-sentinel-emerald/60 transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <span aria-hidden="true">→</span>
              </a>

              <a
                href={OPERATOR.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-sentinel-surface hover:bg-sentinel-surface-2 text-sentinel-text font-mono text-xs tracking-[0.12em] uppercase border border-sentinel-border hover:border-sentinel-emerald transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>View GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-transparent hover:bg-sentinel-surface text-sentinel-muted hover:text-sentinel-lime font-mono text-xs tracking-[0.12em] uppercase border border-sentinel-border transition-all duration-200"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Subtle keyboard affordance */}
            <div className="mt-7 flex flex-wrap items-center gap-4 text-[11px] font-mono text-sentinel-dim">
              <button
                type="button"
                onClick={onOpenTerminal}
                className="hover:text-sentinel-emerald transition-colors"
              >
                Press <span className="text-sentinel-muted">[&gt;_]</span> to launch interactive terminal
              </button>
              <span className="hidden sm:inline text-sentinel-border">|</span>
              <span className="hidden sm:inline">
                Press <span className="text-sentinel-muted">⌘K / Ctrl+K</span> for command palette
              </span>
            </div>
          </div>

          {/* RIGHT: Interactive Network Topology & Compact System Info */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <TopologyVisual />

            {/* Compact System Info Strip */}
            <div className="grid grid-cols-3 border border-sentinel-border bg-sentinel-surface divide-x divide-sentinel-border">
              <div className="p-3">
                <div className="font-mono text-[10px] text-sentinel-dim uppercase tracking-wider">
                  DOMAINS
                </div>
                <div className="font-mono text-xs sm:text-sm text-sentinel-text mt-1">
                  Backend · AI · Sec
                </div>
              </div>
              <div className="p-3">
                <div className="font-mono text-[10px] text-sentinel-dim uppercase tracking-wider">
                  ARCHIVE
                </div>
                <div className="font-mono text-xs sm:text-sm text-sentinel-text mt-1">
                  10 Verified Repos
                </div>
              </div>
              <div className="p-3">
                <div className="font-mono text-[10px] text-sentinel-dim uppercase tracking-wider">
                  ACCESS
                </div>
                <div className="font-mono text-xs sm:text-sm text-sentinel-lime mt-1">
                  Open to Roles
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
