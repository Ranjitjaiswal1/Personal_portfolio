import React from 'react';
import { ResumeViewerSection } from '@/components/sections';
import { D } from '@/data';

export default function ResumePage() {
  return (
    <div className="page-content page-dedicated">
      <div className="page-header-banner">
        <div className="page-breadcrumb">
          <span className="bc-path">{D.handle}@<b>{D.host}</b>:~/portfolio/</span>
          <span className="bc-file">resume.pdf</span>
          <span className="bc-badge">VERIFIED CURRICULUM VITAE</span>
        </div>
        <h1 className="page-heading">
          Official <span className="accent">Resume &amp; Credentials</span>
        </h1>
        <p className="page-subheading">
          Review academic qualifications at IIIT Sonipat, technical skills in QA &amp; full-stack development, and experience history.
        </p>
      </div>

      <ResumeViewerSection />
    </div>
  );
}
