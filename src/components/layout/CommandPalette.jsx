import React, { useState, useEffect, useRef, useMemo } from 'react';
import { navSections, D } from '@/data';

export default function CommandPalette({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => [
    {
      type: 'profile',
      id: 'profile-main',
      title: `${D.portfolioName} — Official Profile & Credentials`,
      subtitle: `B.Tech IT @ IIIT Sonipat · Software QA & Full-Stack Developer`,
      hint: 'ranjit-profile.jpg',
      icon: '👤',
      hasAvatar: true,
      tag: 'FEATURED',
      keywords: 'ranjit kumar jaiswal portfolio photo picture image profile about whoami iiit sonipat qa developer',
      action: () => onNavigate('top'),
    },
    {
      type: 'photo',
      id: 'photo-card',
      title: `View Ranjit Kumar Jaiswal's High-Res Portrait & ID`,
      subtitle: `Verified profile photo (ranjit-profile.jpg) · Cyber Sapphire Edition`,
      hint: '/ranjit-profile.jpg',
      icon: '🖼️',
      hasAvatar: true,
      tag: 'PHOTO',
      keywords: 'photo pic image avatar face portrait ranjit kumar jaiswal picture',
      action: () => window.open(D.photo, '_blank'),
    },
    {
      type: 'project',
      id: 'proj-vaididea',
      title: 'UI/UX Testing Analyst Intern — Vaididea Healthcare (May–Jul 2026)',
      subtitle: 'Tested 10 connected portals & patient mobile app (TRL 6 prototype) · patient & provider flows',
      hint: 'vaididea.in ↗',
      icon: '🧪',
      tag: 'INTERNSHIP',
      keywords: 'vaididea qa testing manual testing bug reports ui ux healthcare trl 6',
      action: () => window.open('https://vaididea.in', '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'action',
      id: 'cert-vaididea',
      title: 'Certificate PDF: Vaididea UI/UX Testing Analyst (VHPL/INT/2026/003) ↗',
      subtitle: 'Vaididea Healthcare Pvt. Ltd. · Issued 01 Dec 2026 · Signed by Nayan Prakash, Director',
      hint: '/certificates/vaididea-internship-certificate.pdf',
      icon: '🏅',
      tag: 'CERT PDF',
      keywords: 'certificate internship vaididea vhpl int 2026 003 verify credential nayan prakash pdf',
      action: () => window.open('/certificates/vaididea-internship-certificate.pdf', '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'action',
      id: 'cert-young-turks',
      title: 'Certificate PDF: Naukri Campus Young Turks 2025 (99.09 %ile) ↗',
      subtitle: 'Certificate ID: 68d9c179782243438972c08d · 29 Sep 2025',
      hint: '/certificates/young-turks-2025-certificate.pdf',
      icon: '🏆',
      tag: 'CERT PDF',
      keywords: 'young turks naukri 99.09 percentile merit certificate pdf 68d9c179782243438972c08d',
      action: () => window.open('/certificates/young-turks-2025-certificate.pdf', '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'action',
      id: 'cert-kyp',
      title: 'Certificate PDF: Kushal Yuva Program (KYP · BSDM Bihar) ↗',
      subtitle: 'Verify No: 3395956923071451 · BS-CIT 80.73% · BS-CLS 93.47% · BS-CSS 85.40%',
      hint: '/certificates/kyp-bsdm-certificate.pdf',
      icon: '📜',
      tag: 'CERT PDF',
      keywords: 'kushal yuva program kyp bsdm scvt bihar certificate pdf 3395956923071451',
      action: () => window.open('/certificates/kyp-bsdm-certificate.pdf', '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'project',
      id: 'proj-sjfh',
      title: 'Project: SJFH (Shree Jaiswal Furniture House) ↗',
      subtitle: 'Modern React e-commerce showcase with animated catalog & responsive layout',
      hint: 'github.com/Ranjitjaiswal1/SJFH',
      icon: '🛋️',
      tag: 'REACT APP',
      keywords: 'sjfh shree jaiswal furniture react project store',
      action: () => window.open('https://github.com/Ranjitjaiswal1/SJFH', '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'project',
      id: 'proj-converter',
      title: 'Project: Scientific Unit Converter Pro ↗',
      subtitle: 'Real-time multi-dimensional scientific conversions & mathematical precision',
      hint: 'Scientific_unit_converter',
      icon: '📐',
      tag: 'WEB APP',
      keywords: 'scientific unit converter math physics measurement',
      action: () => window.open('https://github.com/Ranjitjaiswal1/Scientific_unit_converter', '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'project',
      id: 'proj-tictoe',
      title: 'Project: Cyber Tic-Tac-Toe (Minimax AI) ↗',
      subtitle: 'Terminal neon themed game with unbeatable Minimax heuristic algorithm',
      hint: 'Tic-Toe (AI)',
      icon: '🎮',
      tag: 'AI / GAME',
      keywords: 'tic tac toe game minimax ai artificial intelligence',
      action: () => window.open('https://github.com/Ranjitjaiswal1/Tic-Toe', '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'project',
      id: 'proj-food',
      title: 'Project: Delicious Food Ordering Web Application ↗',
      subtitle: 'Full-featured food delivery portal with dynamic cart and filterable menu',
      hint: 'website-of-delicious-food',
      icon: '🍔',
      tag: 'WEB APP',
      keywords: 'delicious food restaurant order cart menu',
      action: () => window.open('https://github.com/Ranjitjaiswal1/website-of-delicious-food', '_blank', 'noopener,noreferrer'),
    },
    ...navSections.map((sec) => ({
      type: 'section',
      id: `sec-${sec.id}`,
      title: `Navigate: Section ${sec.num} // ${sec.label.toUpperCase()}`,
      subtitle: `Scroll to ${sec.label} section on the dashboard`,
      hint: `#${sec.id}`,
      icon: '📌',
      tag: 'SECTION',
      keywords: `${sec.label} ${sec.num} section navigate jump to`,
      action: () => onNavigate(sec.id),
    })),
    {
      type: 'action',
      id: 'resume-pdf',
      title: `Download Ranjit Kumar Jaiswal's QA Resume (PDF)`,
      subtitle: `Complete resume with academic credentials, skills, and projects`,
      hint: '/resume.pdf',
      icon: '📄',
      tag: 'RESUME',
      keywords: 'resume cv curriculum vitae pdf download credentials experience',
      action: () => { window.open(D.resume, '_blank'); },
    },
    {
      type: 'action',
      id: 'linkedin-act',
      title: 'LinkedIn: Ranjit Kumar Jaiswal Profile ↗',
      subtitle: 'Connect professionally on LinkedIn network',
      hint: 'linkedin.com/in/ranjit-kumar-jaiswal',
      icon: '💼',
      tag: 'SOCIAL',
      keywords: 'linkedin connect network professional profile ranjit kumar jaiswal',
      action: () => window.open(D.linkedin, '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'action',
      id: 'github-act',
      title: 'GitHub: @Ranjitjaiswal1 Repositories ↗',
      subtitle: 'Explore code repositories, commits, and open-source contributions',
      hint: 'github.com/Ranjitjaiswal1',
      icon: '🐙',
      tag: 'CODE',
      keywords: 'github code repo git commit source',
      action: () => window.open(D.github, '_blank', 'noopener,noreferrer'),
    },
    {
      type: 'action',
      id: 'shell-contact',
      title: 'Interactive Terminal Shell Contact Session',
      subtitle: 'Run commands, send direct message, or execute ./contact.sh',
      hint: '#shell',
      icon: '⚡',
      tag: 'TERMINAL',
      keywords: 'terminal shell bash contact message email message command cli',
      action: () => onNavigate('shell'),
    },
    {
      type: 'action',
      id: 'phone-act',
      title: `Call / WhatsApp: ${D.phone}`,
      subtitle: `Direct communication line with Ranjit Kumar Jaiswal`,
      hint: D.phone,
      icon: '📞',
      tag: 'CONTACT',
      keywords: 'phone call mobile whatsapp contact 7004060528',
      action: () => { window.open(`tel:${D.phoneRaw}`, '_self'); },
    },
    {
      type: 'action',
      id: 'email-act',
      title: `Email: ${D.email}`,
      subtitle: `Send an email inquiry for full-time roles or QA projects`,
      hint: D.email,
      icon: '✉️',
      tag: 'EMAIL',
      keywords: 'email mail contact write inquiry ranjitjaiswal321',
      action: () => { window.open(`mailto:${D.email}`, '_self'); },
    },
  ], [onNavigate]);

  const filtered = useMemo(() => {
    if (!query.trim()) return actions;
    const q = query.toLowerCase().trim();
    return actions.filter((act) =>
      act.title.toLowerCase().includes(q) ||
      act.hint.toLowerCase().includes(q) ||
      (act.subtitle && act.subtitle.toLowerCase().includes(q)) ||
      (act.keywords && act.keywords.toLowerCase().includes(q))
    );
  }, [actions, query]);

  const isPhotoSearch = useMemo(() => {
    const q = query.toLowerCase().trim();
    return ['photo', 'pic', 'image', 'avatar', 'face', 'portrait', 'ranjit', 'jaiswal'].some((k) => q.includes(k));
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filtered.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action();
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="pal-back" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search Ranjit Kumar Jaiswal Portfolio">
      <div className="pal panel" onClick={(e) => e.stopPropagation()} onKeyDown={handleKeyDown}>
        
        {/* Prominent Search Header with Ranjit's Photo & Verified Badge */}
        <div className="pal-user-header">
          <div className="pal-avatar-container">
            <img
              src={D.photo}
              alt="Ranjit Kumar Jaiswal Portfolio"
              className="pal-user-avatar"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = D.photoAlt;
              }}
            />
            <span className="pal-avatar-beacon" title="Online / Open to Work" />
          </div>

          <div className="pal-user-info">
            <div className="pal-user-title-row">
              <span className="pal-user-name">{D.portfolioName}</span>
              <span className="pal-verified-badge" title="Verified Portfolio Owner">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
                VERIFIED
              </span>
            </div>
            <div className="pal-user-role">
              {D.role} · <span className="pal-college">{D.education.split('—')[1]?.trim() || 'IIIT Sonipat'}</span>
            </div>
          </div>

          <div className="pal-header-actions">
            <span className="pal-status-badge">
              <span className="status-indicator-dot" />
              OPEN TO ROLES
            </span>
            <button
              type="button"
              className="pal-close-btn"
              onClick={onClose}
              aria-label="Close search"
              title="Close (Esc)"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Quick Shortcut Buttons */}
        <div className="pal-quick-bar">
          <button
            type="button"
            className="pal-quick-btn"
            onClick={() => { onNavigate('top'); onClose(); }}
          >
            <span>👤</span> Whoami
          </button>
          <button
            type="button"
            className="pal-quick-btn"
            onClick={() => { onNavigate('projects'); onClose(); }}
          >
            <span>🚀</span> Projects
          </button>
          <button
            type="button"
            className="pal-quick-btn"
            onClick={() => { onNavigate('resume-section'); onClose(); }}
          >
            <span>📄</span> Resume
          </button>
          <button
            type="button"
            className="pal-quick-btn"
            onClick={() => { onNavigate('shell'); onClose(); }}
          >
            <span>⚡</span> Terminal Shell
          </button>
        </div>

        {/* Live Search Input */}
        <div className="pal-input-wrap">
          <span className="pal-input-icon">🔍</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder='Search "Ranjit Kumar Jaiswal Portfolio", photo, projects, skills...'
            aria-label="Search Ranjit Kumar Jaiswal Portfolio"
            spellCheck="false"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className="pal-clear-btn"
              onClick={() => setQuery('')}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Featured Photo Showcase Card when searching for photo / profile / ranjit */}
        {isPhotoSearch && (
          <div className="pal-photo-spotlight">
            <div className="pal-spotlight-inner">
              <img
                src={D.photo}
                alt="Ranjit Kumar Jaiswal"
                className="pal-spotlight-img"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = D.photoAlt;
                }}
              />
              <div className="pal-spotlight-meta">
                <div className="pal-spotlight-title">{D.portfolioName}</div>
                <div className="pal-spotlight-sub">{D.name} · {D.role}</div>
                <div className="pal-spotlight-desc">
                  Indian Institute of Information Technology, Sonipat (IIIT Sonipat)
                </div>
                <div className="pal-spotlight-actions">
                  <a
                    href={D.photo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pal-spotlight-link primary"
                  >
                    View Full Image ↗
                  </a>
                  <a
                    href={D.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pal-spotlight-link secondary"
                  >
                    Download Resume PDF 📄
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Search Results List */}
        <ul className="pal-list">
          {filtered.length === 0 ? (
            <li className="pal-empty">
              <span>No commands or items found matching "{query}".</span>
              <span className="pal-empty-hint">Try searching "photo", "profile", "projects", or "resume".</span>
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li
                key={item.id}
                className={`pal-item ${idx === selectedIndex ? 'sel' : ''}`}
                onClick={() => {
                  item.action();
                  onClose();
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <div className="pal-item-left">
                  {item.hasAvatar ? (
                    <img
                      src={D.photo}
                      alt="Ranjit Kumar Jaiswal"
                      className="pal-item-avatar"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = D.photoAlt;
                      }}
                    />
                  ) : (
                    <span className="pal-item-icon">{item.icon}</span>
                  )}
                  <div className="pal-item-text">
                    <div className="pal-item-title-row">
                      <span className="pal-item-title">{item.title}</span>
                      {item.tag && <span className="pal-item-tag">{item.tag}</span>}
                    </div>
                    {item.subtitle && <span className="pal-item-sub">{item.subtitle}</span>}
                  </div>
                </div>
                <span className="pal-item-hint">{item.hint}</span>
              </li>
            ))
          )}
        </ul>

        {/* Footer Navigation Bar */}
        <div className="pal-foot">
          <div className="pal-foot-keys">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>↵</kbd> select</span>
            <span><kbd>esc</kbd> close</span>
          </div>
          <span className="pal-foot-brand">
            {D.portfolioName} · {D.company.split('·')[0]?.trim()}
          </span>
        </div>
      </div>
    </div>
  );
}
