import React from 'react';
import {
  TerminalHero,
  WhoamiSection,
  GitLogSection,
  EducationSection,
  ResumeViewerSection,
  PipelineSection,
  ProjectsSection,
  StackSection,
  RecordsSection,
  TelemetrySection,
  ShellContactSection,
} from '@/components/sections';

export default function HomePage({ onNavigate }) {
  return (
    <div className="page-content page-home">
      <TerminalHero onNavigate={onNavigate} />
      <WhoamiSection />
      <ProjectsSection onNavigate={onNavigate} />
      <PipelineSection />
      <GitLogSection />
      <EducationSection />
      <StackSection />
      <ResumeViewerSection />
      <RecordsSection />
      <TelemetrySection />
      <ShellContactSection onNavigate={onNavigate} />
    </div>
  );
}
