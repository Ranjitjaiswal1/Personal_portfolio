import React from 'react';
import { NavLink } from 'react-router-dom';

export default function WorkspaceTabs() {
  const tabs = [
    { to: '/', label: 'dashboard.sh', icon: '⚡', num: '00' },
    { to: '/about', label: 'about.md', icon: '👤', num: '01' },
    { to: '/projects', label: 'projects.jsx', icon: '🚀', num: '06' },
    { to: '/experience', label: 'experience.log', icon: '🧪', num: '02' },
    { to: '/resume', label: 'resume.pdf', icon: '📄', num: '04' },
    { to: '/terminal', label: 'terminal.sh', icon: '💻', num: '10' },
  ];

  return (
    <nav className="workspace-tabs-bar" aria-label="Editor workspace tabs">
      <div className="workspace-tabs-container">
        {tabs.map((tab) => (
          <div key={tab.to} className="tab-wrapper">
            <NavLink
              to={tab.to}
              end={tab.to === '/'}
              className={({ isActive }) =>
                `workspace-tab ${isActive ? 'active' : ''}`
              }
              title={`Switch to ${tab.label}`}
            >
              <span className="ws-tab-icon">{tab.icon}</span>
              <span className="ws-tab-num">{tab.num}</span>
              <span className="ws-tab-label">{tab.label}</span>
            </NavLink>
            <a
              href={`#${tab.to}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                const targetUrl = `${window.location.origin}${window.location.pathname}#${tab.to}`;
                window.open(targetUrl, '_blank', 'noopener,noreferrer');
              }}
              className="ws-tab-popout"
              title={`Open ${tab.label} in separate browser tab (↗)`}
              aria-label={`Open ${tab.label} in new tab`}
            >
              ↗
            </a>
          </div>
        ))}
      </div>
    </nav>
  );
}
