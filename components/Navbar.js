import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const NAV_ITEMS = [
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'arsenal', label: 'ARSENAL', href: '#arsenal' },
  { id: 'projects', label: 'PROJECTS', href: '#projects' },
  { id: 'logs', label: 'LOGS', href: '#logs' },
  { id: 'security', label: 'SECURITY', href: '#security' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

export default function Navbar({ onOpenPalette, onOpenTerminal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-sentinel-bg/92 backdrop-blur-md border-b border-sentinel-border'
          : 'bg-sentinel-bg/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* Scroll progress hairline */}
      <div className="h-[2px] w-full bg-sentinel-border/30">
        <div
          className="h-full bg-sentinel-emerald transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        aria-label="Primary navigation"
        className="max-w-6xl mx-auto px-5 sm:px-6 h-15 py-3 flex items-center justify-between gap-4"
      >
        {/* Brand */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="Yamamo Juan Home"
          >
            <span className="w-7 h-7 flex items-center justify-center border border-sentinel-border bg-sentinel-surface font-mono text-xs font-semibold text-sentinel-lime group-hover:border-sentinel-emerald transition-colors">
              YJ
            </span>
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-sentinel-text uppercase">
              JUAN
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-sentinel-border">
            <span className="w-1.5 h-1.5 rounded-full bg-sentinel-lime animate-pulse-slow" />
            <span className="font-mono text-[10px] tracking-[0.16em] text-sentinel-muted uppercase">
              SYSTEM ONLINE
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`px-2.5 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'text-sentinel-lime bg-sentinel-surface-2 border border-sentinel-border'
                    : 'text-sentinel-muted hover:text-sentinel-text border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <Link
            href="/tools"
            className="px-2.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-sentinel-dim hover:text-sentinel-text transition-colors"
          >
            TOOLS
          </Link>
        </div>

        {/* Utility Triggers */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1.5 bg-sentinel-surface border border-sentinel-border text-sentinel-muted hover:text-sentinel-text hover:border-sentinel-emerald transition-colors font-mono text-[11px]"
            title="Open Command Palette (Ctrl+K)"
            aria-label="Open Command Palette"
          >
            <span>CMD</span>
            <kbd className="text-[10px] px-1 py-0.5 bg-sentinel-bg border border-sentinel-border text-sentinel-dim">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenTerminal}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-sentinel-surface border border-sentinel-border text-sentinel-emerald hover:text-sentinel-lime hover:border-sentinel-emerald transition-colors font-mono text-[11px]"
            title="Open Interactive Terminal (Ctrl+`)"
            aria-label="Open Interactive Terminal"
          >
            <span aria-hidden="true">&gt;_</span>
            <span className="hidden sm:inline">SHELL</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 flex items-center justify-center border border-sentinel-border bg-sentinel-surface text-sentinel-text hover:border-sentinel-emerald transition-colors"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-sentinel-border bg-sentinel-bg/98 backdrop-blur-md px-5 py-4 space-y-1">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-sentinel-border">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sentinel-lime" />
              <span className="font-mono text-[10px] tracking-[0.16em] text-sentinel-muted">
                SYSTEM ONLINE
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenPalette?.();
              }}
              className="font-mono text-[11px] text-sentinel-emerald hover:text-sentinel-lime"
            >
              [CMD PALETTE]
            </button>
          </div>

          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`block py-2.5 px-3 font-mono text-xs tracking-[0.14em] transition-colors ${
                activeSection === item.id
                  ? 'text-sentinel-lime bg-sentinel-surface border-l-2 border-sentinel-lime'
                  : 'text-sentinel-muted hover:text-sentinel-text'
              }`}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/tools"
            onClick={() => setIsOpen(false)}
            className="block py-2.5 px-3 font-mono text-xs tracking-[0.14em] text-sentinel-dim hover:text-sentinel-text"
          >
            TOOLS
          </Link>
        </div>
      )}
    </header>
  );
}
