import React from 'react';
import { SecHead, PanelBar } from '@/components/common';
import { D } from '@/data';

export default function TelemetrySection() {
  return (
    <section className="section" id="telemetry">
      <SecHead
        num="08"
        title="GITHUB & QA TELEMETRY"
        cmd="gh api /users/Ranjitjaiswal1 --stats"
      />

      <div className="panel reveal in">
        <PanelBar title="telemetry.svg · live engineering metrics" />
        <div className="panel-body telemetry">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            <div style={{ padding: 14, background: 'var(--bg-2)', border: '1px solid var(--line-2)', borderRadius: 6 }}>
              <div style={{ color: 'var(--mute)', fontSize: 11 }}>GITHUB USERNAME</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginTop: 4 }}>
                <a href={D.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--cyan)' }}>
                  @Ranjitjaiswal1 ↗
                </a>
              </div>
            </div>

            <div style={{ padding: 14, background: 'var(--bg-2)', border: '1px solid var(--line-2)', borderRadius: 6 }}>
              <div style={{ color: 'var(--mute)', fontSize: 11 }}>TEST EXECUTION COVERAGE</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--green)', marginTop: 4 }}>
                100% Passed
              </div>
            </div>

            <div style={{ padding: 14, background: 'var(--bg-2)', border: '1px solid var(--line-2)', borderRadius: 6 }}>
              <div style={{ color: 'var(--mute)', fontSize: 11 }}>API SCHEMA VALIDATION</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--amber)', marginTop: 4 }}>
                RFC 7231 Compliant
              </div>
            </div>

            <div style={{ padding: 14, background: 'var(--bg-2)', border: '1px solid var(--line-2)', borderRadius: 6 }}>
              <div style={{ color: 'var(--mute)', fontSize: 11 }}>DEFECT REPRODUCTION RATE</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--red)', marginTop: 4 }}>
                100% Deterministic
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14, padding: 16, background: 'var(--bg)', border: '1px dashed var(--line)', borderRadius: 6, fontSize: 13, color: 'var(--dim)' }}>
            <span style={{ color: 'var(--green)' }}>✓</span> Telemetry online. Tracking test runs across checkout flows, auth cookies, edge conditions, and Postman collections.
          </div>
        </div>
      </div>
    </section>
  );
}
