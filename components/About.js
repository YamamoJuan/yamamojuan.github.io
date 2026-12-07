import React from 'react';
import { OPERATOR } from '@/data/portfolio';
import SectionHeader, { useReveal } from '@/components/SectionHeader';

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="py-20 md:py-28 px-5 sm:px-6 border-b border-sentinel-border">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto reveal ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="01"
          title="OPERATOR PROFILE"
          subtitle="Background, technical direction, and how I approach building and understanding software systems."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Narrative + Portrait */}
          <div className="lg:col-span-5 space-y-6">
            <div className="sentinel-panel p-5 sm:p-6">
              <div className="flex items-center gap-4 pb-5 mb-5 border-b border-sentinel-border">
                <div className="w-16 h-16 shrink-0 border border-sentinel-border bg-sentinel-bg overflow-hidden corner-ticks">
                  <img
                    src="/image/profile.jpg"
                    alt="Yamamo Juan Alterico Situmorang"
                    className="w-full h-full object-cover grayscale-[20%] contrast-105"
                  />
                </div>
                <div>
                  <div className="font-mono text-[10px] tracking-[0.16em] text-sentinel-emerald uppercase">
                    SUBJECT RECORD
                  </div>
                  <h3 className="text-base font-semibold text-sentinel-text mt-0.5">
                    Yamamo Juan
                  </h3>
                  <p className="font-mono text-xs text-sentinel-muted mt-0.5">
                    IT Undergraduate · Former TKJ
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-sentinel-muted leading-relaxed">
                <p>
                  I am an <span className="text-sentinel-text font-medium">Information Technology undergraduate student</span> with a vocational foundation in{' '}
                  <span className="text-sentinel-text font-medium">Computer and Network Engineering (TKJ)</span>.
                </p>
                <p>
                  My technical curiosity sits at the intersection of{' '}
                  <span className="text-sentinel-text">backend engineering, applied AI/ML, data pipelines, networking, and cybersecurity</span>.
                  Rather than treating tools as black boxes, I enjoy peeling back layers—writing direct RAG pipelines, inspecting EMVCo payment payloads, configuring Row Level Security, and building services in Go and Python.
                </p>
                <p>
                  Whether I am implementing a web-based Go execution simulator or exploring introductory CTF challenges, my goal is the same: understand how systems actually work internally and turn that understanding into clean, reliable software.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Structured System Information Panel */}
          <div className="lg:col-span-7">
            <div className="sentinel-panel corner-ticks overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-sentinel-border bg-sentinel-surface-2/60">
                <span className="font-mono text-[11px] tracking-[0.15em] text-sentinel-muted uppercase">
                  SYSTEM.SPEC // PROFILE METADATA
                </span>
                <span className="font-mono text-[10px] text-sentinel-dim">
                  VERIFIED RECORD
                </span>
              </div>

              <div className="divide-y divide-sentinel-border">
                {OPERATOR.profileMeta.map((item, idx) => (
                  <div
                    key={item.key}
                    className="p-5 sm:px-6 grid sm:grid-cols-12 gap-2 sm:gap-4 hover:bg-sentinel-surface-2/40 transition-colors"
                  >
                    <div className="sm:col-span-4 flex items-baseline gap-2.5">
                      <span className="font-mono text-[10px] text-sentinel-dim">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.14em] text-sentinel-emerald uppercase">
                        {item.key}
                      </span>
                    </div>
                    <div className="sm:col-span-8">
                      <div className="text-sm sm:text-base font-medium text-sentinel-text">
                        {item.value}
                      </div>
                      <p className="text-xs sm:text-sm text-sentinel-muted mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
