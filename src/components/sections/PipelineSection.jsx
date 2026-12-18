import React from 'react';
import { SecHead, PanelBar } from '@/components/common';

export default function PipelineSection() {
  const nodes = [
    { id: 'n1', x: 20, t: 'User Stories', s: 'PRD & Edge Analysis', hot: false },
    { id: 'n2', x: 215, t: 'Test Matrix', s: 'BVA & Equivalence', hot: false },
    { id: 'n3', x: 410, t: 'Smoke & Sanity', s: 'Core Flow Guards', hot: true },
    { id: 'n4', x: 605, t: 'Postman API', s: 'JSON Contract 200/422', hot: false },
    { id: 'n5', x: 800, t: 'Defect Sign-Off', s: 'Zero Escape Target', hot: true },
  ];

  const wires = [
    { id: 'w1', d: 'M 180 55 L 215 55' },
    { id: 'w2', d: 'M 375 55 L 410 55' },
    { id: 'w3', d: 'M 570 55 L 605 55' },
    { id: 'w4', d: 'M 765 55 L 800 55' },
  ];

  return (
    <section className="section" id="pipeline">
      <SecHead num="04" title="QA TEST PIPELINE" cmd="systemctl status qa-pipeline.service" />

      <div className="panel reveal in">
        <PanelBar title="qa-test-execution-pipeline · live" />
        <div className="panel-body">
          <div className="mobile-scroll-cue">
            <span>← swipe horizontally to explore full QA pipeline →</span>
          </div>
          <div className="pipe-wrap">
            <svg
              className="pipe"
              viewBox="0 0 1000 120"
              role="img"
              aria-label="QA Test Pipeline Architecture"
            >
              {/* Wires with animated packets */}
              {wires.map((wire, idx) => (
                <g key={wire.id}>
                  <path id={wire.id} className="wire" d={wire.d} />
                  {[0, 0.6].map((offset) => (
                    <circle key={offset} className="pkt" r="3.5">
                      <animateMotion
                        dur="1.4s"
                        repeatCount="indefinite"
                        begin={`${idx * 0.25 + offset}s`}
                      >
                        <mpath href={`#${wire.id}`} />
                      </animateMotion>
                    </circle>
                  ))}
                </g>
              ))}

              {/* Pipeline Nodes */}
              {nodes.map((node) => (
                <g key={node.id} className={`node ${node.hot ? 'hot' : ''}`}>
                  <rect x={node.x} y="22" width="160" height="66" rx="8" />
                  <text className="t" x={node.x + 14} y="51">
                    {node.t}
                  </text>
                  <text className="s" x={node.x + 14} y="72">
                    {node.s}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="pipe-legend">
            <span><b>source</b> User Stories & PRD Acceptance Criteria</span>
            <span><b>design</b> Boundary Value Analysis & Test Scenarios</span>
            <span><b>execution</b> Smoke, Regression & Edge-Case Pass</span>
            <span><b>validation</b> Postman REST API Schema Contracts</span>
            <span><b>delivery</b> Release Sign-Off & Zero Defects</span>
          </div>
        </div>
      </div>
    </section>
  );
}
