import React from 'react';
import { ShellContactSection } from '@/components/sections';
import { D } from '@/data';

export default function TerminalPage({ onNavigate }) {
  return (
    <div className="page-content page-dedicated">
      <div className="page-header-banner">
        <div className="page-breadcrumb">
          <span className="bc-path">{D.handle}@<b>{D.host}</b>:~/portfolio/</span>
          <span className="bc-file">terminal.sh</span>
          <span className="bc-badge">INTERACTIVE CLI SESSION</span>
        </div>
        <h1 className="page-heading">
          Terminal <span className="accent">Workstation Shell</span>
        </h1>
        <p className="page-subheading">
          Execute bash-like terminal commands directly in your browser. Type <code>help</code>, <code>skills</code>, <code>projects</code>, <code>qa-audit</code>, or send a direct contact message to {D.shortName}.
        </p>
      </div>

      <ShellContactSection onNavigate={onNavigate} />
    </div>
  );
}
