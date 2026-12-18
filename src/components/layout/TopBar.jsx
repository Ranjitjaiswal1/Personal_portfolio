import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { D } from '@/data';

export default function TopBar({ onNavigate, onOpenPalette }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const [isMac] = useState(() => {
    if (typeof navigator !== 'undefined') {
      return /Mac|iPod|iPhone|iPad/.test(navigator.platform);
    }
    return false;
  });

  // Close mobile drawer on Escape key or on screen resize to desktop
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleRouteOrSection = (target) => {
    setMobileMenuOpen(false);

    if (target.startsWith('/')) {
      navigate(target);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const routeMap = {
      top: '/',
      whoami: '/about',
      log: '/experience',
      pipeline: '/experience',
      projects: '/projects',
      stack: '/about',
      records: '/about',
      education: '/about',
      'resume-section': '/resume',
      shell: '/terminal',
    };

    const targetRoute = routeMap[target];
    if (targetRoute && location.pathname !== targetRoute) {
      navigate(targetRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(target);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }

    if (onNavigate) {
      onNavigate(target);
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        {/* Left: Window controls & Shell Path with Photo & Title */}
        <div className="topbar-brand">
          <div className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>

          <div
            className="topbar-user-badge"
            onClick={() => handleRouteOrSection('/')}
            title={`${D.portfolioName} (Go to Dashboard)`}
          >
            <img
              src={D.photo}
              alt={D.portfolioName}
              className="topbar-brand-photo"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = D.photoAlt;
              }}
            />
            <div className="topbar-brand-text">
              <span className="brand-name">{D.shortName}</span>
              <span className="brand-badge">PORTFOLIO</span>
            </div>
          </div>

          <div
            className="path"
            onClick={() => handleRouteOrSection('/')}
            title="Go to Home / Dashboard"
          >
            <span className="path-full">{D.handle}@<b>{D.host}</b>:~/portfolio{location.pathname !== '/' ? location.pathname : ''}</span>
            <span className="path-short">~/<b>{location.pathname.replace('/', '') || 'portfolio'}</b></span>
          </div>
        </div>

        {/* Right: Actions, Socials, Search, New Tab Popout, and Mobile Menu Toggle */}
        <div className="topbar-actions">
          <div className="topbar-socials">
            <a
              href={D.github}
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-icon-link github-link"
              title="GitHub Profile (Opens in new tab)"
              aria-label="GitHub Profile"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </a>

            <a
              href={D.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-icon-link linkedin-link"
              title="LinkedIn Profile (Opens in new tab)"
              aria-label="LinkedIn Profile"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.62 1.62 0 0 0-1.62 1.62c0 .9.72 1.62 1.62 1.62.9 0 1.62-.72 1.62-1.62 0-.9-.72-1.62-1.62-1.62Z" />
              </svg>
            </a>

            <a
              href={D.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-icon-link resume-link"
              title="Download / View Resume PDF in Separate Tab (↗)"
              aria-label="Download Resume"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
            </a>

            {/* Open Current Page in New Separate Tab Button */}
            <button
              onClick={() => {
                window.open(window.location.href, '_blank', 'noopener,noreferrer');
              }}
              className="topbar-icon-link popout-link"
              title="Open This Page in New Separate Tab (↗)"
              aria-label="Open in new window"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </button>
          </div>

          {/* Search Trigger Button with Photo */}
          <button
            onClick={onOpenPalette}
            className="kbd-btn search-trigger-btn"
            title="Search Ranjit Kumar Jaiswal Portfolio (Ctrl+K)"
            aria-label="Open Search Command Palette"
          >
            <img
              src={D.photo}
              alt={D.portfolioName}
              className="topbar-avatar"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = D.photoAlt;
              }}
            />
            <span className="search-text">search</span>
            <span className="kbd-shortcut">
              <kbd>{isMac ? '⌘' : 'ctrl'}</kbd>+<kbd>k</kbd>
            </span>
          </button>

          {/* Mobile Hamburger Drawer Toggle (visible on <1024px screens) */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`mobile-menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
            aria-label="Toggle Navigation Menu"
            title={mobileMenuOpen ? 'Close Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            <span className="hamburger-icon" aria-hidden="true">
              <span className="bar bar-1" />
              <span className="bar bar-2" />
              <span className="bar bar-3" />
            </span>
            <span className="menu-btn-label">{mobileMenuOpen ? 'ESC' : 'MENU'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer & Backdrop */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileMenuOpen(false)}>
          <div
            className="mobile-drawer-panel"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            {/* Drawer Header */}
            <div className="drawer-header">
              <div className="drawer-user">
                <img
                  src={D.photo}
                  alt={D.portfolioName}
                  className="drawer-avatar"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = D.photoAlt;
                  }}
                />
                <div className="drawer-user-info">
                  <div className="drawer-name">{D.shortName}</div>
                  <div className="drawer-role">IIIT Sonipat · QA &amp; Software Dev</div>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="drawer-close-btn"
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>

            {/* Quick Action Badges */}
            <div className="drawer-quick-actions">
              <a
                href={D.resume}
                download="Ranjit_Kumar_Jaiswal_Resume.pdf"
                className="drawer-action-btn primary"
              >
                <span>📄</span> Download Resume
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPalette?.();
                }}
                className="drawer-action-btn secondary"
              >
                <span>🔍</span> Search (Ctrl+K)
              </button>
            </div>

            {/* Dedicated Pages Navigation */}
            <div className="drawer-nav-section-title">~/pages_and_routes</div>
            <nav className="drawer-nav-list">
              <button
                onClick={() => handleRouteOrSection('/')}
                className={`drawer-nav-item ${location.pathname === '/' ? 'active' : ''}`}
              >
                <span className="drawer-item-num">00</span>
                <span className="drawer-item-label">⚡ Dashboard (Home)</span>
                <span className="drawer-item-arrow">→</span>
              </button>
              <button
                onClick={() => handleRouteOrSection('/about')}
                className={`drawer-nav-item ${location.pathname === '/about' ? 'active' : ''}`}
              >
                <span className="drawer-item-num">01</span>
                <span className="drawer-item-label">👤 About &amp; Credentials</span>
                <span className="drawer-item-arrow">→</span>
              </button>
              <button
                onClick={() => handleRouteOrSection('/projects')}
                className={`drawer-nav-item ${location.pathname === '/projects' ? 'active' : ''}`}
              >
                <span className="drawer-item-num">06</span>
                <span className="drawer-item-label">🚀 Projects Showcase</span>
                <span className="drawer-item-arrow">→</span>
              </button>
              <button
                onClick={() => handleRouteOrSection('/experience')}
                className={`drawer-nav-item ${location.pathname === '/experience' ? 'active' : ''}`}
              >
                <span className="drawer-item-num">02</span>
                <span className="drawer-item-label">🧪 QA &amp; Experience</span>
                <span className="drawer-item-arrow">→</span>
              </button>
              <button
                onClick={() => handleRouteOrSection('/resume')}
                className={`drawer-nav-item ${location.pathname === '/resume' ? 'active' : ''}`}
              >
                <span className="drawer-item-num">04</span>
                <span className="drawer-item-label">📄 Resume Viewer</span>
                <span className="drawer-item-arrow">→</span>
              </button>
              <button
                onClick={() => handleRouteOrSection('/terminal')}
                className={`drawer-nav-item ${location.pathname === '/terminal' ? 'active' : ''}`}
              >
                <span className="drawer-item-num">10</span>
                <span className="drawer-item-label">💻 Interactive Terminal</span>
                <span className="drawer-item-arrow">→</span>
              </button>
            </nav>

            {/* Contact & Social Footer in Drawer */}
            <div className="drawer-footer">
              <div className="drawer-socials">
                <a
                  href={D.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-social-link"
                >
                  <span>🐙</span> GitHub
                </a>
                <a
                  href={D.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-social-link"
                >
                  <span>💼</span> LinkedIn
                </a>
                <a
                  href={`tel:${D.phoneRaw}`}
                  className="drawer-social-link"
                  title="Call Ranjit"
                >
                  <span>📞</span> Call
                </a>
                <a
                  href="https://wa.me/917004060528"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="drawer-social-link whatsapp-link"
                  title="WhatsApp Ranjit"
                >
                  <span>💬</span> WhatsApp
                </a>
                <button
                  onClick={() => {
                    window.open(window.location.href, '_blank', 'noopener,noreferrer');
                  }}
                  className="drawer-social-link"
                  title="Open this view in new tab"
                >
                  <span>↗</span> New Tab
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
