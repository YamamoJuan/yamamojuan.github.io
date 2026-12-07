import React, { useState, useEffect, useRef } from 'react';
import { TOPOLOGY_NODES } from '@/data/portfolio';

const EDGES = [
  ['core', 'backend'],
  ['core', 'ai'],
  ['core', 'security'],
  ['core', 'clients'],
  ['backend', 'ai'],
  ['backend', 'clients'],
  ['ai', 'security'],
  ['clients', 'security'],
];

export default function TopologyVisual() {
  const [activeId, setActiveId] = useState('core');
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }
  }, []);

  const handleMouseMove = (e) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 10, y: ny * 8 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const activeNode = TOPOLOGY_NODES.find((n) => n.id === activeId) || TOPOLOGY_NODES[0];
  const nodeMap = Object.fromEntries(TOPOLOGY_NODES.map((n) => [n.id, n]));

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="sentinel-panel corner-ticks w-full overflow-hidden"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-sentinel-border bg-sentinel-surface-2/60">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sentinel-emerald" />
          <span className="font-mono text-[11px] tracking-widest text-sentinel-muted uppercase">
            SYS.TOPOLOGY // DOMAIN MAP
          </span>
        </div>
        <span className="font-mono text-[11px] text-sentinel-dim">
          5 NODES · INTERACTIVE
        </span>
      </div>

      {/* SVG Network Graph */}
      <div className="relative bg-sentinel-bg/60 sentinel-grid px-2 py-4">
        <svg
          viewBox="0 0 440 325"
          className="w-full h-auto max-h-[310px] select-none"
          role="img"
          aria-label="Interactive domain topology connecting Backend, AI and Data, Security, and Client engineering"
        >
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#16A078" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#090D0C" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle ambient radial behind core */}
          <circle cx="220" cy="165" r="105" fill="url(#coreGlow)" />

          {/* Structural concentric reference rings */}
          <circle
            cx="220"
            cy="165"
            r="72"
            fill="none"
            stroke="#26332C"
            strokeWidth="0.75"
            strokeDasharray="3 5"
          />
          <circle
            cx="220"
            cy="165"
            r="138"
            fill="none"
            stroke="#1A241F"
            strokeWidth="0.75"
          />

          <g
            style={{
              transform: reducedMotion
                ? 'none'
                : `translate(${offset.x}px, ${offset.y}px)`,
              transition: 'transform 220ms ease-out',
            }}
          >
            {/* Edges & Animated Data Packets */}
            {EDGES.map(([fromId, toId], idx) => {
              const from = nodeMap[fromId];
              const to = nodeMap[toId];
              const isHighlighted = activeId === fromId || activeId === toId;
              const pathId = `edge-path-${idx}`;

              return (
                <g key={pathId}>
                  <path
                    id={pathId}
                    d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
                    stroke={isHighlighted ? '#16A078' : '#26332C'}
                    strokeWidth={isHighlighted ? 1.4 : 1}
                    strokeOpacity={isHighlighted ? 0.9 : 0.65}
                    fill="none"
                  />
                  {!reducedMotion && idx < 4 && (
                    <circle r="2.3" fill={isHighlighted ? '#B7F36B' : '#16A078'}>
                      <animateMotion
                        dur={`${3.2 + idx * 0.7}s`}
                        repeatCount="indefinite"
                        path={`M ${from.x} ${from.y} L ${to.x} ${to.y}`}
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Nodes */}
            {TOPOLOGY_NODES.map((node) => {
              const isActive = node.id === activeId;
              const isPrimary = node.primary;
              const boxW = isPrimary ? 132 : 112;
              const boxH = isPrimary ? 46 : 42;

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label} domain`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                >
                  <rect
                    x={-boxW / 2}
                    y={-boxH / 2}
                    width={boxW}
                    height={boxH}
                    rx="2"
                    fill={isActive ? '#151F1B' : '#101715'}
                    stroke={
                      isActive
                        ? '#B7F36B'
                        : isPrimary
                        ? '#16A078'
                        : '#26332C'
                    }
                    strokeWidth={isActive ? 1.4 : 1}
                  />
                  {/* Status dot */}
                  <circle
                    cx={-boxW / 2 + 11}
                    cy={-6}
                    r="2.5"
                    fill={isActive ? '#B7F36B' : '#16A078'}
                  />
                  <text
                    x={-boxW / 2 + 20}
                    y={-2.5}
                    fill="#E9F1EC"
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                    letterSpacing="0.06em"
                  >
                    {node.label}
                  </text>
                  <text
                    x={-boxW / 2 + 11}
                    y={12}
                    fill="#8C9B91"
                    fontSize="8.2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      {/* Node Inspector Readout */}
      <div className="border-t border-sentinel-border bg-sentinel-surface px-4 py-3.5">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-sentinel-lime">
            NODE // {activeNode.label}
          </span>
          <span className="font-mono text-[10px] text-sentinel-dim uppercase">
            Click node to inspect
          </span>
        </div>
        <p className="text-xs text-sentinel-muted leading-relaxed mb-2.5">
          {activeNode.details}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {activeNode.tech.map((item) => (
            <span
              key={item}
              className="font-mono text-[11px] px-2 py-0.5 bg-sentinel-surface-2 border border-sentinel-border text-sentinel-text/90"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
