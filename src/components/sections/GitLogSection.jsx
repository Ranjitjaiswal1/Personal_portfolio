import React from 'react';
import { SecHead } from '@/components/common';
import { gitLog } from '@/data';

export default function GitLogSection() {
  return (
    <section className="section" id="log">
      <SecHead num="02" title="EXPERIENCE" cmd="git log --graph --oneline career" />

      <div className="gitlog">
        {gitLog.map((commit) => (
          <div key={commit.hash} className="commit reveal in">
            <div className="panel">
              <div className="panel-body">
                <div className="c-line1">
                  <span className="c-hash">commit {commit.hash}</span>
                  {commit.ref && (
                    <span className={`c-ref ${commit.ref.startsWith('tag') ? 'tag' : ''}`}>
                      {commit.ref}
                    </span>
                  )}
                  <span className="c-when">{commit.when}</span>
                </div>

                <div className="c-title">
                  {commit.title} · <span>{commit.subtitle}</span>
                </div>

                {(commit.certId || commit.verifyUrl) && (
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '10px',
                      marginTop: '8px',
                      padding: '8px 12px',
                      background: 'var(--bg-2)',
                      border: '1px solid var(--line-2)',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontFamily: 'var(--mono)',
                    }}
                  >
                    {commit.certId && (
                      <span style={{ color: 'var(--green)', fontWeight: 600 }}>
                        ✓ Certificate ID: {commit.certId}
                      </span>
                    )}
                    {commit.issuedOn && (
                      <span style={{ color: 'var(--mute)' }}>
                        · Issued {commit.issuedOn}
                      </span>
                    )}
                    {commit.certPdf && (
                      <a
                        href={commit.certPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          marginLeft: 'auto',
                          color: 'var(--amber)',
                          borderBottom: '1px dashed var(--amber)',
                          fontWeight: 600,
                        }}
                      >
                        View Certificate PDF ↗
                      </a>
                    )}
                    {commit.verifyUrl && (
                      <a
                        href={commit.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          marginLeft: commit.certPdf ? '12px' : 'auto',
                          color: 'var(--cyan)',
                          borderBottom: '1px dashed var(--cyan)',
                          fontWeight: 600,
                        }}
                      >
                        Verify Credential ↗
                      </a>
                    )}
                  </div>
                )}

                <ul className="c-points">
                  {commit.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>

                <div className="chips">
                  {commit.chips.map((chip) => (
                    <span key={chip} className="chip">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
