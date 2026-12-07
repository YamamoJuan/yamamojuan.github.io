import React, { useState } from 'react';
import { OPERATOR } from '@/data/portfolio';
import SectionHeader, { useReveal } from '@/components/SectionHeader';

const CHANNELS = [
  {
    code: 'CH-01',
    label: 'Direct Email',
    handle: OPERATOR.email,
    href: OPERATOR.links.email,
    external: false,
    note: 'Best for internships, project collaborations, and technical inquiries.',
  },
  {
    code: 'CH-02',
    label: 'GitHub',
    handle: 'github.com/YamamoJuan',
    href: OPERATOR.links.github,
    external: true,
    note: 'Source code, repositories, and engineering experiments.',
  },
  {
    code: 'CH-03',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/yamamo-juan',
    href: OPERATOR.links.linkedin,
    external: true,
    note: 'Academic background, experience, and professional network.',
  },
  {
    code: 'CH-04',
    label: 'Instagram',
    handle: '@yamamojuan',
    href: OPERATOR.links.instagram,
    external: true,
    note: 'General updates and direct messages.',
  },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { ref, visible } = useReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OPERATOR.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API unavailable
      window.location.href = OPERATOR.links.email;
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 px-5 sm:px-6">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto reveal ${visible ? 'is-visible' : ''}`}
      >
        <SectionHeader
          index="06"
          title="ESTABLISH CONNECTION"
          subtitle="Open to internship opportunities, engineering collaborations, and technical discussions."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left CTA Editorial Block */}
          <div className="lg:col-span-5">
            <div className="sentinel-panel corner-ticks p-6 sm:p-7">
              <div className="font-mono text-[10px] tracking-[0.16em] text-sentinel-emerald uppercase mb-4">
                CHANNEL STATUS // OPEN
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-sentinel-text leading-tight mb-4">
                Have something interesting to build?
              </h3>
              <p className="text-sm text-sentinel-muted leading-relaxed mb-7">
                Whether it is a backend service, an applied AI workflow, a security-focused tool, or an internship opportunity—feel free to reach out through any verified channel.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href={OPERATOR.links.email}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-sentinel-green hover:bg-sentinel-emerald text-sentinel-text font-mono text-xs tracking-[0.14em] uppercase border border-sentinel-emerald/60 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>INITIATE CONTACT</span>
                  <span aria-hidden="true">↗</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 bg-sentinel-surface-2 hover:bg-sentinel-bg text-sentinel-muted hover:text-sentinel-lime font-mono text-xs tracking-[0.1em] uppercase border border-sentinel-border transition-colors"
                >
                  {copied ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Verified Channels Grid */}
          <div className="lg:col-span-7">
            <div className="sentinel-panel divide-y divide-sentinel-border">
              {CHANNELS.map((ch) => (
                <a
                  key={ch.code}
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className="group p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-sentinel-surface-2/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span className="font-mono text-[10px] text-sentinel-dim">
                        {ch.code}
                      </span>
                      <span className="font-mono text-xs uppercase tracking-wider text-sentinel-emerald">
                        {ch.label}
                      </span>
                    </div>
                    <div className="font-mono text-sm sm:text-base text-sentinel-text group-hover:text-sentinel-lime transition-colors">
                      {ch.handle}
                    </div>
                    <p className="text-xs text-sentinel-muted mt-1">
                      {ch.note}
                    </p>
                  </div>

                  <span
                    className="font-mono text-xs text-sentinel-dim group-hover:text-sentinel-lime transition-colors shrink-0"
                    aria-hidden="true"
                  >
                    CONNECT ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
