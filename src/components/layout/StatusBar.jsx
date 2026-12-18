import React, { useState, useEffect } from 'react';
import { D, navSections } from '@/data';

const currentYear = new Date().getFullYear();

export default function StatusBar({ onNavigate, onOpenPalette }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toTimeString().split(' ')[0]);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="site-footer-wrapper">
      {/* Upper Developer Footer Card */}
      <div className="site-footer-main">
        <div className="footer-container">
          {/* Identity & Bio with Photo */}
          <div className="footer-col footer-brand">
            <div className="footer-user-row">
              <img
                src={D.photo}
                alt={D.portfolioName}
                className="footer-brand-photo"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = D.photoAlt;
                }}
              />
              <div>
                <div className="footer-logo">
                  <span className="footer-name">{D.shortName}</span>
                </div>
                <div className="footer-portfolio-tag">{D.portfolioName}</div>
              </div>
            </div>
            <div className="footer-role">{D.role}</div>
            <div className="footer-edu">{D.education}</div>
            <div className="footer-status">
              <span className="status-dot" />
              <span>Available for Software Dev &amp; QA Roles</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="footer-col">
            <div className="footer-col-title">~/navigation</div>
            <ul className="footer-links">
              {navSections.slice(0, 5).map((sec) => (
                <li key={sec.id}>
                  <button
                    onClick={() => onNavigate && onNavigate(sec.id)}
                    className="footer-nav-btn"
                  >
                    <span>{sec.num}</span> {sec.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects & Sections */}
          <div className="footer-col">
            <div className="footer-col-title">~/work_and_code</div>
            <ul className="footer-links">
              <li>
                <button onClick={() => onNavigate && onNavigate('projects')} className="footer-nav-btn">
                  <span>06</span> projects
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate && onNavigate('stack')} className="footer-nav-btn">
                  <span>07</span> stack
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate && onNavigate('resume-section')} className="footer-nav-btn">
                  <span>04</span> resume.pdf
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate && onNavigate('shell')} className="footer-nav-btn">
                  <span>10</span> terminal
                </button>
              </li>
              <li>
                <a href={D.github} target="_blank" rel="noopener noreferrer" className="footer-ext-link">
                  <span>🐙</span> github.com/Ranjitjaiswal1 ↗
                </a>
              </li>
              <li>
                <a href={D.linkedin} target="_blank" rel="noopener noreferrer" className="footer-ext-link">
                  <span>💼</span> linkedin profile ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct Channels */}
          <div className="footer-col">
            <div className="footer-col-title">~/channels</div>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <span className="c-lbl">EMAIL</span>
                <a href={`mailto:${D.email}`}>{D.email}</a>
              </div>
              <div className="footer-contact-item">
                <span className="c-lbl">PHONE</span>
                <a href={`tel:${D.phoneRaw}`}>{D.phone}</a>
              </div>
              <div className="footer-contact-item">
                <span className="c-lbl">BASE</span>
                <span>{D.base}</span>
              </div>
              <div className="footer-contact-item">
                <span className="c-lbl">RESUME</span>
                <a href={D.resume} download="Ranjit_Kumar_Jaiswal_Resume.pdf" className="footer-dl-link">
                  Download PDF (510.7 KB) ⬇
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Micro Line */}
        <div className="footer-bottom-line">
          <span>© {currentYear} {D.portfolioName} · All rights reserved.</span>
          <span>Designed with Cyber Sapphire &amp; Neon Terminal Precision.</span>
        </div>
      </div>

      {/* Sleek Powerline / Vim Tmux Bottom Status Bar */}
      <div className="statusbar">
        <div className="statusbar-inner">
          <div className="sb red">NORMAL</div>
          <div className="sb host-tag">{D.handle}@{D.host}</div>
          <div className="sb git-tag">git:(main)</div>
          <div className="sb utf-tag">UTF-8</div>
          <div className="sb grow status-msg">
            <span className="dot-ok">●</span> 100% test pass · zero defect escapes
          </div>
          <a
            href={D.github}
            target="_blank"
            rel="noopener noreferrer"
            className="sb sb-link"
            title="Open GitHub Profile"
          >
            gh:Ranjitjaiswal1
          </a>
          <a
            href={D.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="sb sb-link linkedin"
            title="Open LinkedIn Profile"
          >
            in:ranjit-kumar-jaiswal
          </a>
          <div className="sb time-tag">{time}</div>
          <div className="sb kbd-trigger" onClick={onOpenPalette} title="Open Command Palette (Ctrl+K)">
            <span className="kb-desk">ctrl+k for commands</span>
            <span className="kb-mob">ctrl+k</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
