import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import {
  BackgroundEffects,
  BootScreen,
  TopBar,
  WorkspaceTabs,
  CommandPalette,
  StatusBar,
} from '@/components/layout';
import {
  HomePage,
  AboutPage,
  ProjectsPage,
  ExperiencePage,
  ResumePage,
  TerminalPage,
} from '@/pages';
import { navSections } from '@/data';

export default function App() {
  const [booted, setBooted] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigateTo = useCallback((sectionOrPath) => {

    if (typeof sectionOrPath === 'string' && sectionOrPath.startsWith('/')) {
      navigate(sectionOrPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const routeMap = {
      top: '/',
      whoami: '/about',
      log: '/experience',
      pipeline: '/experience',
      projects: '/projects',
      stack: '/about',
      records: '/about',
      education: '/about',
      'resume-section': '/resume',
      shell: '/terminal',
    };

    const targetRoute = routeMap[sectionOrPath];
    if (targetRoute && location.pathname !== targetRoute) {
      navigate(targetRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(sectionOrPath);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [navigate, location.pathname]);

  // Scroll to top when changing route
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  // Keyboard shortcuts (Ctrl+K for palette, 0-9 for quick navigation)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        if (e.key === 'Escape' && paletteOpen) {
          setPaletteOpen(false);
        }
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      } else if (!e.ctrlKey && !e.metaKey && !e.altKey) {
        const num = parseInt(e.key, 10);
        if (!isNaN(num) && num >= 0 && num < navSections.length) {
          e.preventDefault();
          navigateTo(navSections[num].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [paletteOpen, navigateTo]);


  return (
    <div className="terminal-app">
      {/* Dynamic Canvas Background & Matrix Grid */}
      <BackgroundEffects />

      {/* Boot sequence overlay */}
      {!booted && <BootScreen onComplete={() => setBooted(true)} />}

      {/* Top Bar Navigation */}
      <TopBar
        onNavigate={navigateTo}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      {/* Workspace Editor Tabs Bar */}
      <WorkspaceTabs />

      {/* Command Palette Search Modal */}
      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={navigateTo}
      />

      {/* Multi-Page Routes */}
      <main className="main-viewport">
        <Routes>
          <Route path="/" element={<HomePage onNavigate={navigateTo} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage onNavigate={navigateTo} />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/terminal" element={<TerminalPage onNavigate={navigateTo} />} />
          <Route path="*" element={<HomePage onNavigate={navigateTo} />} />
        </Routes>
      </main>

      {/* Vim/Tmux Status Bar & Developer Footer */}
      <StatusBar onNavigate={navigateTo} onOpenPalette={() => setPaletteOpen(true)} />
    </div>
  );
}
