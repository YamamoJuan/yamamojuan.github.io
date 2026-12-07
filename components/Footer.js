import React from 'react';
import { OPERATOR } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-sentinel-border bg-sentinel-bg py-8 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-xs text-sentinel-muted">
          <span className="text-sentinel-lime">SENTINEL</span>
          <span className="text-sentinel-border">/</span>
          <span>Yamamo Juan Alterico Situmorang</span>
        </div>

        <div className="flex items-center gap-5 font-mono text-xs text-sentinel-dim">
          <a
            href={OPERATOR.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sentinel-lime transition-colors"
          >
            GitHub
          </a>
          <a
            href={OPERATOR.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-sentinel-lime transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={OPERATOR.links.email}
            className="hover:text-sentinel-lime transition-colors"
          >
            Email
          </a>
        </div>

        <p className="font-mono text-[11px] text-sentinel-dim">
          &copy; {new Date().getFullYear()} YamamoJuan
        </p>
      </div>
    </footer>
  );
}
