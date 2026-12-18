import React from 'react';
import {
  WhoamiSection,
  EducationSection,
  StackSection,
  RecordsSection,
} from '@/components/sections';
import { D } from '@/data';

export default function AboutPage() {
  return (
    <div className="page-content page-dedicated">
      <div className="page-header-banner">
        <div className="page-breadcrumb">
          <span className="bc-path">{D.handle}@<b>{D.host}</b>:~/portfolio/</span>
          <span className="bc-file">about.md</span>
          <span className="bc-badge">BIO &amp; EDUCATION</span>
        </div>
        <h1 className="page-heading">
          About <span className="accent">{D.shortName}</span>
        </h1>
        <p className="page-subheading">
          B.Tech Information Technology undergraduate at IIIT Sonipat (2024–2028) with certified UI/UX Testing Analyst internship experience at Vaididea Healthcare, full-stack web projects, and Naukri Campus Young Turks 2025 (99.09 percentile).
        </p>
      </div>

      <WhoamiSection />
      <EducationSection />
      <StackSection />
      <RecordsSection />
    </div>
  );
}
