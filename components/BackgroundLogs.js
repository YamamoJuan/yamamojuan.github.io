import React from 'react';
import { BACKGROUND_LOGS } from '@/data/portfolio';
import SectionHeader, { useReveal } from '@/components/SectionHeader';

export default function BackgroundLogs() {
  const { ref, visible } = useReveal();

  return (
    <section id="logs" className="py-20 md:py-28 px-5 sm:px-6 border-b border-sentinel-border">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto reveal ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="04"
          title="BACKGROUND LOGS"
          subtitle="Chronological record of academic progression, field experience, and completed AI certifications."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Chronological Timeline */}
          <div className="lg:col-span-7">
            <div className="font-mono text-[11px] tracking-[0.16em] text-sentinel-emerald uppercase mb-5">
              EDUCATION &amp; EXPERIENCE TIMELINE
            </div>

            <div className="relative pl-6 border-l border-sentinel-border space-y-6">
              {BACKGROUND_LOGS.timeline.map((entry) => (
                <div key={entry.id} className="relative">
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[29px] top-5 w-2.5 h-2.5 border ${
                      entry.type === 'EXPERIENCE'
                        ? 'bg-sentinel-lime border-sentinel-lime'
                        : 'bg-sentinel-bg border-sentinel-emerald'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="sentinel-panel p-5 hover:border-sentinel-emerald/60 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] tracking-widest px-2 py-0.5 bg-sentinel-bg border border-sentinel-border text-sentinel-emerald">
                          {entry.type}
                        </span>
                        <span className="font-mono text-[11px] text-sentinel-dim">
                          {entry.id}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-sentinel-lime">
                        {entry.period}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-semibold text-sentinel-text">
                      {entry.title}
                    </h3>
                    <p className="font-mono text-xs text-sentinel-muted mt-0.5 mb-3">
                      {entry.organization}
                    </p>
                    <p className="text-sm text-sentinel-muted leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Panel */}
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] tracking-[0.16em] text-sentinel-emerald uppercase mb-5">
              CERTIFICATIONS &amp; TRACKS
            </div>

            <div className="sentinel-panel corner-ticks divide-y divide-sentinel-border">
              {BACKGROUND_LOGS.certifications.map((cert) => (
                <div key={cert.id} className="p-5 hover:bg-sentinel-surface-2/40 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[10px] tracking-widest text-sentinel-dim">
                      {cert.id}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-sentinel-emerald">
                      {cert.issuer}
                    </span>
                  </div>
                  <h4 className="text-sm sm:text-base font-semibold text-sentinel-text">
                    {cert.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-sentinel-muted mt-2 leading-relaxed">
                    {cert.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
