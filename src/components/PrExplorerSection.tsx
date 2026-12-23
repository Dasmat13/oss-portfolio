import { useMemo, useState } from 'react';
import type { FC } from 'react';
import { ArrowRight, CircleDot, CheckCircle2, ExternalLink, GitMerge, GitPullRequest, MessageSquare, Search, X } from 'lucide-react';
import { ALL_ISSUES, ALL_PULL_REQUESTS, METRICS, type PullRequest } from '../data/portfolioData';
import { ALL_ACCOUNT_PRS } from '../data/allAccountPrs';

interface PrExplorerSectionProps {
  onSelectPr: (pr: PullRequest) => void;
}

const PR_FILTER_TABS = [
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

const ISSUE_FILTER_TABS = [
  { id: 'all', label: 'All', count: METRICS.totalIssues },
  { id: 'open', label: 'Open', count: METRICS.openIssues },
  { id: 'closed', label: 'Closed', count: METRICS.closedIssues },
  { id: 'sig-scheduling', label: 'Kueue' },
  { id: 'sig-multicluster', label: 'LeaderWorkerSet' },
  { id: 'cncf-openssf', label: 'Backstage & Minder' }
];

const TOP_PR_REPOS = [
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

const TOP_ISSUE_REPOS = [
  'kubernetes-sigs/kueue',
  'kubernetes-sigs/lws',
  'backstage/backstage',
  'kubernetes-sigs/dra-driver-cpu',
  'mindersec/minder'
];

const matchesPrTab = (sig: string, state: string, tab: string): boolean => {
  switch (tab) {
    case 'all':
      return true;
    case 'merged':
      return state === 'merged';
    case 'open':
      return state === 'open';
    case 'closed':
      return state === 'closed';
    case 'sig-scheduling':
      return sig === 'SIG Scheduling';
    case 'sig-multicluster':
      return sig === 'SIG Multi-Cluster (LWS)';
    case 'cncf-openssf':
      return sig === 'CNCF & OpenSSF';
    case 'k8s-infra':
      return (
        sig === 'Cluster Lifecycle & Infra' ||
        sig === 'SIG Node & DRA' ||
        sig === 'API Machinery' ||
        sig === 'SIG Autoscaling' ||
        sig === 'SIG CLI & Tools' ||
        sig === 'SIG Docs'
      );
    case 'networking':
      return sig === 'Networking & CNI';
    case 'observability':
      return sig === 'Observability & Data' || sig === 'Ecosystem & Web';
    default:
      return true;
  }
};

export const PrExplorerSection: FC<PrExplorerSectionProps> = ({ onSelectPr }) => {
  const [mode, setMode] = useState<'prs' | 'issues'>('prs');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'merged'>('newest');
  const [visibleCount, setVisibleCount] = useState(12);

  const switchMode = (nextMode: 'prs' | 'issues') => {
    setMode(nextMode);
    setActiveTab('all');
    setSelectedRepo(null);
    setSearchQuery('');
    setVisibleCount(12);
  };

  const repoCounts = useMemo(() => {
    const map = new Map<string, number>();
    const source = mode === 'prs' ? ALL_PULL_REQUESTS : ALL_ISSUES;
    const topList = mode === 'prs' ? TOP_PR_REPOS : TOP_ISSUE_REPOS;
    for (const item of source) {
      map.set(item.repo, (map.get(item.repo) || 0) + 1);
    }
    return topList
      .map(repo => ({
        repo,
        short: repo.split('/')[1],
        count: map.get(repo) || 0
      }))
      .filter(r => r.count > 0);
  }, [mode]);

  const filteredPrs = useMemo(() => {
    if (mode !== 'prs') return [];
    const list = ALL_PULL_REQUESTS.filter(pr => {
      if (!matchesPrTab(pr.sig, pr.state, activeTab)) return false;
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
  }, [mode, activeTab, selectedRepo, searchQuery, sortBy]);

  const filteredIssues = useMemo(() => {
    if (mode !== 'issues') return [];
    return ALL_ISSUES.filter(issue => {
      if (!matchesPrTab(issue.sig, issue.state, activeTab)) return false;
      if (selectedRepo && issue.repo !== selectedRepo) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const hit =
          issue.title.toLowerCase().includes(q) ||
          issue.repo.toLowerCase().includes(q) ||
          issue.number.toString().includes(q) ||
          issue.sig.toLowerCase().includes(q);
        if (!hit) return false;
      }

      return true;
    });
  }, [mode, activeTab, selectedRepo, searchQuery]);

  const tabs = mode === 'prs' ? PR_FILTER_TABS : ISSUE_FILTER_TABS;
  const totalFiltered = mode === 'prs' ? filteredPrs.length : filteredIssues.length;

  return (
    <section id="prs" className="page-section">
      <div className="section-header">
        <div>
          <div className="explorer-title-row">
            <h2 className="section-title">Upstream Contributions</h2>
            <div className="mode-switch" role="tablist" aria-label="Contribution type">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'prs'}
                onClick={() => switchMode('prs')}
                className={`mode-btn ${mode === 'prs' ? 'active' : ''}`}
              >
                Pull Requests <span className="tab-count">{METRICS.totalPrs}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'issues'}
                onClick={() => switchMode('issues')}
                className={`mode-btn ${mode === 'issues' ? 'active' : ''}`}
              >
                Issues Filed <span className="tab-count">{METRICS.totalIssues}</span>
              </button>
            </div>
          </div>
          <p className="section-subtitle">
            {mode === 'prs'
              ? `${METRICS.totalPrs} pull requests across ${METRICS.cncfRepos} upstream repositories. Select any row for live diff stats.`
              : `${METRICS.totalIssues} bug reports, cleanup trackers, and feature proposals filed upstream.`}
          </p>
        </div>

        <div className="pr-controls">
          {mode === 'prs' && (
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
          )}

          <div className="pr-search-box">
            <Search size={14} className="pr-search-icon" />
            <input
              type="text"
              placeholder={mode === 'prs' ? 'Filter PRs by title, repo, #number' : 'Filter issues by title, repo, #number'}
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

      <div className="filter-tabs" role="tablist" aria-label="Filter items">
        {tabs.map(tab => (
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
        {totalFiltered === 0 ? (
          <div className="pr-empty">
            No {mode === 'prs' ? 'pull requests' : 'issues'} match the current filter.
          </div>
        ) : mode === 'prs' ? (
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
        ) : (
          filteredIssues.slice(0, visibleCount).map(issue => (
            <a
              key={`${issue.repo}-${issue.number}`}
              href={issue.url}
              target="_blank"
              rel="noreferrer"
              className="pr-row"
            >
              <div className="pr-row-main">
                <div className="pr-row-meta">
                  <span className={`pr-state ${issue.state === 'open' ? 'state-open' : 'state-merged'}`}>
                    {issue.state === 'open' ? <CircleDot size={12} /> : <CheckCircle2 size={12} />}
                    <span>{issue.state}</span>
                  </span>
                  <span className="pr-repo">{issue.repo}</span>
                  <span className="pr-num">#{issue.number}</span>
                  <span className="pr-sig">{issue.sig}</span>
                  {issue.comments > 0 && (
                    <span className="issue-comments">
                      <MessageSquare size={11} />
                      <span>{issue.comments}</span>
                    </span>
                  )}
                </div>
                <div className="pr-title">{issue.title}</div>
              </div>

              <div className="pr-row-right">
                <span className="pr-date">{issue.created_at}</span>
                <span className="pr-ext" aria-hidden="true">
                  <ExternalLink size={13} />
                </span>
              </div>
            </a>
          ))
        )}
      </div>

      <div className="pr-footer">
        <span className="pr-count-note">
          Showing {Math.min(visibleCount, totalFiltered)} of {totalFiltered}{' '}
          {mode === 'prs' ? 'pull requests' : 'issues'}
          {mode === 'prs' && (
            <>
              {' · '}
              <a href="#all-prs" className="all-prs-inline-link">
                View all {ALL_ACCOUNT_PRS.length} account PRs <ArrowRight size={12} />
              </a>
            </>
          )}
        </span>

        {totalFiltered > visibleCount && (
          <button
            type="button"
            onClick={() => setVisibleCount(prev => prev + 16)}
            className="load-more-btn"
          >
            Show more ({totalFiltered - visibleCount} remaining)
          </button>
        )}
      </div>
    </section>
  );
};
