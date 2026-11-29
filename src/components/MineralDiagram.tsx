import React, { useState } from 'react';
import { mineralNodes } from '../data/minerals';

export const MineralDiagram: React.FC = () => {
  const [activePin, setActivePin] = useState<string | null>(null);

  const leftNodes = mineralNodes.filter(n => n.side === 'left');
  const rightNodes = mineralNodes.filter(n => n.side === 'right');

  return (
    <section className="mineral-diagram-section" id="composition-diagram">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">What's Inside</span>
          <h2 className="section-title">Harmonic Mineral Composition</h2>
          <p className="section-desc">
            Enriched through 30 years of subterranean filtration through virgin mountain granite. Perfect electrolyte balance with a silky, non-acidic finish.
          </p>
        </div>

        <div className="mineral-diagram-grid">
          {/* Left Column */}
          <div className="mineral-col left">
            {leftNodes.map(node => (
              <div
                key={node.id}
                className={`mineral-node-card ${activePin === node.id ? 'active' : ''}`}
                onMouseEnter={() => setActivePin(node.id)}
                onMouseLeave={() => setActivePin(null)}
              >
                <div className="mineral-node-title">{node.name} ({node.symbol})</div>
                <div className="mineral-node-val">{node.val} {node.unit}</div>
                <p className="mineral-node-desc">{node.desc}</p>
              </div>
            ))}
          </div>

          {/* Center Visual & Orbiting Ion Pins */}
          <div className="mineral-center-visual">
            <div className="mineral-center-glow"></div>

            {mineralNodes.map(node => (
              <div
                key={node.id}
                className={`ion-pin ${node.pinClass} ${activePin === node.id ? 'active' : ''}`}
                onMouseEnter={() => setActivePin(node.id)}
                onMouseLeave={() => setActivePin(null)}
                title={`${node.name}: ${node.val} ${node.unit}`}
              >
                {node.symbol}
              </div>
            ))}

            <img
              src="/images/bottle_500_floating_nobg.webp"
              alt="ZAHH Natural Mineral Balance Bottle"
              className="mineral-center-bottle"
              loading="eager"
              decoding="async"
              width="280"
              height="440"
            />
          </div>

          {/* Right Column */}
          <div className="mineral-col right">
            {rightNodes.map(node => (
              <div
                key={node.id}
                className={`mineral-node-card ${activePin === node.id ? 'active' : ''}`}
                onMouseEnter={() => setActivePin(node.id)}
                onMouseLeave={() => setActivePin(null)}
              >
                <div className="mineral-node-title">{node.name} ({node.symbol})</div>
                <div className="mineral-node-val">{node.val} {node.unit}</div>
                <p className="mineral-node-desc">{node.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
