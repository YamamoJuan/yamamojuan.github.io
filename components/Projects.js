import React, { useState, useMemo } from 'react';
import { PROJECTS, PROJECT_CATEGORIES } from '@/data/portfolio';
import SectionHeader, { useReveal } from '@/components/SectionHeader';
import ProjectSchematic from '@/components/ProjectSchematic';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedSlug, setExpandedSlug] = useState(null);
  const { ref, visible } = useReveal(0.06);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const filteredArchive = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' ||
        project.category === selectedCategory ||
        project.categories.includes(selectedCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      return (
        project.name.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q)) ||
        project.id.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-20 md:py-28 px-5 sm:px-6 border-b border-sentinel-border">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto reveal ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="03"
          title="DEPLOYED OPERATIONS"
          subtitle="Curated engineering archive verified directly against public repositories—highlighting architecture, engineering challenges, and stack choices."
        />

        {/* FEATURED OPERATIONS SPOTLIGHT */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-[11px] tracking-[0.16em] text-sentinel-emerald uppercase">
              FEATURED OPERATIONS // 03 SELECTED
            </span>
            <span className="font-mono text-[11px] text-sentinel-dim hidden sm:inline">
              ARCHITECTURE &amp; ENGINEERING FOCUS
            </span>
          </div>

          <div className="space-y-6">
            {featuredProjects.map((project, index) => (
              <article
                key={project.slug}
                id={`project-${project.slug}`}
                className="sentinel-panel corner-ticks overflow-hidden group hover:border-sentinel-emerald/70 transition-colors"
              >
                <div className="grid lg:grid-cols-12">
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-5 border-b lg:border-b-0 border-sentinel-border bg-sentinel-bg relative overflow-hidden ${
                      index % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                    }`}
                  >
                    <div className="aspect-[16/10] lg:aspect-auto lg:h-full w-full flex items-center justify-center p-2">
                      <ProjectSchematic type={project.visualType} id={project.id} />
                    </div>
                  </div>

                  {/* Content Column */}
                  <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] px-2 py-0.5 bg-sentinel-surface-2 border border-sentinel-border text-sentinel-lime">
                            {project.id}
                          </span>
                          <span className="font-mono text-[11px] tracking-wider uppercase text-sentinel-emerald">
                            {project.category}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-xs">
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sentinel-muted hover:text-sentinel-lime transition-colors"
                          >
                            GitHub ↗
                          </a>
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sentinel-emerald hover:text-sentinel-lime transition-colors"
                            >
                              Live Demo ↗
                            </a>
                          )}
                        </div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-semibold text-sentinel-text tracking-tight">
                        {project.name}
                      </h3>
                      <p className="font-mono text-xs text-sentinel-muted mt-1 mb-4">
                        {project.subtitle}
                      </p>

                      <p className="text-sm text-sentinel-muted leading-relaxed mb-5">
                        {project.description}
                      </p>

                      {/* Key Engineering Challenge */}
                      <div className="p-3.5 bg-sentinel-bg/80 border-l-2 border-sentinel-emerald mb-5">
                        <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-sentinel-emerald mb-1">
                          KEY ENGINEERING CHALLENGE
                        </div>
                        <p className="text-xs sm:text-sm text-sentinel-text/85 leading-relaxed">
                          {project.challenge}
                        </p>
                      </div>
                    </div>

                    {/* Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-sentinel-border/60">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2.5 py-1 bg-sentinel-surface-2 border border-sentinel-border text-sentinel-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FULL SEARCHABLE & FILTERABLE ARCHIVE */}
        <div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-sentinel-border">
            <div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-sentinel-text uppercase">
                COMPLETE OPERATIONS ARCHIVE ({filteredArchive.length}/{PROJECTS.length})
              </span>
              <p className="text-xs text-sentinel-muted mt-1">
                Filter by domain or search by repository, stack, or engineering topic.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <label htmlFor="project-search" className="sr-only">
                Search projects
              </label>
              <input
                id="project-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stack, project, ID..."
                className="w-full px-3.5 py-2 bg-sentinel-surface border border-sentinel-border text-sm font-mono text-sentinel-text placeholder:text-sentinel-dim focus:border-sentinel-emerald focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 font-mono text-xs text-sentinel-dim hover:text-sentinel-text"
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Filter project archive by category">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 font-mono text-[11px] tracking-wider uppercase border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-sentinel-green/40 border-sentinel-lime text-sentinel-lime'
                    : 'bg-sentinel-surface border-sentinel-border text-sentinel-muted hover:text-sentinel-text hover:border-sentinel-emerald'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Archive Table / List */}
          {filteredArchive.length === 0 ? (
            <div className="sentinel-panel p-8 text-center">
              <p className="font-mono text-sm text-sentinel-muted">
                No matching operations found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-3 font-mono text-xs text-sentinel-lime hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="sentinel-panel divide-y divide-sentinel-border">
              {filteredArchive.map((project) => {
                const isExpanded = expandedSlug === project.slug;
                return (
                  <div
                    key={project.slug}
                    className="transition-colors hover:bg-sentinel-surface-2/40"
                  >
                    <div className="p-4 sm:p-5 grid md:grid-cols-12 gap-3 md:gap-4 items-center">
                      {/* ID + Name */}
                      <div className="md:col-span-4 flex items-start gap-3">
                        <span className="font-mono text-[11px] text-sentinel-dim mt-0.5 shrink-0">
                          {project.id}
                        </span>
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold text-sentinel-text">
                            {project.name}
                          </h4>
                          <p className="text-xs text-sentinel-muted mt-0.5">
                            {project.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Category */}
                      <div className="md:col-span-2">
                        <span className="inline-block font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 bg-sentinel-bg border border-sentinel-border text-sentinel-emerald">
                          {project.category}
                        </span>
                      </div>

                      {/* Stack Preview */}
                      <div className="md:col-span-3 flex flex-wrap gap-1">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] px-1.5 py-0.5 bg-sentinel-surface-2 text-sentinel-muted border border-sentinel-border/60"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 3 && (
                          <span className="font-mono text-[10px] px-1.5 py-0.5 text-sentinel-dim">
                            +{project.stack.length - 3}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="md:col-span-3 flex items-center md:justify-end gap-3 font-mono text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSlug(isExpanded ? null : project.slug)
                          }
                          aria-expanded={isExpanded}
                          className="text-sentinel-muted hover:text-sentinel-lime transition-colors"
                        >
                          {isExpanded ? 'Hide [-]' : 'Inspect [+]'}
                        </button>
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sentinel-text hover:text-sentinel-lime transition-colors"
                        >
                          Repo ↗
                        </a>
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sentinel-emerald hover:text-sentinel-lime transition-colors"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Expanded Engineering Detail Drawer */}
                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-sentinel-border/60 bg-sentinel-bg/60">
                        <div className="grid md:grid-cols-12 gap-5 items-start pt-3">
                          <div className={project.preview ? 'md:col-span-8 space-y-3' : 'md:col-span-12 space-y-3'}>
                            <p className="text-sm text-sentinel-muted leading-relaxed">
                              {project.description}
                            </p>
                            <div className="p-3 bg-sentinel-surface border-l-2 border-sentinel-emerald">
                              <span className="font-mono text-[10px] tracking-widest uppercase text-sentinel-emerald block mb-1">
                                ENGINEERING CHALLENGE
                              </span>
                              <p className="text-xs sm:text-sm text-sentinel-text/85 leading-relaxed">
                                {project.challenge}
                              </p>
                            </div>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {project.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="font-mono text-[11px] px-2 py-0.5 bg-sentinel-surface border border-sentinel-border text-sentinel-text/80"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          {project.preview && (
                            <div className="md:col-span-4 border border-sentinel-border bg-sentinel-surface overflow-hidden">
                              <img
                                src={project.preview}
                                alt={`${project.name} interface preview`}
                                className="w-full h-36 object-cover"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
