import React, { useState, useEffect, useCallback } from 'react';
import { bootLogs } from '@/data';

export default function BootScreen({ onComplete }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [isDone, setIsDone] = useState(false);

  const finishBoot = useCallback(() => {
    setIsDone(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 450);
  }, [onComplete]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        finishBoot();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current <= bootLogs.length) {
        setVisibleCount(current);
      } else {
        clearInterval(interval);
        setTimeout(finishBoot, 350);
      }
    }, 120);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
    };
  }, [finishBoot]);

  return (
    <div className={`boot ${isDone ? 'done' : ''}`} aria-hidden={isDone}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ color: 'var(--mute)', marginBottom: 16 }}>
          Antigravity BIOS v2.4.1 (x86_64) — System Initialization
        </div>
        {bootLogs.slice(0, visibleCount).map((log, idx) => (
          <div key={idx} style={{ lineHeight: 1.6 }}>
            <span style={{ color: 'var(--mute)' }}>[{log.t.padStart(7, ' ')}] </span>
            <span className={log.hl ? 'hl' : ''}>{log.msg} </span>
            {log.ok && <span className="ok">[OK]</span>}
          </div>
        ))}
        {visibleCount < bootLogs.length && (
          <div>
            <span className="cursor" />
          </div>
        )}
      </div>

      <button onClick={finishBoot} className="boot-skip">
        [ESC] skip boot
      </button>
    </div>
  );
}
