import { useMemo, useState } from 'react';
import type { FC } from 'react';
import { ExternalLink, GitMerge, GitPullRequest, Search, X } from 'lucide-react';
import { ALL_PULL_REQUESTS, METRICS, type PullRequest } from '../data/portfolioData';

interface PrExplorerSectionProps {
  onSelectPr: (pr: PullRequest) => void;
}

const FILTER_TABS = [
  { id: 'all', label: 'All', count: METRICS.totalPrs },
  { id: 'merged', label: 'Merged', count: METRICS.mergedPrs },
  { id: 'open', label: 'Open', count: METRICS.openPrs },
  { id: 'sig-scheduling', label: 'Kueue & Scheduling' },
  { id: 'sig-multicluster', label: 'LeaderWorkerSet' },
  { id: 'cncf-openssf', label: 'Backstage & CNCF' },
  { id: 'k8s-infra', label: 'K8s Core & Infra' },
  { id: 'networking', label: 'Networking' },
  { id: 'observability', label: 'Observability & Web' }
];

const TOP_REPOS = [
  'kubernetes-sigs/kueue',
  'kubernetes-sigs/lws',
  'backstage/backstage',
  'kubernetes-sigs/kubespray',
  'kubernetes/kubernetes',
  'backstage/community-plugins',
  'mindersec/minder',
  'argoproj/argo-cd',
  'cilium/cilium',
  'ClickHouse/ClickHouse'
];

const matchesTab = (pr: PullRequest, tab: string): boolean => {
  switch (tab) {
    case 'all':
      return true;
    case 'merged':
      return pr.state === 'merged';
    case 'open':
      return pr.state === 'open';
    case 'sig-scheduling':
      return pr.sig === 'SIG Scheduling';
    case 'sig-multicluster':
      return pr.sig === 'SIG Multi-Cluster (LWS)';
    case 'cncf-openssf':
      return pr.sig === 'CNCF & OpenSSF';
    case 'k8s-infra':
      return (
        pr.sig === 'Cluster Lifecycle & Infra' ||
        pr.sig === 'SIG Node & DRA' ||
        pr.sig === 'API Machinery' ||
        pr.sig === 'SIG Autoscaling' ||
        pr.sig === 'SIG CLI & Tools' ||
        pr.sig === 'SIG Docs'
      );
    case 'networking':
      return pr.sig === 'Networking & CNI';
    case 'observability':
      return pr.sig === 'Observability & Data' || pr.sig === 'Ecosystem & Web';
    default:
      return true;
  }
};

export const PrExplorerSection: FC<PrExplorerSectionProps> = ({ onSelectPr }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'merged'>('newest');
  const [visibleCount, setVisibleCount] = useState(12);

  const repoCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const pr of ALL_PULL_REQUESTS) {
      map.set(pr.repo, (map.get(pr.repo) || 0) + 1);
    }
    return TOP_REPOS.map(repo => ({
      repo,
      short: repo.split('/')[1],
      count: map.get(repo) || 0
    })).filter(r => r.count > 0);
  }, []);

  const filteredPrs = useMemo(() => {
    const list = ALL_PULL_REQUESTS.filter(pr => {
      if (!matchesTab(pr, activeTab)) return false;
      if (selectedRepo && pr.repo !== selectedRepo) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const hit =
          pr.title.toLowerCase().includes(q) ||
          pr.repo.toLowerCase().includes(q) ||
          pr.number.toString().includes(q) ||
          pr.sig.toLowerCase().includes(q);
        if (!hit) return false;
      }

      return true;
    });

    if (sortBy === 'merged') {
      const rank = { merged: 0, open: 1, closed: 2 };
      return [...list].sort((a, b) => rank[a.state] - rank[b.state]);
    }
    return list;
  }, [activeTab, selectedRepo, searchQuery, sortBy]);

  return (
    <section id="prs" className="page-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Upstream Pull Requests</h2>
          <p className="section-subtitle">
            {METRICS.totalPrs} pull requests across {METRICS.cncfRepos} upstream repositories. Select any row for details.
          </p>
        </div>

        <div className="pr-controls">
          <div className="sort-toggle" role="group" aria-label="Sort pull requests">
            <button
              type="button"
              onClick={() => setSortBy('newest')}
              className={`sort-btn ${sortBy === 'newest' ? 'active' : ''}`}
            >
              Newest
            </button>
            <button
              type="button"
              onClick={() => setSortBy('merged')}
              className={`sort-btn ${sortBy === 'merged' ? 'active' : ''}`}
            >
              Merged first
            </button>
          </div>

          <div className="pr-search-box">
          <Search size={14} className="pr-search-icon" />
          <input
            type="text"
            placeholder="Filter by title, repo, or #number"
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setVisibleCount(12);
            }}
            className="pr-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="pr-search-clear"
              aria-label="Clear search"
            >
              <X size={13} />
            </button>
          )}
          </div>
        </div>
      </div>

      <div className="filter-tabs" role="tablist" aria-label="Filter pull requests">
        {FILTER_TABS.map(tab => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              setSelectedRepo(null);
              setVisibleCount(12);
            }}
            className={`filter-tab ${activeTab === tab.id ? 'active' : ''}`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && <span className="tab-count">{tab.count}</span>}
          </button>
        ))}
      </div>

      <div className="repo-strip">
        <span className="repo-strip-label">Repos:</span>
        {repoCounts.map(item => (
          <button
            key={item.repo}
            type="button"
            onClick={() => {
              setSelectedRepo(prev => (prev === item.repo ? null : item.repo));
              setVisibleCount(12);
            }}
            className={`repo-chip ${selectedRepo === item.repo ? 'active' : ''}`}
            title={item.repo}
          >
            <span>{item.short}</span>
            <span className="repo-chip-count">{item.count}</span>
          </button>
        ))}
        {selectedRepo && (
          <button
            type="button"
            onClick={() => setSelectedRepo(null)}
            className="repo-clear-btn"
          >
            Reset repo
          </button>
        )}
      </div>

      <div className="pr-list">
        {filteredPrs.length === 0 ? (
          <div className="pr-empty">No pull requests match the current filter.</div>
        ) : (
          filteredPrs.slice(0, visibleCount).map(pr => (
            <div
              key={`${pr.repo}-${pr.number}`}
              onClick={() => onSelectPr(pr)}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPr(pr);
                }
              }}
              role="button"
              tabIndex={0}
              className="pr-row"
            >
              <div className="pr-row-main">
                <div className="pr-row-meta">
                  <span className={`pr-state state-${pr.state}`}>
                    {pr.state === 'merged' ? <GitMerge size={12} /> : <GitPullRequest size={12} />}
                    <span>{pr.state}</span>
                  </span>
                  <span className="pr-repo">{pr.repo}</span>
                  <span className="pr-num">#{pr.number}</span>
                  <span className="pr-sig">{pr.sig}</span>
                </div>
                <div className="pr-title">{pr.title}</div>
              </div>

              <div className="pr-row-right">
                <span className="pr-date">{pr.created_at}</span>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="pr-ext"
                  title="Open on GitHub"
                  aria-label={`Open ${pr.repo} #${pr.number} on GitHub`}
                >
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="pr-footer">
        <span className="pr-count-note">
          Showing {Math.min(visibleCount, filteredPrs.length)} of {filteredPrs.length} pull requests
        </span>

        {filteredPrs.length > visibleCount && (
          <button
            type="button"
            onClick={() => setVisibleCount(prev => prev + 16)}
            className="load-more-btn"
          >
            Show more ({filteredPrs.length - visibleCount} remaining)
          </button>
        )}
      </div>
    </section>
  );
};
