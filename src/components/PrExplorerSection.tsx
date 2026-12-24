import { useMemo, useState } from 'react';
import type { FC } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CircleDot,
  ExternalLink,
  GitMerge,
  GitPullRequest,
  Link2,
  MessageSquare,
  Search,
  ShieldCheck,
  Tag,
  X
} from 'lucide-react';
import {
  ALL_ISSUES,
  ALL_PULL_REQUESTS,
  ALL_REVIEWS,
  METRICS,
  OWNERS_REFS,
  type PullRequest
} from '../data/portfolioData';
import { ALL_ACCOUNT_PRS } from '../data/allAccountPrs';

interface PrExplorerSectionProps {
  onSelectPr: (pr: PullRequest) => void;
}

type ExplorerMode = 'prs' | 'issues' | 'reviews';

const PR_FILTER_TABS = [
  { id: 'all', label: 'All', count: METRICS.totalPrs },
  { id: 'merged', label: 'Merged', count: METRICS.mergedPrs },
  { id: 'open', label: 'Open', count: METRICS.openPrs },
  { id: 'released', label: 'Released', count: METRICS.releasedPrs },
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
  { id: 'linked', label: 'Linked to PR' },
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

const matchesTab = (sig: string, state: string, tab: string, hasRelease?: boolean, hasLinkedPr?: boolean): boolean => {
  switch (tab) {
    case 'all':
      return true;
    case 'merged':
      return state === 'merged';
    case 'open':
      return state === 'open';
    case 'closed':
      return state === 'closed';
    case 'released':
      return Boolean(hasRelease);
    case 'linked':
      return Boolean(hasLinkedPr);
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

function formatReviewLabel(state: string): string {
  if (state === 'APPROVED') return 'approved';
  if (state === 'CHANGES_REQUESTED') return 'changes requested';
  return 'commented';
}

export const PrExplorerSection: FC<PrExplorerSectionProps> = ({ onSelectPr }) => {
  const [mode, setMode] = useState<ExplorerMode>('prs');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedRepo, setSelectedRepo] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'merged'>('newest');
  const [visibleCount, setVisibleCount] = useState(12);

  const switchMode = (nextMode: ExplorerMode) => {
    setMode(nextMode);
    setActiveTab('all');
    setSelectedRepo(null);
    setSearchQuery('');
    setVisibleCount(12);
  };

  const repoCounts = useMemo(() => {
    if (mode === 'reviews') return [];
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
      if (!matchesTab(pr.sig, pr.state, activeTab, Boolean(pr.release))) return false;
      if (selectedRepo && pr.repo !== selectedRepo) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const hit =
          pr.title.toLowerCase().includes(q) ||
          pr.repo.toLowerCase().includes(q) ||
          pr.number.toString().includes(q) ||
          pr.sig.toLowerCase().includes(q) ||
          (pr.release && pr.release.toLowerCase().includes(q));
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
      const hasLinked = Boolean(issue.linkedPrs && issue.linkedPrs.length > 0);
      if (!matchesTab(issue.sig, issue.state, activeTab, false, hasLinked)) return false;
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

  const filteredReviews = useMemo(() => {
    if (mode !== 'reviews') return [];
    const q = searchQuery.toLowerCase().trim();
    return ALL_REVIEWS.filter(rev => {
      if (!q) return true;
      return (
        rev.title.toLowerCase().includes(q) ||
        rev.repo.toLowerCase().includes(q) ||
        rev.number.toString().includes(q) ||
        rev.sig.toLowerCase().includes(q)
      );
    });
  }, [mode, searchQuery]);

  const tabs = mode === 'prs' ? PR_FILTER_TABS : mode === 'issues' ? ISSUE_FILTER_TABS : [];
  const totalFiltered =
    mode === 'prs'
      ? filteredPrs.length
      : mode === 'issues'
      ? filteredIssues.length
      : filteredReviews.length;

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
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'reviews'}
                onClick={() => switchMode('reviews')}
                className={`mode-btn ${mode === 'reviews' ? 'active' : ''}`}
              >
                Reviews &amp; OWNERS <span className="tab-count">{ALL_REVIEWS.length}</span>
              </button>
            </div>
          </div>
          <p className="section-subtitle">
            {mode === 'prs'
              ? `${METRICS.totalPrs} pull requests across ${METRICS.cncfRepos} upstream repositories. Select any row for cached diff stats.`
              : mode === 'issues'
              ? `${METRICS.totalIssues} bug reports, cleanup trackers, and feature proposals filed upstream, linked to PRs where resolved.`
              : `Upstream PR code reviews and repository OWNERS reviewer entries.`}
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
              placeholder={
                mode === 'prs'
                  ? 'Filter PRs by title, repo, #num, release'
                  : mode === 'issues'
                  ? 'Filter issues by title, repo, #number'
                  : 'Filter reviews by title, repo, #num'
              }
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

      {tabs.length > 0 && (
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
      )}

      {repoCounts.length > 0 && (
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
      )}

      {mode === 'reviews' && OWNERS_REFS.length > 0 && (
        <div className="owners-card-list">
          {OWNERS_REFS.map(owner => (
            <div key={`${owner.repo}:${owner.path}`} className="owners-card">
              <div className="owners-card-left">
                <ShieldCheck size={15} className="owners-icon" />
                <div>
                  <div className="owners-card-top">
                    <span className="owners-repo">{owner.repo}</span>
                    <span className="owners-role">{owner.role}</span>
                  </div>
                  <div className="owners-path">{owner.path}</div>
                  <p className="owners-scope">{owner.scope}</p>
                </div>
              </div>
              <div className="owners-card-links">
                <a href={owner.prUrl} target="_blank" rel="noreferrer" className="highlight-pr-link">
                  <span>{owner.prLabel}</span>
                  <ExternalLink size={10} />
                </a>
                <a href={owner.url} target="_blank" rel="noreferrer" className="highlight-pr-link">
                  <span>OWNERS</span>
                  <ExternalLink size={10} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pr-list">
        {totalFiltered === 0 ? (
          <div className="pr-empty">
            No {mode === 'prs' ? 'pull requests' : mode === 'issues' ? 'issues' : 'reviews'} match the current filter.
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
                  {pr.release && (
                    <span className="release-badge">
                      <Tag size={10} /> {pr.release}
                    </span>
                  )}
                  {pr.additions !== undefined && pr.deletions !== undefined && (
                    <span className="row-diff-stat">
                      <span className="diff-add">+{pr.additions}</span>
                      <span className="diff-del">-{pr.deletions}</span>
                    </span>
                  )}
                  {pr.linkedIssues && pr.linkedIssues.length > 0 && (
                    <span className="linked-chip" title={`Linked to issue #${pr.linkedIssues[0].number}`}>
                      <Link2 size={10} /> #{pr.linkedIssues[0].number}
                    </span>
                  )}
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
        ) : mode === 'issues' ? (
          filteredIssues.slice(0, visibleCount).map(issue => (
            <div key={`${issue.repo}-${issue.number}`} className="pr-row issue-row-static">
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
                <a href={issue.url} target="_blank" rel="noreferrer" className="pr-title issue-title-link">
                  {issue.title}
                </a>
                {issue.linkedPrs && issue.linkedPrs.length > 0 && (
                  <div className="linked-prs-row">
                    {issue.linkedPrs.map(lp => {
                      const match = ALL_PULL_REQUESTS.find(p => p.repo === lp.repo && p.number === lp.number);
                      return (
                        <button
                          key={`${lp.repo}#${lp.number}`}
                          type="button"
                          className={`linked-pr-chip state-${lp.state}`}
                          onClick={() => {
                            if (match) onSelectPr(match);
                            else window.open(lp.url, '_blank', 'noreferrer');
                          }}
                          title={lp.title}
                        >
                          <GitMerge size={10} />
                          <span>PR #{lp.number} · {lp.state}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pr-row-right">
                <span className="pr-date">{issue.created_at}</span>
                <a
                  href={issue.url}
                  target="_blank"
                  rel="noreferrer"
                  className="pr-ext"
                  aria-label={`Open ${issue.repo} #${issue.number} on GitHub`}
                >
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))
        ) : (
          filteredReviews.slice(0, visibleCount).map(rev => (
            <a
              key={`${rev.repo}#${rev.number}`}
              href={rev.url}
              target="_blank"
              rel="noreferrer"
              className="pr-row"
            >
              <div className="pr-row-main">
                <div className="pr-row-meta">
                  <span className={`pr-state state-${rev.prState}`}>
                    {rev.prState === 'merged' ? <GitMerge size={12} /> : <GitPullRequest size={12} />}
                    <span>{rev.prState}</span>
                  </span>
                  <span className="review-state-badge">
                    {formatReviewLabel(rev.reviewState)}
                    {rev.reviewCount > 1 ? ` ×${rev.reviewCount}` : ''}
                  </span>
                  <span className="pr-repo">{rev.repo}</span>
                  <span className="pr-num">#{rev.number}</span>
                  <span className="pr-sig">{rev.sig}</span>
                </div>
                <div className="pr-title">{rev.title}</div>
              </div>

              <div className="pr-row-right">
                <span className="pr-date">{rev.reviewed_at}</span>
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
          {mode === 'prs' ? 'pull requests' : mode === 'issues' ? 'issues' : 'reviews'}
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
