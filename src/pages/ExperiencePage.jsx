import React from 'react';
import { PipelineSection, GitLogSection, TelemetrySection } from '@/components/sections';
import { D } from '@/data';

export default function ExperiencePage() {
  return (
    <div className="page-content page-dedicated">
      <div className="page-header-banner">
        <div className="page-breadcrumb">
          <span className="bc-path">{D.handle}@<b>{D.host}</b>:~/portfolio/</span>
          <span className="bc-file">experience.log</span>
          <span className="bc-badge">QA TESTING &amp; CAREER</span>
        </div>
        <h1 className="page-heading">
          Testing Journey &amp; <span className="accent">Work Experience</span>
        </h1>
        <p className="page-subheading">
          Certified UI/UX Testing Analyst internship at Vaididea Healthcare Private Limited (May–July 2026 · ID: VHPL/INT/2026/003), testing 10 connected portals and the patient mobile app across TRL 6 user journeys.
        </p>
      </div>

      <PipelineSection />
      <GitLogSection />
      <TelemetrySection />
    </div>
  );
}
