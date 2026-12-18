import React, { useState } from 'react';
import { SecHead, PanelBar } from '@/components/common';
import { achievementsLog, certificationsList, focusTxt } from '@/data';

export default function RecordsSection() {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section className="section" id="records">
      <SecHead
        num="08"
        title="CERTIFICATIONS, ACHIEVEMENTS & FOCUS"
        cmd="cat certifications.json achievements.log focus.txt"
      />

      {/* Verified Certifications & Credentials */}
      <div className="panel reveal in" style={{ marginBottom: 20 }}>
        <PanelBar title="certifications.json — // Verified Credentials &amp; Attached PDFs" />
        <div
          className="panel-body"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 14,
          }}
        >
          {certificationsList.map((cert) => {
            const isPreviewing = previewCert?.id === cert.id;
            return (
              <div
                key={cert.id}
                style={{
                  padding: 14,
                  background: 'var(--bg-2)',
                  border: isPreviewing ? '1px solid var(--cyan)' : '1px solid var(--line-2)',
                  borderRadius: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontFamily: 'var(--mono)',
                      fontWeight: 700,
                      color: 'var(--cyan)',
                      letterSpacing: '0.06em',
                    }}
                  >
                    [{cert.badge}]
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontFamily: 'var(--mono)',
                      color: 'var(--amber)',
                      fontWeight: 600,
                    }}
                  >
                    {cert.period}
                  </span>
                </div>

                <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text)', lineHeight: 1.35 }}>
                  {cert.title}
                </div>

                <p style={{ fontSize: 12.5, color: 'var(--dim)', margin: 0, lineHeight: 1.5 }}>
                  {cert.summary}
                </p>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 8,
                    borderTop: '1px dashed var(--line)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                    fontSize: 11.5,
                    fontFamily: 'var(--mono)',
                  }}
                >
                  <span style={{ color: 'var(--green)' }}>● {cert.certId}</span>
                  <span style={{ color: 'var(--mute)' }}>{cert.issued}</span>
                  <span style={{ color: 'var(--mute)' }}>{cert.signatory}</span>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: 'var(--cyan)',
                        borderBottom: '1px dashed var(--cyan)',
                        alignSelf: 'flex-start',
                        marginTop: 2,
                        fontWeight: 600,
                      }}
                    >
                      Verify: {cert.verifyLabel} ↗
                    </a>
                  )}

                  {cert.certPdf && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                      <button
                        type="button"
                        onClick={() => setPreviewCert(isPreviewing ? null : cert)}
                        className={`btn ${isPreviewing ? 'primary' : ''}`}
                        style={{ fontSize: 11, padding: '4px 10px' }}
                      >
                        <span>{isPreviewing ? '✕ Hide PDF' : '👁 Preview PDF'}</span>
                      </button>
                      <a
                        href={cert.certPdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{ fontSize: 11, padding: '4px 10px' }}
                      >
                        <span>Open ↗</span>
                      </a>
                      <a
                        href={cert.certPdf}
                        download={cert.downloadName}
                        className="btn"
                        style={{ fontSize: 11, padding: '4px 10px' }}
                      >
                        <span>⬇ {cert.fileSize}</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {previewCert && (
          <div
            style={{
              margin: '0 16px 16px',
              padding: 12,
              background: 'var(--bg)',
              border: '1px solid var(--cyan)',
              borderRadius: 8,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                flexWrap: 'wrap',
                marginBottom: 10,
                fontFamily: 'var(--mono)',
                fontSize: 12,
              }}
            >
              <span style={{ color: 'var(--cyan)', fontWeight: 700 }}>
                📄 {previewCert.title} ({previewCert.fileSize})
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <a
                  href={previewCert.certPdf}
                  download={previewCert.downloadName}
                  className="btn primary"
                  style={{ fontSize: 11, padding: '4px 10px' }}
                >
                  <span>Download PDF ⬇</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="btn"
                  style={{ fontSize: 11, padding: '4px 10px' }}
                >
                  <span>Close ✕</span>
                </button>
              </div>
            </div>
            <iframe
              src={`${previewCert.certPdf}#toolbar=1&navpanes=0`}
              title={previewCert.title}
              style={{
                width: '100%',
                height: '520px',
                border: '1px solid var(--line-2)',
                borderRadius: 6,
                background: '#fff',
              }}
            />
          </div>
        )}
      </div>

      <div className="two-col">
        {/* Left: achievements.log */}
        <div className="panel reveal in">
          <PanelBar title="achievements.log" />
          <div className="panel-body">
            {achievementsLog.map(([tag, desc]) => (
              <div key={tag} className="log-row">
                <span className="log-k">[{tag}]</span>
                <span className="log-v">{desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: focus.txt */}
        <div className="panel reveal in">
          <PanelBar title="focus.txt" />
          <div className="panel-body">
            <div style={{ color: 'var(--mute)', marginBottom: 8, fontSize: 12 }}>
              # CURRENT ENGINEERING &amp; QA FOCUS:
            </div>
            {focusTxt.current.map((item, idx) => (
              <div key={idx} className="focus-l">
                {item}
              </div>
            ))}

            <div style={{ color: 'var(--mute)', marginTop: 18, marginBottom: 8, fontSize: 12 }}>
              # NEXT LEARNING ROADMAP:
            </div>
            <div className="focus-next">
              {focusTxt.next.join(' · ')}
            </div>

            {focusTxt.activities && (
              <>
                <div style={{ color: 'var(--mute)', marginTop: 18, marginBottom: 8, fontSize: 12 }}>
                  # ACTIVITIES &amp; INTERESTS:
                </div>
                <div className="chips" style={{ marginTop: 4 }}>
                  {focusTxt.activities.map((act) => (
                    <span key={act} className="chip">
                      {act}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
