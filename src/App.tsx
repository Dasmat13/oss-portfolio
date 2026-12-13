import { useEffect, useState } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { IntroSection } from './components/IntroSection';
import { UpstreamHighlights } from './components/UpstreamHighlights';
import { ToolsSection } from './components/ToolsSection';
import { PrExplorerSection } from './components/PrExplorerSection';
import { ProjectsAndCredentials } from './components/ProjectsAndCredentials';
import { ContributionDrawer } from './components/ContributionDrawer';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import type { PullRequest } from './data/portfolioData';

export default function App() {
  const [selectedPr, setSelectedPr] = useState<PullRequest | null>(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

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

  useEffect(() => {
    const sections = ['overview', 'highlights', 'tools', 'prs', 'projects', 'credentials'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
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
    <div className="site-shell">
      <HeaderNav
        onOpenPalette={() => setIsPaletteOpen(true)}
        activeSection={activeSection}
      />

      <main className="main-container">
        <IntroSection />
        <UpstreamHighlights />
        <ToolsSection />
        <PrExplorerSection onSelectPr={pr => setSelectedPr(pr)} />
        <ProjectsAndCredentials />
      </main>

      <Footer />

      <ContributionDrawer
        pr={selectedPr}
        onClose={() => setSelectedPr(null)}
      />

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectPr={pr => setSelectedPr(pr)}
      />
    </div>
  );
}
