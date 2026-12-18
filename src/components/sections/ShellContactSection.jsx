import React, { useState, useRef, useEffect } from 'react';
import { SecHead, PanelBar } from '@/components/common';
import { D, projectsList, stackTree, certificationsList } from '@/data';

export default function ShellContactSection({ onNavigate }) {
  const [history, setHistory] = useState([
    [{ t: `Terminal v2.4.1 (x86_64) — Connected to ${D.host}`, c: 'muted' }],
    [{ t: 'Type "help" to see available commands, or select a command below.', c: 'hl' }],
    [],
  ]);
  const [inputVal, setInputVal] = useState('');
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [messageText, setMessageText] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [sendError, setSendError] = useState('');
  const [sendNotice, setSendNotice] = useState('');

  const shellOutRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (shellOutRef.current) {
      shellOutRef.current.scrollTop = shellOutRef.current.scrollHeight;
    }
  }, [history]);

  const appendLines = (lines) => {
    setHistory((prev) => [...prev, ...lines.map((line) => (Array.isArray(line) ? line : [line]))]);
  };

  const dispatchContactPacket = async ({ name, email, message, website = '' }) => {
    setIsSending(true);
    setSendError('');
    setSendNotice('');

    appendLines([
      [
        { t: `${D.handle}@${D.host}:~$ `, c: 'p' },
        { t: `./send_message.sh --from="${email}"`, c: 'in' },
      ],
      { t: `[MAILER] Connecting to /api/contact -> ${D.email}...`, c: 'muted' },
    ]);

    try {
      const apiRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website }),
      });

      const contentType = apiRes.headers.get('content-type') || '';
      const apiData = contentType.includes('application/json') ? await apiRes.json() : null;

      if (apiRes.ok && apiData?.ok) {
        appendLines([
          { t: `[OK] Email delivered directly to ${D.email} (ID: ${apiData.messageId || 'sent'})`, c: 'ok' },
        ]);
        setSendNotice(`Message delivered to ${D.email}.`);
        setMessageSent(true);
        setMessageText('');
        setSenderName('');
        setSenderEmail('');
        return true;
      }

      const shouldFallbackToRelay =
        apiRes.status === 404 ||
        apiRes.status >= 500 ||
        apiData?.code === 'SMTP_NOT_CONFIGURED';

      if (!shouldFallbackToRelay) {
        const errMsg = apiData?.error || 'Could not validate your message.';
        appendLines([{ t: `[ERR] ${errMsg}`, c: 'err' }]);
        setSendError(errMsg);
        return false;
      }

      appendLines([
        {
          t: `[INFO] Local SMTP relay (${apiData?.code || apiRes.status}) not active; trying FormSubmit relay...`,
          c: 'hl',
        },
      ]);
    } catch {
      appendLines([
        { t: '[INFO] /api/contact unreachable; trying FormSubmit relay...', c: 'hl' },
      ]);
    }

    try {
      const relayRes = await fetch(`https://formsubmit.co/ajax/${D.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name || 'Portfolio Visitor',
          email,
          message,
          _subject: `[Portfolio Inquiry] Message from ${name || email}`,
          _replyto: email,
          _captcha: 'false',
        }),
      });

      const relayData = await relayRes.json().catch(() => null);
      const isSuccess = relayRes.ok && (relayData?.success === 'true' || relayData?.success === true);

      if (isSuccess) {
        appendLines([
          { t: `[OK] Message forwarded to ${D.email} via email relay!`, c: 'ok' },
        ]);
        setSendNotice(
          relayData?.message || `Message forwarded to ${D.email}.`
        );
        setMessageSent(true);
        setMessageText('');
        setSenderName('');
        setSenderEmail('');
        return true;
      }

      const relayMsg =
        relayData?.message ||
        'Email relay requires activation or SMTP_PASS in .env.';
      appendLines([{ t: `[WARN] ${relayMsg}`, c: 'err' }]);
      setSendError(relayMsg);
      return false;
    } catch {
      const errMsg = 'Network error while sending message. Please use direct email or configure SMTP_PASS in .env.';
      appendLines([{ t: `[ERR] ${errMsg}`, c: 'err' }]);
      setSendError(errMsg);
      return false;
    } finally {
      setIsSending(false);
    }
  };

  const handleCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    const cmd = trimmed.toLowerCase();
    const promptLine = [
      { t: `${D.handle}@${D.host}:~$ `, c: 'p' },
      { t: rawCmd, c: 'in' },
    ];

    if (!cmd) {
      setHistory((prev) => [...prev, promptLine]);
      return;
    }

    setCmdHistory((prev) => [...prev, rawCmd]);
    setHistoryIdx(-1);

    if (cmd.startsWith('contact --from=')) {
      const fromMatch = trimmed.match(/--from="([^"]+)"/i);
      const msgMatch = trimmed.match(/--msg="([^"]+)"/i);
      if (fromMatch && msgMatch) {
        dispatchContactPacket({
          name: 'Terminal User',
          email: fromMatch[1],
          message: msgMatch[1],
        });
        return;
      }
    }

    let outputLines = [];

    switch (cmd) {
      case 'help':
        outputLines = [
          { t: 'AVAILABLE TERMINAL COMMANDS:', c: 'hl' },
          { t: '  whoami       — print summary & profile identity', c: 'ok' },
          { t: '  certs        — list verified internship & merit certificates', c: 'ok' },
          { t: '  verify       — open Vaididea certificate verification link', c: 'ok' },
          { t: '  projects     — list selected QA builds & case studies', c: 'ok' },
          { t: '  skills       — display tech arsenal & methodology tree', c: 'ok' },
          { t: '  pipeline     — jump to QA pipeline architecture', c: 'ok' },
          { t: '  test         — execute interactive test runner simulation', c: 'ok' },
          { t: '  email        — show contact email address', c: 'ok' },
          { t: '  github       — open GitHub profile in browser', c: 'ok' },
          { t: '  linkedin     — open LinkedIn profile in browser', c: 'ok' },
          { t: '  resume       — request / download resume', c: 'ok' },
          { t: '  clear        — clear terminal buffer', c: 'ok' },
          { t: '  sudo hire ranjit — unlock QA engineer hiring package', c: 'hl' },
        ];
        break;

      case 'whoami':
      case 'about':
        outputLines = [
          { t: `${D.name} — ${D.role}`, c: 'hl' },
          { t: D.about[0], c: '' },
          { t: `Base: ${D.base} | Status: ${D.status}`, c: 'muted' },
        ];
        break;

      case 'projects':
        outputLines = [
          { t: 'SELECTED CASE STUDIES:', c: 'hl' },
          ...projectsList.map((p) => ({
            t: `  ./${p.name.padEnd(25, ' ')} [${p.kind}] — ${p.blurb}`,
            c: 'ok',
          })),
        ];
        break;

      case 'skills':
      case 'stack':
        outputLines = [
          { t: 'TECH ARSENAL & METHODOLOGIES:', c: 'hl' },
          ...stackTree.flatMap((g) => [
            { t: `~/stack/${g.group}/`, c: 'err' },
            ...g.items.map((it) => ({ t: `  ├── ${it}`, c: 'muted' })),
          ]),
        ];
        break;

      case 'pipeline':
        outputLines = [{ t: 'Navigating to QA Test Pipeline...', c: 'ok' }];
        onNavigate('pipeline');
        break;

      case 'email':
      case 'contact':
      case 'socials':
        outputLines = [
          { t: `Primary Email: ${D.email}`, c: 'hl', href: `mailto:${D.email}` },
          { t: `Phone / Call: ${D.phone}`, c: 'ok', href: `tel:${D.phoneRaw}` },
          { t: `WhatsApp: ${D.phone}`, c: 'ok', href: `https://wa.me/917004060528` },
          { t: `LinkedIn: ${D.linkedin}`, c: 'ok', href: D.linkedin },
          { t: `GitHub: ${D.github}`, c: 'ok', href: D.github },
          { t: `Resume: ${D.resume} (PDF)`, c: 'hl', href: D.resume },
        ];
        break;

      case 'phone':
      case 'call':
        outputLines = [
          { t: `Direct Phone: ${D.phone}`, c: 'hl', href: `tel:${D.phoneRaw}` },
          { t: 'Available for interview calls & technical discussions.', c: 'muted' },
        ];
        break;

      case 'whatsapp':
        window.open('https://wa.me/917004060528', '_blank', 'noopener,noreferrer');
        outputLines = [{ t: 'Opening WhatsApp chat with Ranjit (+91 7004060528)...', c: 'ok' }];
        break;

      case 'github':
        window.open(D.github, '_blank', 'noopener,noreferrer');
        outputLines = [{ t: `Opening GitHub profile: ${D.github}`, c: 'ok' }];
        break;

      case 'linkedin':
        window.open(D.linkedin, '_blank', 'noopener,noreferrer');
        outputLines = [{ t: `Opening LinkedIn profile: ${D.linkedin}`, c: 'ok' }];
        break;

      case 'resume':
      case 'cv':
        window.open(D.resume, '_blank');
        outputLines = [{ t: `Initiating download of Ranjit Kumar Jaiswal's QA Resume (/resume.pdf)...`, c: 'ok' }];
        break;

      case 'certs':
      case 'certificates':
      case 'cert':
        outputLines = [
          { t: 'VERIFIED CERTIFICATIONS & ACHIEVEMENTS:', c: 'hl' },
          ...certificationsList.map((c) => ({
            t: `  [${c.certId}] ${c.title} (${c.period}) — [Open PDF]`,
            c: 'ok',
            href: c.certPdf || c.verifyUrl || undefined,
          })),
        ];
        break;

      case 'verify':
        window.open(D.certVerifyUrl, '_blank', 'noopener,noreferrer');
        outputLines = [
          { t: `Opening Vaididea Certificate Verification (${D.certId})...`, c: 'ok' },
          { t: D.certVerifyUrl, c: 'hl', href: D.certVerifyUrl },
        ];
        break;

      case 'test':
      case 'run tests':
        outputLines = [
          { t: '[TEST RUNNER] Executing E-Commerce Regression Suite v2.4.1...', c: 'hl' },
          { t: '  [PASS] Cart price calculation with discount voucher (120ms)', c: 'ok' },
          { t: '  [PASS] Boundary Value Analysis on quantity [0, 1, 99, 100] (180ms)', c: 'ok' },
          { t: '  [PASS] Special characters injection in shipping address (210ms)', c: 'ok' },
          { t: '  [PASS] Payment timeout state rollback verification (320ms)', c: 'ok' },
          { t: '  [PASS] REST API Schema assertions for /api/v1/checkout (95ms)', c: 'ok' },
          { t: '=======================================================', c: 'muted' },
          { t: 'RESULTS: 24 PASSED · 0 FAILED · 8 EDGE CASES GUARDED (100%)', c: 'ok' },
        ];
        break;

      case 'sudo hire ranjit':
      case 'sudo hire':
        outputLines = [
          { t: '=======================================================', c: 'hl' },
          { t: '  [ACCESS GRANTED] CANDIDATE READY FOR ONBOARDING!', c: 'ok' },
          { t: `  Candidate: ${D.name}`, c: 'in' },
          { t: `  Role: ${D.role}`, c: 'in' },
          { t: `  Internship: Vaididea Healthcare (${D.certId})`, c: 'ok', href: D.certVerifyUrl },
          { t: `  Email: ${D.email}`, c: 'hl', href: `mailto:${D.email}` },
          { t: `  Status: ${D.status}`, c: 'ok' },
          { t: '=======================================================', c: 'hl' },
        ];
        break;

      case 'clear':
        setHistory([]);
        return;

      default:
        outputLines = [
          { t: `zsh: command not found: ${rawCmd}`, c: 'err' },
          { t: 'Type "help" to view the available commands.', c: 'muted' },
        ];
        break;
    }

    setHistory((prev) => [...prev, promptLine, ...outputLines.map((line) => [line])]);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleCommand(inputVal);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = historyIdx + 1 < cmdHistory.length ? historyIdx + 1 : historyIdx;
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!messageText.trim() || !senderEmail.trim() || isSending) return;

    await dispatchContactPacket({
      name: senderName.trim(),
      email: senderEmail.trim(),
      message: messageText.trim(),
      website: honeypot,
    });
  };

  return (
    <section className="section" id="shell">
      <SecHead
        num="10"
        title="CONTACT / TERMINAL"
        cmd="./contact.sh --interactive"
      />

      <div className="two-col" style={{ alignItems: 'start' }}>
        {/* Left Column: Interactive Terminal */}
        <div className="reveal in">
          <div className="panel shell" onClick={() => inputRef.current?.focus()}>
            <div className="panel-bar">
              <span className="dots" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span>zsh — {D.handle}@{D.host}</span>
            </div>

            <div className="shell-out" ref={shellOutRef} aria-live="polite">
              {history.map((group, gIdx) => (
                <div key={gIdx} className="ln">
                  {group.length === 0 ? '\u00A0' : null}
                  {group.map((item, idx) =>
                    item.href ? (
                      <a
                        key={idx}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={item.c}
                      >
                        {item.t}
                      </a>
                    ) : (
                      <span key={idx} className={item.c}>
                        {item.t}
                      </span>
                    )
                  )}
                </div>
              ))}
            </div>

            <form className="shell-in" onSubmit={onSubmit}>
              <span className="cmd">
                <span className="p">{D.handle}@{D.host}:~$</span>
              </span>
              <input
                ref={inputRef}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck="false"
                autoComplete="off"
                autoCapitalize="off"
                aria-label="Terminal command"
                placeholder="type help or test"
              />
            </form>
          </div>

          <div className="shell-hint">
            <span>try:</span>
            <button className="filter" onClick={() => handleCommand('help')}>help</button>
            <button className="filter" onClick={() => handleCommand('whoami')}>whoami</button>
            <button className="filter" onClick={() => handleCommand('certs')}>certs</button>
            <button className="filter" onClick={() => handleCommand('projects')}>projects</button>
            <button className="filter" onClick={() => handleCommand('github')}>github</button>
            <button className="filter" onClick={() => handleCommand('linkedin')}>linkedin</button>
            <button className="filter" onClick={() => handleCommand('resume')}>resume</button>
            <button className="filter" onClick={() => handleCommand('test')}>test</button>
            <button className="filter" onClick={() => handleCommand('sudo hire ranjit')}>sudo hire ranjit</button>
          </div>
        </div>

        {/* Right Column: Direct Channels & Message Transmission */}
        <div className="panel reveal in">
          <PanelBar title="~/contact.md" />
          <div className="panel-body">
            <div style={{ color: 'var(--mute)', fontSize: 12, marginBottom: 12 }}>
              # DIRECT COMMUNICATIONS & SOCIALS:
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              <div className="log-row">
                <span className="log-k">LINKEDIN</span>
                <span className="log-v">
                  <a href={D.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--cyan)', borderBottom: '1px dashed' }}>
                    linkedin.com/in/ranjit-kumar-jaiswal ↗
                  </a>
                </span>
              </div>
              <div className="log-row">
                <span className="log-k">GITHUB</span>
                <span className="log-v">
                  <a href={D.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--green)', borderBottom: '1px dashed' }}>
                    github.com/Ranjitjaiswal1 ↗
                  </a>
                </span>
              </div>
              <div className="log-row">
                <span className="log-k">EMAIL</span>
                <span className="log-v">
                  <a href={`mailto:${D.email}`} style={{ color: 'var(--red)', borderBottom: '1px dashed' }}>
                    {D.email}
                  </a>
                </span>
              </div>
              <div className="log-row">
                <span className="log-k">PHONE</span>
                <span className="log-v">
                  <a href={`tel:${D.phoneRaw}`} style={{ color: 'var(--text)', borderBottom: '1px dashed' }}>
                    {D.phone}
                  </a>
                  {' · '}
                  <a href="https://wa.me/917004060528" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--green)', borderBottom: '1px dashed' }}>
                    WhatsApp ↗
                  </a>
                </span>
              </div>
              <div className="log-row">
                <span className="log-k">RESUME</span>
                <span className="log-v">
                  <a href={D.resume} download="Ranjit_Kumar_Jaiswal_QA_Resume.pdf" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--amber)', borderBottom: '1px dashed' }}>
                    Download Resume (PDF) ⬇
                  </a>
                </span>
              </div>
              <div className="log-row">
                <span className="log-k">STATUS</span>
                <span className="log-v" style={{ color: 'var(--green)' }}>
                  ● Open to Software Dev &amp; QA Internships / Entry-Level Roles
                </span>
              </div>
            </div>

            {/* Quick Action Badges */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
              <a href={D.linkedin} target="_blank" rel="noopener noreferrer" className="btn" style={{ fontSize: 11, padding: '4px 9px' }}>
                <span className="b">💼</span> LinkedIn
              </a>
              <a href={D.github} target="_blank" rel="noopener noreferrer" className="btn" style={{ fontSize: 11, padding: '4px 9px' }}>
                <span className="g">🐙</span> GitHub
              </a>
              <a href={D.resume} download="Ranjit_Kumar_Jaiswal_QA_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn primary" style={{ fontSize: 11, padding: '4px 9px' }}>
                <span className="g">📄</span> Download CV
              </a>
              <a href="https://wa.me/917004060528" target="_blank" rel="noopener noreferrer" className="btn" style={{ fontSize: 11, padding: '4px 9px' }}>
                <span className="g">💬</span> WhatsApp
              </a>
            </div>

            <div style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
              <div style={{ color: 'var(--mute)', fontSize: 12, marginBottom: 10 }}>
                # SEND MESSAGE PACKET:
              </div>

              {messageSent ? (
                <div style={{ padding: 12, background: 'var(--panel)', border: '1px solid var(--green)', borderRadius: 6, color: 'var(--green)', fontSize: 13 }}>
                  <div>✓ {sendNotice || `Message delivered to ${D.email}. Thank you!`}</div>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setMessageSent(false)}
                    style={{ marginTop: 10, fontSize: 11, padding: '4px 10px' }}
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    style={{ display: 'none' }}
                  />
                  <input
                    type="text"
                    placeholder="Your Name (optional)"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--line-2)',
                      padding: '8px 12px',
                      color: 'var(--text)',
                      fontFamily: 'var(--mono)',
                      fontSize: 13,
                      borderRadius: 6,
                      outline: 'none',
                    }}
                  />
                  <input
                    type="email"
                    required
                    placeholder="your.email@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--line-2)',
                      padding: '8px 12px',
                      color: 'var(--text)',
                      fontFamily: 'var(--mono)',
                      fontSize: 13,
                      borderRadius: 6,
                      outline: 'none',
                    }}
                  />
                  <textarea
                    required
                    rows={3}
                    placeholder="Enter your message or QA inquiry..."
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--line-2)',
                      padding: '8px 12px',
                      color: 'var(--text)',
                      fontFamily: 'var(--mono)',
                      fontSize: 13,
                      borderRadius: 6,
                      outline: 'none',
                      resize: 'vertical',
                    }}
                  />
                  {sendError && (
                    <div style={{ padding: 10, background: 'var(--bg)', border: '1px solid var(--red)', borderRadius: 6, color: 'var(--red)', fontSize: 12 }}>
                      ✕ {sendError}{' '}
                      <a href={`mailto:${D.email}`} style={{ color: 'var(--cyan)', textDecoration: 'underline' }}>
                        Email directly ↗
                      </a>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={isSending}
                    className="btn primary"
                    style={{ alignSelf: 'flex-start', opacity: isSending ? 0.7 : 1 }}
                  >
                    <span className="g">$</span> {isSending ? 'sending...' : './send_message.sh'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
