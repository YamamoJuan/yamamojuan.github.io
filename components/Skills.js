import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '@/data/portfolio';
import SectionHeader, { useReveal } from '@/components/SectionHeader';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { ref, visible } = useReveal();

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="arsenal" className="py-20 md:py-28 px-5 sm:px-6 border-b border-sentinel-border">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto reveal ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="02"
          title="TECHNICAL ARSENAL"
          subtitle="Verified languages, frameworks, and technical domains used across real projects and ongoing study."
        />

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border transition-colors ${
              selectedCategory === 'all'
                ? 'bg-sentinel-green/40 border-sentinel-lime text-sentinel-lime'
                : 'bg-sentinel-surface border-sentinel-border text-sentinel-muted hover:text-sentinel-text hover:border-sentinel-emerald'
            }`}
          >
            ALL DOMAINS ({SKILL_CATEGORIES.length})
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase border transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-sentinel-green/40 border-sentinel-lime text-sentinel-lime'
                  : 'bg-sentinel-surface border-sentinel-border text-sentinel-muted hover:text-sentinel-text hover:border-sentinel-emerald'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Structured Technical Inventory */}
        <div className="space-y-4">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="sentinel-panel overflow-hidden transition-colors hover:border-sentinel-emerald/60"
            >
              <div className="px-5 py-3.5 border-b border-sentinel-border bg-sentinel-surface-2/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-widest px-2 py-0.5 bg-sentinel-bg border border-sentinel-border text-sentinel-emerald">
                    {category.code}
                  </span>
                  <h3 className="font-mono text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase text-sentinel-text">
                    {category.title}
                  </h3>
                </div>
                <p className="text-xs text-sentinel-muted">
                  {category.summary}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-sentinel-border">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-4 sm:p-5 group hover:bg-sentinel-surface-2/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-sm font-medium text-sentinel-text group-hover:text-sentinel-lime transition-colors">
                        {item.name}
                      </span>
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-sentinel-border group-hover:bg-sentinel-emerald transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs text-sentinel-muted leading-relaxed">
                      {item.context}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="font-mono text-[11px] text-sentinel-dim mt-6">
          // Inventory reflects technologies actively applied in public repositories and coursework—continuously expanding through hands-on engineering.
        </p>
      </div>
    </section>
  );
}
