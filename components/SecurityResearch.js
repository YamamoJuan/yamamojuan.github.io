import React, { useState } from 'react';
import { SECURITY_RESEARCH } from '@/data/portfolio';
import SectionHeader, { useReveal } from '@/components/SectionHeader';

export default function SecurityResearch() {
  const [activeTag, setActiveTag] = useState('ALL');
  const { ref, visible } = useReveal();

  const tags = ['ALL', ...SECURITY_RESEARCH.tracks.map((t) => t.tag)];
  const filteredTracks =
    activeTag === 'ALL'
      ? SECURITY_RESEARCH.tracks
      : SECURITY_RESEARCH.tracks.filter((t) => t.tag === activeTag);

  return (
    <section id="security" className="py-20 md:py-28 px-5 sm:px-6 border-b border-sentinel-border">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto reveal ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="05"
          title="SECURITY RESEARCH"
          subtitle={SECURITY_RESEARCH.intro}
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Challenge-Log Inspired Learning Feed */}
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2 mb-5">
              {tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setActiveTag(tag)}
                  className={`px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase border transition-colors ${
                    activeTag === tag
                      ? 'bg-sentinel-green/40 border-sentinel-lime text-sentinel-lime'
                      : 'bg-sentinel-surface border-sentinel-border text-sentinel-muted hover:text-sentinel-text'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="sentinel-panel divide-y divide-sentinel-border">
              {filteredTracks.map((track) => (
                <div
                  key={track.id}
                  className="p-5 sm:p-6 hover:bg-sentinel-surface-2/40 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-sentinel-dim">
                        {track.id}
                      </span>
                      <span className="font-mono text-[10px] tracking-widest px-2 py-0.5 bg-sentinel-bg border border-sentinel-border text-sentinel-emerald">
                        {track.tag}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] tracking-widest uppercase text-sentinel-lime">
                      {track.status}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-sentinel-text mb-2">
                    {track.title}
                  </h3>
                  <p className="text-sm text-sentinel-muted leading-relaxed">
                    {track.notes}
                  </p>

                  {track.repo && (
                    <div className="mt-3 pt-3 border-t border-sentinel-border/60">
                      <a
                        href={track.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-sentinel-emerald hover:text-sentinel-lime transition-colors"
                      >
                        Inspect related repository ↗
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Learning Activity Panel */}
          <div className="lg:col-span-4 space-y-4">
            <div className="sentinel-panel corner-ticks overflow-hidden">
              <div className="px-4 py-2.5 border-b border-sentinel-border bg-sentinel-surface-2/60 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-widest text-sentinel-muted uppercase">
                  LAB.NOTES // SCOPE
                </span>
                <span className="font-mono text-[10px] text-sentinel-emerald">
                  ETHICAL STUDY
                </span>
              </div>

              <div className="p-5 font-mono text-xs space-y-3 text-sentinel-muted">
                <div>
                  <span className="text-sentinel-emerald">$</span> focus --list
                </div>
                <ul className="space-y-2 pl-3 border-l border-sentinel-border text-sentinel-text/90">
                  <li>· CTF learning &amp; technical problem solving</li>
                  <li>· Binary exploitation fundamentals</li>
                  <li>· Linux environments &amp; networking internals</li>
                  <li>· Protocol parsing &amp; structural validation</li>
                  <li>· Secure API &amp; RLS access-control design</li>
                </ul>
                <div className="pt-3 border-t border-sentinel-border text-[11px] text-sentinel-dim leading-relaxed font-sans">
                  All security tooling and experiments (such as QRIS Lab) are strictly scoped to personal test data and educational analysis.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
