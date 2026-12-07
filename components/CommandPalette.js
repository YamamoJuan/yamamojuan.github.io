import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/router';
import { PROJECTS, OPERATOR } from '@/data/portfolio';

export default function CommandPalette({ isOpen, onClose, onOpenTerminal }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const router = useRouter();

  const items = useMemo(() => {
    const sections = [
      { id: 'nav-about', group: 'SECTIONS', label: '01 / Operator Profile', hint: '#about', action: () => (window.location.hash = '#about') },
      { id: 'nav-arsenal', group: 'SECTIONS', label: '02 / Technical Arsenal', hint: '#arsenal', action: () => (window.location.hash = '#arsenal') },
      { id: 'nav-projects', group: 'SECTIONS', label: '03 / Deployed Operations', hint: '#projects', action: () => (window.location.hash = '#projects') },
      { id: 'nav-logs', group: 'SECTIONS', label: '04 / Background Logs', hint: '#logs', action: () => (window.location.hash = '#logs') },
      { id: 'nav-security', group: 'SECTIONS', label: '05 / Security Research', hint: '#security', action: () => (window.location.hash = '#security') },
      { id: 'nav-contact', group: 'SECTIONS', label: '06 / Establish Connection', hint: '#contact', action: () => (window.location.hash = '#contact') },
    ];

    const utilities = [
      {
        id: 'util-terminal',
        group: 'UTILITIES',
        label: 'Open Interactive Terminal',
        hint: 'SHELL',
        action: () => onOpenTerminal?.(),
      },
      {
        id: 'util-tools',
        group: 'UTILITIES',
        label: 'Go to Tools Page',
        hint: '/tools',
        action: () => router.push('/tools'),
      },
      {
        id: 'util-github',
        group: 'UTILITIES',
        label: 'Open GitHub Profile',
        hint: 'github.com/YamamoJuan',
        action: () => window.open(OPERATOR.links.github, '_blank', 'noopener,noreferrer'),
      },
    ];

    const projectItems = PROJECTS.map((p) => ({
      id: `proj-${p.slug}`,
      group: 'PROJECTS',
      label: `${p.id} · ${p.name}`,
      hint: p.category,
      action: () => window.open(p.live || p.repo, '_blank', 'noopener,noreferrer'),
    }));

    return [...sections, ...utilities, ...projectItems];
  }, [onOpenTerminal, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const item = filtered[selectedIndex];
        onClose();
        item.action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="w-full max-w-xl bg-sentinel-surface border border-sentinel-border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-sentinel-border bg-sentinel-bg">
          <span className="font-mono text-xs text-sentinel-lime">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, project, or utility..."
            aria-label="Search command palette"
            className="flex-1 bg-transparent font-mono text-sm text-sentinel-text placeholder:text-sentinel-dim focus:outline-none"
          />
          <kbd className="font-mono text-[10px] px-1.5 py-0.5 bg-sentinel-surface border border-sentinel-border text-sentinel-dim">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto divide-y divide-sentinel-border/40">
          {filtered.length === 0 ? (
            <div className="p-6 text-center font-mono text-xs text-sentinel-muted">
              No matching commands or projects.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    onClose();
                    item.action();
                  }}
                  className={`w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-sentinel-surface-2 text-sentinel-lime'
                      : 'text-sentinel-text hover:bg-sentinel-surface-2/50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-[10px] tracking-widest text-sentinel-dim w-16 shrink-0">
                      {item.group}
                    </span>
                    <span className="font-mono text-xs sm:text-sm truncate">
                      {item.label}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-sentinel-dim shrink-0">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-sentinel-border bg-sentinel-bg flex items-center justify-between font-mono text-[10px] text-sentinel-dim">
          <span>↑↓ NAVIGATE · ↵ SELECT</span>
          <span>SENTINEL COMMAND PALETTE</span>
        </div>
      </div>
    </div>
  );
}
