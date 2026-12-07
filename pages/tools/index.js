import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ToolsPage() {
  return (
    <>
      <Head>
        <title>Tools | Yamamo Juan</title>
        <meta name="description" content="Utility workspace and developer tools by Yamamo Juan." />
      </Head>

      <div className="min-h-[82vh] flex flex-col items-center justify-center px-5 py-20 sentinel-grid">
        <div className="max-w-lg w-full sentinel-panel corner-ticks p-7 sm:p-8 bg-sentinel-surface">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-sentinel-border font-mono text-[11px] uppercase tracking-widest">
            <span className="text-sentinel-emerald">MODULE // TOOLS</span>
            <span className="text-sentinel-lime">STAGING</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-sentinel-text mb-3">
            Developer &amp; Security Utilities
          </h1>

          <p className="text-sm text-sentinel-muted leading-relaxed mb-6">
            Browser-based utilities and small technical instruments are currently being prepared for this workspace.
          </p>

          <div className="p-4 bg-sentinel-bg border border-sentinel-border font-mono text-xs text-sentinel-muted mb-7 space-y-1.5">
            <div>
              <span className="text-sentinel-emerald">$</span> status --module tools
            </div>
            <div className="text-sentinel-lime">STATUS: AVAILABLE SOON</div>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-sentinel-text hover:text-sentinel-lime border border-sentinel-border px-4 py-2.5 bg-sentinel-surface-2 transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Return to Portfolio</span>
          </Link>
        </div>
      </div>
    </>
  );
}
