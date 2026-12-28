import { useCallback, useEffect, useRef, useState } from 'react';
import { Story } from './components/Story';
import { HeaderNav } from './components/HeaderNav';
import { IntroSection } from './components/IntroSection';
import { UpstreamHighlights } from './components/UpstreamHighlights';
import { ToolsSection } from './components/ToolsSection';
import { PrExplorerSection } from './components/PrExplorerSection';
import { AllPrsPage } from './components/AllPrsPage';
import { ProjectsAndCredentials } from './components/ProjectsAndCredentials';
import { ContributionDrawer } from './components/ContributionDrawer';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { ALL_PULL_REQUESTS, type PullRequest } from './data/portfolioData';
import { ALL_ACCOUNT_PRS } from './data/allAccountPrs';

function findPrFromHash(hash: string): PullRequest | null {
  if (!hash.startsWith('#pr=')) return null;
  const raw = decodeURIComponent(hash.slice(4));
  const sep = raw.lastIndexOf('#');
  if (sep === -1) return null;
  const repo = raw.slice(0, sep);
  const num = Number(raw.slice(sep + 1));
  if (!repo || !Number.isFinite(num)) return null;

  const upstream = ALL_PULL_REQUESTS.find(p => p.repo === repo && p.number === num);
  if (upstream) return upstream;

  const acct = ALL_ACCOUNT_PRS.find(p => p.repo === repo && p.number === num);
  if (!acct) return null;
  return {
    number: acct.number,
    repo: acct.repo,
    title: acct.title,
    url: acct.url,
    state: acct.state,
    draft: acct.draft,
    created_at: acct.created_at,
    updated_at: acct.closed_at || acct.created_at,
    sig: acct.repo.startsWith('Dasmat13/') ? 'Personal Repo' : 'GitHub',
    tech: 'GitHub',
    labels: acct.labels
  };
}

function buildPrHash(pr: PullRequest): string {
  return `#pr=${encodeURIComponent(pr.repo)}#${pr.number}`;
}

const isStoryRoute = () => ['', '#overview', '#story'].includes(location.hash);

export default function App() {
  const [story, setStory] = useState(isStoryRoute);
  useEffect(() => {
    const route = () => setStory(isStoryRoute());
    window.addEventListener('hashchange', route);
    window.addEventListener('popstate', route);
    return () => {
      window.removeEventListener('hashchange', route);
      window.removeEventListener('popstate', route);
    };
  }, []);
  return story ? <Story /> : <Archive />;
}

function Archive() {
  useEffect(() => {
    const hash = location.hash.slice(1);
    const target = document.getElementById(hash);
    window.scrollTo({top: target ? target.offsetTop - 72 : 0, behavior: 'instant'});
  }, []);
  const [selectedPr, setSelectedPr] = useState<PullRequest | null>(() => findPrFromHash(window.location.hash));
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('archive');
  const [isAllPrsPage, setIsAllPrsPage] = useState(() => window.location.hash === '#all-prs');
  const lastViewHashRef = useRef<string>(
    window.location.hash === '#all-prs' ? '#all-prs' : '#prs'
  );

  const openPr = useCallback((pr: PullRequest) => {
    const currentHash = window.location.hash;
    if (!currentHash.startsWith('#pr=')) {
      lastViewHashRef.current = currentHash || '#archive';
    }
    setSelectedPr(pr);
    const target = buildPrHash(pr);
    if (window.location.hash !== target) {
      window.history.pushState(null, '', target);
    }
  }, []);

  const closePr = useCallback(() => {
    setSelectedPr(null);
    if (window.location.hash.startsWith('#pr=')) {
      window.history.replaceState(null, '', lastViewHashRef.current || '#archive');
    }
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      const hash = window.location.hash;
      const prFromHash = findPrFromHash(hash);
      if (prFromHash) {
        setSelectedPr(prFromHash);
        return;
      }

      if (selectedPr && !hash.startsWith('#pr=')) {
        setSelectedPr(null);
      }

      const showAllPrs = hash === '#all-prs';
      setIsAllPrsPage(showAllPrs);
      if (showAllPrs) {
        lastViewHashRef.current = '#all-prs';
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (hash.startsWith('#') && hash.length > 1) {
        lastViewHashRef.current = hash;
        const targetId = hash.slice(1);
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView();
        }, 0);
      }
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, [selectedPr]);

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
    if (isAllPrsPage) return;
    const sections = ['archive', 'highlights', 'tools', 'prs', 'projects', 'credentials'];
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
  }, [isAllPrsPage]);

  return (
    <div className="site-shell">
      <HeaderNav
        onOpenPalette={() => setIsPaletteOpen(true)}
        activeSection={isAllPrsPage ? 'all-prs' : activeSection}
      />

      <main className="main-container">
        {isAllPrsPage ? (
          <AllPrsPage
            onBack={() => {
              window.location.hash = '#overview';
            }}
            onSelectPr={openPr}
          />
        ) : (
          <>
            <IntroSection />
            <UpstreamHighlights />
            <ToolsSection />
            <PrExplorerSection onSelectPr={openPr} />
            <ProjectsAndCredentials />
          </>
        )}
      </main>

      <Footer />

      <ContributionDrawer
        pr={selectedPr}
        onClose={closePr}
      />

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectPr={openPr}
      />
    </div>
  );
}
