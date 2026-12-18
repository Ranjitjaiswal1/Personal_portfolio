import React, { useState } from 'react';
import { SecHead } from '@/components/common';
import { projectsList } from '@/data';

export default function ProjectsSection({ onNavigate }) {
  const [kindFilter, setKindFilter] = useState('all');

  const kinds = ['all', 'fullstack', 'react', 'games', 'responsive', 'qa-testing'];

  const filtered = kindFilter === 'all'
    ? projectsList
    : projectsList.filter((p) => p.kind === kindFilter);

  return (
    <section className="section" id="projects">
      <SecHead
        num="06"
        title="PROJECTS // GITHUB"
        cmd={`git fetch origin && ls -la ~/projects --filter=${kindFilter}`}
      />

      {/* Filter Row */}
      <div className="filters reveal in">
        <span>--filter=</span>
        {kinds.map((k) => (
          <button
            key={k}
            className={`filter ${kindFilter === k ? 'on' : ''}`}
            onClick={() => setKindFilter(k)}
          >
            {k}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="proj-grid">
        {filtered.map((proj) => (
          <article
            key={proj.id}
            className={`panel proj reveal in ${proj.featured ? 'featured' : ''}`}
          >
            <div className="panel-body">
              <div className="perm" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>-rwxr-xr-x 1 <b>ranjit</b> github</span>
                <span className="p-kind-badge">[{proj.kind}]</span>
              </div>

              <div className="p-name">{proj.name}</div>
              <div className="p-blurb">{proj.blurb}</div>
              
              {/* Detailed Project Explanation */}
              <p className="p-detail">{proj.detail}</p>

              {/* Key Features Bullet List */}
              {proj.features && (
                <ul className="p-features">
                  {proj.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              )}

              {/* Tech Stack Chips */}
              {proj.tech && (
                <div className="p-tech-chips">
                  {proj.tech.map((t, idx) => (
                    <span key={idx} className="p-chip">{t}</span>
                  ))}
                </div>
              )}

              {/* Data Flow Pipeline */}
              <div className="flow">
                {proj.flow.map((item, idx) => (
                  <React.Fragment key={idx}>
                    <span>{item}</span>
                    {idx < proj.flow.length - 1 && <i>→</i>}
                  </React.Fragment>
                ))}
              </div>

              {/* Pinned Links (Glowing Pink GitHub & Live Actions) */}
              <div className="p-links">
                {proj.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href || `#${link.action}`}
                    target={link.href?.startsWith('http') ? '_blank' : '_self'}
                    rel={link.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    onClick={(e) => {
                      if (link.action) {
                        e.preventDefault();
                        onNavigate(link.action);
                      }
                    }}
                    className={link.isPink ? 'pink-link' : ''}
                    title={link.href ? `Open ${link.href}` : `Jump to ${link.action}`}
                  >
                    {link.isPink && (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    )}
                    [{link.label}]
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
