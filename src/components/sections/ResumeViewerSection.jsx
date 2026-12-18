import React, { useState } from 'react';
import { SecHead, PanelBar } from '@/components/common';
import { D } from '@/data';

export default function ResumeViewerSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    const url = window.location.origin + D.resume;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="section" id="resume-section">
      <SecHead
        num="04"
        title="RESUME // PDF"
        cmd="view ~/documents/Ranjit_Kumar_Jaiswal_Resume.pdf"
      />

      <div className="panel reveal in">
        <PanelBar title="~/documents/Ranjit_Kumar_Jaiswal_Resume.pdf — [510.7 KB · Portable Document Format]" />

        {/* Toolbar & Resume Actions */}
        <div className="resume-toolbar">
          <div className="resume-meta">
            <span className="file-tag">PDF v1.7</span>
            <span className="meta-name">Ranjit_Kumar_Jaiswal_Resume.pdf</span>
            <span className="status-pill">● VERIFIED &amp; READY TO SHIP</span>
          </div>

          <div className="resume-btns">
            <a
              href={D.resume}
              download="Ranjit_Kumar_Jaiswal_Resume.pdf"
              className="btn primary"
              title="Download Official Resume PDF"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download PDF</span>
            </a>

            <a
              href={D.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              title="Open Resume in new browser tab"
            >
              <span>Fullscreen ↗</span>
            </a>

            <button
              onClick={handleCopyLink}
              className="btn"
              title="Copy link to resume"
            >
              <span>{copied ? '✓ Link Copied' : 'Copy Link'}</span>
            </button>
          </div>
        </div>

        {/* Resume Quick Summary Pills */}
        <div className="resume-summary-grid">
          <div className="resume-summary-card">
            <div className="sum-label">CURRENT STATUS &amp; DEGREE</div>
            <div className="sum-val">B.Tech — Information Technology</div>
            <div className="sum-sub">IIIT Sonipat · 2024 – 2028 (Pursuing)</div>
          </div>

          <div className="resume-summary-card">
            <div className="sum-label">CERTIFIED INTERNSHIP</div>
            <div className="sum-val">UI/UX Testing Analyst · Vaididea</div>
            <div className="sum-sub">
              May–Jul 2026 ·{' '}
              <a
                href={D.certVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--cyan)', borderBottom: '1px dashed var(--cyan)' }}
              >
                {D.certId} ↗
              </a>
            </div>
          </div>

          <div className="resume-summary-card">
            <div className="sum-label">TECH ARSENAL</div>
            <div className="sum-val">C · C++ · Java · Python · SQL · React</div>
            <div className="sum-sub">Node.js · Express · MongoDB · MySQL · UI/UX QA</div>
          </div>

          <div className="resume-summary-card">
            <div className="sum-label">HONORS &amp; CONTACT</div>
            <div className="sum-val">Young Turks 99.09%ile · KYP 85.40%</div>
            <div className="sum-sub">{D.phone} · {D.email}</div>
          </div>
        </div>

        {/* Embedded Interactive PDF Viewer */}
        <div className="resume-embed-container">
          <div className="resume-mobile-card">
            <div className="rm-icon">📄</div>
            <div className="rm-text">
              <div className="rm-title">Official Resume PDF (ATS-Ready)</div>
              <div className="rm-sub">Ranjit Kumar Jaiswal · B.Tech IT IIIT Sonipat</div>
            </div>
            <a
              href={D.resume}
              download="Ranjit_Kumar_Jaiswal_Resume.pdf"
              className="btn primary rm-btn"
            >
              <span>Download PDF ⬇</span>
            </a>
          </div>

          <iframe
            src={`${D.resume}#toolbar=1&navpanes=0`}
            title="Ranjit Kumar Jaiswal Official Resume"
            className="resume-iframe"
          />
          <div className="embed-footer-note">
            <span>Viewing embedded PDF. You can also </span>
            <a href={D.resume} download="Ranjit_Kumar_Jaiswal_Resume.pdf" style={{ color: 'var(--red)', textDecoration: 'underline' }}>
              download the file directly
            </a>
            <span> for offline review or recruitment submissions.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
