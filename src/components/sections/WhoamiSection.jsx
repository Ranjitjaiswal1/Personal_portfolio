import React from 'react';
import { SecHead, PanelBar } from '@/components/common';
import { D } from '@/data';

export default function WhoamiSection() {
  return (
    <section className="section" id="whoami">
      <SecHead num="01" title="WHOAMI & IDENTITY" cmd="cat about.md --verify" />

      <div className="about-grid">
        {/* Left: about.md panel */}
        <div className="panel reveal in">
          <PanelBar title="about.md — // Engineer Overview" />
          <div className="panel-body about-text">
            {D.about.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="whoami-tech-focus">
              <span className="focus-label">CORE DOMAINS:</span>
              <div className="focus-tags">
                {D.focus.map((f) => (
                  <span key={f} className="focus-tag">
                    #{f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Verified Profile Showcase Card & Stats */}
        <div className="whoami-right-col">
          <div className="panel whoami-profile-card reveal in">
            <PanelBar title="identity-token.sig — // Verified Candidate" />
            <div className="panel-body whoami-card-body">
              <div className="whoami-card-header">
                <div className="whoami-avatar-wrap">
                  <img
                    src={D.photo}
                    alt={D.portfolioName}
                    className="whoami-avatar-img"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = D.photoAlt;
                    }}
                  />
                  <span className="whoami-active-beacon" title="Open to Roles" />
                </div>

                <div className="whoami-meta">
                  <div className="whoami-name-row">
                    <span className="whoami-name">{D.shortName}</span>
                    <span className="whoami-verified-pill">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      PORTFOLIO
                    </span>
                  </div>
                  <div className="whoami-role">{D.role}</div>
                  <div className="whoami-institution">
                    🏛️ <b>{D.education.split('—')[1]?.trim() || 'IIIT Sonipat'}</b>
                  </div>
                  <div className="whoami-exp-tag">
                    ⚡ <b>{D.company}</b>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="stats">
            {D.stats.map(([num, accent, label], idx) => (
              <div key={idx} className="panel stat reveal in">
                <div className="stat-n">
                  {num}
                  <em>{accent}</em>
                </div>
                <div className="stat-l">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
