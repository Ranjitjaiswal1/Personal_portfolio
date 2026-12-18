import React, { useState, useEffect } from 'react';
import { D } from '@/data';

export default function TerminalHero({ onNavigate }) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullText = D.tagline[taglineIndex];
    let timer;

    if (!isDeleting) {
      if (displayText.length < currentFullText.length) {
        timer = setTimeout(() => {
          setDisplayText(currentFullText.slice(0, displayText.length + 1));
        }, 55);
      } else {
        timer = setTimeout(() => setIsDeleting(true), 2400);
      }
    } else {
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentFullText.slice(0, displayText.length - 1));
        }, 25);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(false);
          setTaglineIndex((prev) => (prev + 1) % D.tagline.length);
        }, 150);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, taglineIndex]);

  return (
    <section className="section hero" id="top">
      <div className="hero-grid">
        {/* Left Column */}
        <div>
          <div className="prompt-line">
            <span className="p">{D.handle}@<b>{D.host}</b>:~$</span> whoami --portfolio
          </div>

          <div className="portfolio-badge-pill">
            <span className="live-dot" /> {(D.portfolioName || D.name).toUpperCase()} · QA & DEV
          </div>

          <h1 className="glitch" data-text="RANJIT KUMAR JAISWAL">
            RANJIT KUMAR<br />
            <span className="accent">JAISWAL</span>
          </h1>

          <div className="typed">
            <span style={{ color: 'var(--mute)' }}>// </span>
            {displayText}
            <span className="cursor" />
          </div>

          <p className="hero-about">
            IT undergraduate at <b>IIIT Sonipat</b> with certified <b>UI/UX Testing &amp; Quality Analysis</b> internship experience at <b>Vaididea Healthcare</b> (10 connected portals + patient mobile app, TRL 6) — building and testing reliable full-stack applications.
          </p>

          <div className="btns">
            <a
              className="btn primary"
              href={D.resume}
              download="Ranjit_Kumar_Jaiswal_QA_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="g">$</span> ./resume.pdf
            </a>

            <a
              className="btn"
              href={D.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="g">$</span> git clone github
            </a>

            <a
              className="btn"
              href={D.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="g">$</span> ssh linkedin
            </a>

            <a
              className="btn"
              href={`tel:${D.phoneRaw}`}
              title={`Call Ranjit: ${D.phone}`}
            >
              <span className="g">$</span> tel {D.phone}
            </a>

            <button
              className="btn"
              onClick={() => onNavigate('shell')}
            >
              <span className="g">$</span> ./contact.sh
            </button>
          </div>

          <div className="scroll-hint kb-desk">
            ↓ scroll · <kbd>ctrl</kbd>+<kbd>k</kbd> for commands · <kbd>0</kbd>–<kbd>9</kbd> to jump
          </div>
        </div>

        {/* Right Column: profile.yaml panel */}
        <div className="panel">
          <div className="panel-bar">
            <span className="dots" aria-hidden="true">
              <i /><i /><i />
            </span>
            <span>~/profile.yaml</span>
          </div>

          <div className="panel-body yaml">
            <div className="avatar-wrap">
              <div className="avatar-box">
                <img
                  className="avatar"
                  src={D.photo}
                  alt={D.portfolioName}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = D.photoAlt;
                  }}
                />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 16 }}>{D.name}</div>
                <div style={{ color: 'var(--cyan)', fontSize: 11.5, fontFamily: 'var(--mono)', marginTop: 1 }}>{D.portfolioName}</div>
                <div style={{ color: 'var(--dim)', fontSize: 12, marginTop: 2 }}>{D.role}</div>
                <div className="status" style={{ marginTop: 4 }}>
                  <i />
                  <span>{D.status}</span>
                </div>
              </div>
            </div>

            {/* Quick 1-click Social Badges */}
            <div className="yaml-social-pills" style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', margin: '8px 0 12px' }}>
              <a href={D.github} target="_blank" rel="noopener noreferrer" className="badge-link" title="GitHub">
                <span>🐙</span> github
              </a>
              <a href={D.linkedin} target="_blank" rel="noopener noreferrer" className="badge-link" title="LinkedIn">
                <span>💼</span> linkedin
              </a>
              <a href={`mailto:${D.email}`} className="badge-link" title="Email">
                <span>✉️</span> email
              </a>
              <a href={`tel:${D.phoneRaw}`} className="badge-link" title="Phone">
                <span>📞</span> +91 7004060528
              </a>
            </div>

            <div>
              <span className="k">name</span>:      <span className="s">{D.name}</span>
            </div>
            <div>
              <span className="k">role</span>:      <span className="s">{D.role}</span>
            </div>
            <div>
              <span className="k">github</span>:    <a href={D.github} target="_blank" rel="noopener noreferrer" className="yaml-link">"{D.github}"</a>
            </div>
            <div>
              <span className="k">linkedin</span>:  <a href={D.linkedin} target="_blank" rel="noopener noreferrer" className="yaml-link">"{D.linkedin}"</a>
            </div>
            <div>
              <span className="k">email</span>:     <a href={`mailto:${D.email}`} className="yaml-link">"{D.email}"</a>
            </div>
            <div>
              <span className="k">phone</span>:     <a href={`tel:${D.phoneRaw}`} className="yaml-link">"{D.phone}"</a>
            </div>
            <div>
              <span className="k">focus</span>:     [
              {D.focus.map((item, idx) => (
                <span key={item}>
                  <span className="s">"{item}"</span>
                  {idx < D.focus.length - 1 ? ', ' : ''}
                </span>
              ))}
              ]
            </div>
            <div>
              <span className="k">base</span>:      <span className="s">{D.base}</span>
            </div>
            <div>
              <span className="k">education</span>: <span className="s">{D.education}</span>
            </div>
            <div>
              <span className="k">intern_id</span>: <a href={D.certVerifyUrl} target="_blank" rel="noopener noreferrer" className="yaml-link">"{D.certId}"</a> <span className="c"># Vaididea Healthcare</span>
            </div>
            <div>
              <span className="k">merit</span>:     <span className="n">99.09%ile</span> <span className="c"># Naukri Young Turks 2025</span>
            </div>
            <div>
              <span className="k">philosophy</span>: <span className="s">"curious by nature · thorough by design"</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
