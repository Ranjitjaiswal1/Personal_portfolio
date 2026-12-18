import React from 'react';
import { ProjectsSection } from '@/components/sections';
import { D } from '@/data';

export default function ProjectsPage({ onNavigate }) {
  return (
    <div className="page-content page-dedicated">
      <div className="page-header-banner">
        <div className="page-breadcrumb">
          <span className="bc-path">{D.handle}@<b>{D.host}</b>:~/portfolio/</span>
          <span className="bc-file">projects.jsx</span>
          <span className="bc-badge">PORTFOLIO WORK</span>
        </div>
        <h1 className="page-heading">
          Featured <span className="accent">Projects &amp; QA Builds</span>
        </h1>
        <p className="page-subheading">
          Handcrafted full-stack web applications, e-commerce stores, games, and website QA test audits. Click any project to open live preview or source code in a separate tab.
        </p>
      </div>

      <ProjectsSection onNavigate={onNavigate} />
    </div>
  );
}
