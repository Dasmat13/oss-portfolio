import { useState, useEffect } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { BentoHero } from './components/bento/BentoHero';
import { BentoTerminal } from './components/bento/BentoTerminal';
import { BentoStats } from './components/bento/BentoStats';
import { BentoCerts } from './components/bento/BentoCerts';
import { BentoStack } from './components/bento/BentoStack';
import { BentoPrExplorer } from './components/bento/BentoPrExplorer';
import { BentoPlugins } from './components/bento/BentoPlugins';
import { BentoProjects } from './components/bento/BentoProjects';
import { BentoContact } from './components/bento/BentoContact';
import { ContributionDrawer } from './components/ContributionDrawer';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import type { PullRequest } from './data/portfolioData';

export default function App() {
  const [selectedPr, setSelectedPr] = useState<PullRequest | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  // Global keyboard shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const sections = ['overview', 'prs', 'krew', 'projects', 'certs'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 150;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="portfolio-app">
      {/* Top Floating Glass Navigation */}
      <HeaderNav
        onOpenPalette={() => setIsPaletteOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Bento Grid */}
      <main className="bento-main">
        <div className="bento-grid">
          {/* Row 1: Hero Profile (2 cols) + Interactive Terminal (2 cols) */}
          <BentoHero />
          <BentoTerminal />

          {/* Row 2: Stats (1 col) + Certs (1 col) + Tech Stack Radar (2 cols) */}
          <BentoStats />
          <BentoCerts />
          <BentoStack />

          {/* Row 3: Upstream PR Contributions Explorer (Full 4 cols) */}
          <BentoPrExplorer onSelectPr={pr => setSelectedPr(pr)} />

          {/* Row 4: Krew Plugins (2 cols) + Systems Projects (2 cols) */}
          <BentoPlugins />
          <BentoProjects />

          {/* Row 5: Contact Banner (Full 4 cols) */}
          <BentoContact />
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-over Inspection Drawer for PRs */}
      <ContributionDrawer
        pr={selectedPr}
        onClose={() => setSelectedPr(null)}
      />

      {/* Fast Global Command Palette (Cmd+K) */}
      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectPr={pr => setSelectedPr(pr)}
      />
    </div>
  );
}
