import React from 'react';
import { SecHead, PanelBar } from '@/components/common';
import { eduList } from '@/data';

export default function EducationSection() {
  return (
    <section className="section" id="education">
      <SecHead num="03" title="EDUCATION" cmd="cat ~/education/transcript.txt" />

      {eduList.map((item) => (
        <div key={item.short} className="panel reveal in">
          <PanelBar title={`transcript — ${item.short}`} />
          <div className="panel-body edu">
            <div className="edu-main">
              <div className="c-line1">
                <span className="c-hash">{item.short}</span>
                <span className="c-ref tag">{item.when}</span>
              </div>

              <div className="c-title" style={{ marginTop: 10 }}>
                {item.degree}
              </div>

              <div className="edu-school">{item.school}</div>

              <ul className="c-points" style={{ marginTop: 14 }}>
                {item.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
            </div>

            <div className="edu-gpa">
              <div className="edu-gpa-l">{item.gpaLabel}</div>
              <div className="edu-gpa-n" style={{ fontSize: '17px', fontWeight: 700, color: 'var(--text)' }}>
                {item.gpaSuffix}
              </div>
              <div className="meter">
                <span style={{ width: `${item.barFill}%` }} />
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
