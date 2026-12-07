import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>404 — Route Not Found | Yamamo Juan</title>
      </Head>

      <div className="min-h-[82vh] flex flex-col items-center justify-center px-5 py-20 sentinel-grid">
        <div className="max-w-md w-full sentinel-panel corner-ticks p-7 bg-sentinel-surface">
          <div className="font-mono text-[11px] tracking-widest text-sentinel-emerald uppercase mb-3">
            ERR // ROUTE_NOT_FOUND
          </div>
          <div className="flex items-baseline gap-4 mb-4">
            <h1 className="font-mono text-4xl sm:text-5xl font-bold text-sentinel-text">
              404
            </h1>
            <p className="text-sm text-sentinel-muted">
              The requested path does not exist in this workspace.
            </p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-sentinel-lime hover:text-sentinel-text border border-sentinel-border px-4 py-2.5 bg-sentinel-surface-2 transition-colors"
          >
            <span aria-hidden="true">←</span>
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </>
  );
}
