import { useState } from 'react';
import { motion } from 'framer-motion';

const SYSTEM_NODES = [
  {
    id: 'client',
    index: '01',
    layer: 'PRESENTATION',
    title: 'React Interface Layer',
    spec: 'Component Architecture · Responsive UI',
  },
  {
    id: 'api',
    index: '02',
    layer: 'APPLICATION',
    title: 'REST API & Business Logic',
    spec: 'Node.js · Express.js · Validation',
  },
  {
    id: 'data',
    index: '03',
    layer: 'PERSISTENCE',
    title: 'Structured Data Layer',
    spec: 'MongoDB · MySQL · Schema Design',
  },
];

export function HeroVisual() {
  const [activeLayer, setActiveLayer] = useState('api');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[440px] lg:ml-auto lg:mr-0"
      aria-label="Interactive software architecture schematic"
    >
      {/* Subtle Architectural Outer Frame */}
      <div className="relative border border-line bg-surface-elevated p-5 sm:p-6">
        {/* Corner Registration Marks */}
        <span className="absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-ink" />
        <span className="absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2 border-ink" />
        <span className="absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-ink" />
        <span className="absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-ink" />

        {/* Header Row */}
        <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 border border-ink bg-ink" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-secondary">
              SYSTEM_TOPOLOGY
            </span>
          </div>
          <span className="font-mono text-[11px] text-ink-muted">FULL-STACK</span>
        </div>

        {/* Geometric Wireframe SVG Header */}
        <div className="mb-5 overflow-hidden border border-line bg-surface p-4">
          <svg
            viewBox="0 0 360 110"
            className="h-24 w-full text-ink"
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle horizontal reference axes */}
            <line x1="12" y1="55" x2="348" y2="55" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />
            <line x1="180" y1="8" x2="180" y2="102" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />

            {/* Left Isometric Module */}
            <polygon
              points="40,30 92,14 144,30 92,46"
              stroke="currentColor"
              strokeWidth={activeLayer === 'client' ? '1.6' : '1'}
              strokeOpacity={activeLayer === 'client' ? '1' : '0.45'}
            />
            <polygon
              points="40,30 92,46 92,84 40,68"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity={activeLayer === 'client' ? '0.85' : '0.3'}
            />
            <polygon
              points="144,30 92,46 92,84 144,68"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity={activeLayer === 'client' ? '0.85' : '0.3'}
            />

            {/* Connecting Signal Line 1 */}
            <line x1="144" y1="48" x2="176" y2="48" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="160" cy="48" r="2.5" fill="currentColor" />

            {/* Center Core Module */}
            <rect
              x="176"
              y="22"
              width="58"
              height="58"
              stroke="currentColor"
              strokeWidth={activeLayer === 'api' ? '1.6' : '1'}
              strokeOpacity={activeLayer === 'api' ? '1' : '0.5'}
            />
            <rect
              x="186"
              y="32"
              width="38"
              height="38"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity={activeLayer === 'api' ? '0.9' : '0.3'}
            />
            <circle cx="205" cy="51" r="4" fill="currentColor" fillOpacity={activeLayer === 'api' ? '1' : '0.45'} />

            {/* Connecting Signal Line 2 */}
            <line x1="234" y1="48" x2="264" y2="48" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="249" cy="48" r="2.5" fill="currentColor" />

            {/* Right Persistence Cylinder/Stack */}
            <ellipse
              cx="296"
              cy="32"
              rx="32"
              ry="10"
              stroke="currentColor"
              strokeWidth={activeLayer === 'data' ? '1.6' : '1'}
              strokeOpacity={activeLayer === 'data' ? '1' : '0.45'}
            />
            <path
              d="M264 32 V72 C264 77.5 278.3 82 296 82 C313.7 82 328 77.5 328 72 V32"
              stroke="currentColor"
              strokeWidth={activeLayer === 'data' ? '1.6' : '1'}
              strokeOpacity={activeLayer === 'data' ? '0.95' : '0.4'}
            />
            <path
              d="M264 52 C264 57.5 278.3 62 296 62 C313.7 62 328 57.5 328 52"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
          </svg>
        </div>

        {/* Interactive Architectural Layers */}
        <div className="space-y-2.5">
          {SYSTEM_NODES.map((node) => {
            const isSelected = activeLayer === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveLayer(node.id)}
                onMouseEnter={() => setActiveLayer(node.id)}
                className={`group w-full border p-3.5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-ink bg-surface'
                    : 'border-line bg-transparent hover:border-line-strong'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    {node.index} // {node.layer}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 transition-colors ${
                      isSelected ? 'bg-ink' : 'bg-line-strong'
                    }`}
                  />
                </div>
                <p className="mt-1 font-display text-sm font-semibold text-ink">
                  {node.title}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-secondary">
                  {node.spec}
                </p>
              </button>
            );
          })}
        </div>

        {/* Footer Metadata */}
        <div className="mt-5 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-ink-muted">
          <span>B.TECH CSE (AI &amp; ML)</span>
          <span>2024 – 2028</span>
        </div>
      </div>
    </motion.div>
  );
}
