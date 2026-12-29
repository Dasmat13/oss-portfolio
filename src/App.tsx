import { useCallback, useEffect, useRef, useState } from 'react';
import { Lab } from './lab/Lab';
import { stations } from './lab/stations';
import { Banner, CaseFiles, Library } from './lab/Exhibits';
import { PROFILE } from './data/portfolioData';
import { ArrowLeft, Search, X } from 'lucide-react';
import './lab/lab.css';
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
  let raw: string;
  try {
    raw = decodeURIComponent(hash.slice(4));
  } catch {
    return null;
  }
  const sep = raw.lastIndexOf('#');
  if (sep === -1) return null;
  const repo = raw.slice(0, sep);
  const num = Number(raw.slice(sep + 1));
  if (!repo || !Number.isFinite(num)) return null;

  const upstream = ALL_PULL_REQUESTS.find((p) => p.repo === repo && p.number === num);
  if (upstream) return upstream;

  const acct = ALL_ACCOUNT_PRS.find((p) => p.repo === repo && p.number === num);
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

function readStation() {
  const id = location.hash.slice(1);
  if (id === 'all-prs' || stations.some((s) => s.id === id)) return id;
  return id.startsWith('pr=') ? 'prs' : '';
}

export default function App() {
  const [station, setStation] = useState(readStation);
  const [palette, setPalette] = useState(false);
  const [selected, setSelected] = useState(() => findPrFromHash(location.hash));
  const [visited, setVisited] = useState(() => new Set<string>());
  const reader = useRef<HTMLDivElement>(null);
  const navigate = useCallback((id: string) => {
    setStation(id);
    setSelected(null);
    history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
  }, []);
  useEffect(() => {
    function sync() {
      const id = readStation();
      setStation(id);
      setSelected(findPrFromHash(location.hash));
    }
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);
  useEffect(() => {
    if (!station) return;
    setVisited((prev) => new Set(prev).add(station === 'all-prs' ? 'prs' : station));
    const pane = reader.current!;
    pane.scrollTop = 0;
    pane.parentElement
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'instant' });
    pane.focus({ preventScroll: true });
  }, [station]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape' && !selected && !palette) navigate('');
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !selected) {
        e.preventDefault();
        setPalette((v) => !v);
      }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [navigate, palette, selected]);
  const openPr = useCallback((pr: PullRequest) => {
    setSelected(pr);
    history.replaceState(null, '', buildPrHash(pr));
  }, []);
  const closePr = useCallback(() => {
    setSelected(null);
    history.replaceState(null, '', station ? '#' + station : location.pathname + location.search);
  }, [station]);
  const open = useCallback((i: number) => navigate(stations[i].id), [navigate]);
  const search = useCallback(() => setPalette(true), []);
  return (
    <>
      <Lab
        inspect={openPr}
        paused={!!station || palette || !!selected}
        open={open}
        search={search}
        visited={visited}
      />
      {station && (
        <div
          className="terminal-shade"
          onClick={(e) => {
            if (e.target === e.currentTarget) navigate('');
          }}
          inert={!!selected || palette}
        >
          <section className="terminal" role="dialog" aria-modal="true" aria-label="Portfolio">
            <header>
              <button onClick={() => navigate('')}>
                <ArrowLeft size={17} /> Back
              </button>
              <strong>Dasmat Hansda　/　Portfolio</strong>
              <button aria-label="Search portfolio" onClick={search}>
                <Search size={18} />
              </button>
              <button aria-label="Close portfolio" onClick={() => navigate('')}>
                <X size={20} />
              </button>
            </header>
            <nav aria-label="Portfolio sections">
              {stations.map((s) => (
                <button
                  key={s.id}
                  aria-current={station === s.id ? 'page' : undefined}
                  onClick={() => navigate(s.id)}
                >
                  {s.name}
                </button>
              ))}
            </nav>
            <div className="terminal-body" ref={reader} tabIndex={-1}>
              {station !== 'archive' && <Banner id={station} />}
              {station === 'archive' && <IntroSection />}
              {station === 'highlights' && (
                <>
                  <CaseFiles open={openPr} />
                  <UpstreamHighlights open={openPr} />
                </>
              )}
              {station === 'tools' && <ToolsSection />}
              {station === 'prs' && <PrExplorerSection onSelectPr={openPr} />}
              {station === 'all-prs' && <AllPrsPage onSelectPr={openPr} onBack={() => navigate('prs')} />}
              {(station === 'projects' || station === 'credentials') && (
                <ProjectsAndCredentials section={station} />
              )}
              {station === 'stack' && (
                <>
                  <h2 className="section-title">Technology library</h2>
                  <p className="section-subtitle">
                    Languages, platforms and tools from my projects and open source work.
                  </p>
                  <Library />
                </>
              )}
              {station === 'contact' && (
                <>
                  <h2 className="section-title">Contact Dasmat</h2>
                  <p className="section-subtitle">
                    {PROFILE.location} · <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
                  </p>
                  <Footer />
                  <object
                    className="resume-view"
                    type="application/pdf"
                    data={PROFILE.resumeUrl}
                    aria-label="Résumé"
                  >
                    <a href={PROFILE.resumeUrl} download>
                      Download résumé
                    </a>
                  </object>
                </>
              )}
            </div>
          </section>
        </div>
      )}
      <ContributionDrawer pr={selected} onClose={closePr} />
      <CommandPalette isOpen={palette} onClose={() => setPalette(false)} onSelectPr={openPr} />
    </>
  );
}
