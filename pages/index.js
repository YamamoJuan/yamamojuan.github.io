import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import BackgroundLogs from '@/components/BackgroundLogs';
import SecurityResearch from '@/components/SecurityResearch';
import Contact from '@/components/Contact';
import InteractiveTerminal from '@/components/InteractiveTerminal';
import CommandPalette from '@/components/CommandPalette';

export default function Home() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setPaletteOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key === '`') {
        e.preventDefault();
        setPaletteOpen(false);
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <Head>
        <title>Yamamo Juan — Developer Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Yamamo Juan Alterico Situmorang — Information Technology student exploring backend engineering, artificial intelligence, data, and cybersecurity."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-sentinel-bg text-sentinel-text">
        <Navbar
          onOpenPalette={() => setPaletteOpen(true)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main>
          <Hero onOpenTerminal={() => setTerminalOpen(true)} />
          <About />
          <Skills />
          <Projects />
          <BackgroundLogs />
          <SecurityResearch />
          <Contact />
        </main>

        <InteractiveTerminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />

        <CommandPalette
          isOpen={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
      </div>
    </>
  );
}
