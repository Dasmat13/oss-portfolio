import { useState, useMemo } from 'react';
import type { FC } from 'react';
import { GitPullRequest, GitMerge, Search, ExternalLink, ArrowRight } from 'lucide-react';
import { ALL_PULL_REQUESTS, METRICS, type PullRequest } from '../../data/portfolioData';

interface BentoPrExplorerProps {
  onSelectPr: (pr: PullRequest) => void;
}

const TABS = [
  { id: 'all', label: 'All PRs', count: METRICS.totalPrs },
  { id: 'merged', label: 'Merged', count: METRICS.mergedPrs },
  { id: 'open', label: 'Open', count: METRICS.openPrs },
  { id: 'sig-scheduling', label: 'Kueue & Scheduling' },
  { id: 'sig-multicluster', label: 'LeaderWorkerSet' },
  { id: 'cncf-openssf', label: 'CNCF & OpenSSF' },
  { id: 'k8s-infra', label: 'K8s Core & Infra' },
  { id: 'networking', label: 'Networking & CNI' },
  { id: 'observability', label: 'Observability & Data' }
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

export const BentoPrExplorer: FC<BentoPrExplorerProps> = ({ onSelectPr }) => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(8);

  const filteredPrs = useMemo(() => {
    return ALL_PULL_REQUESTS.filter(pr => {
      if (!matchesTab(pr, activeTab)) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = pr.title.toLowerCase().includes(q);
        const matchesRepo = pr.repo.toLowerCase().includes(q);
        const matchesNum = pr.number.toString().includes(q);
        const matchesSig = pr.sig.toLowerCase().includes(q);
        if (!matchesTitle && !matchesRepo && !matchesNum && !matchesSig) return false;
      }

      return true;
    });
  }, [activeTab, searchQuery]);

  return (
    <div id="prs" className="bento-card bento-prs">
      <div className="bento-prs-header">
        <div className="prs-header-left">
          <span className="card-pill">
            <GitPullRequest size={12} />
            <span>Contributions</span>
          </span>
          <h2 className="prs-title">Upstream Kubernetes, CNCF &amp; Open Source PRs</h2>
        </div>

        <div className="prs-search-wrapper">
          <Search size={14} className="search-lens" />
          <input
            type="text"
            placeholder="Search PRs, repos, #numbers..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="prs-search-input"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="search-clear">✕</button>
          )}
        </div>
      </div>

      {/* Tabs Row */}
      <div className="prs-tabs-row">
        {TABS.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setVisibleCount(8);
              }}
              className={`prs-filter-tab ${isActive ? 'active' : ''}`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="tab-pill-num">{tab.count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* PR Cards Grid */}
      <div className="bento-pr-items-grid">
        {filteredPrs.slice(0, visibleCount).map(pr => (
          <div
            key={`${pr.repo}-${pr.number}`}
            onClick={() => onSelectPr(pr)}
            className={`bento-pr-item state-${pr.state}`}
          >
            <div className="pr-item-top">
              <span className={`pr-badge badge-${pr.state}`}>
                {pr.state === 'merged' ? <GitMerge size={11} /> : <GitPullRequest size={11} />}
                <span>{pr.state.toUpperCase()}</span>
              </span>
              <span className="pr-repo-text">{pr.repo}</span>
              <span className="pr-num-text">#{pr.number}</span>
            </div>

            <h3 className="pr-item-title">{pr.title}</h3>

            {pr.impact && (
              <p className="pr-item-impact">{pr.impact}</p>
            )}

            <div className="pr-item-footer">
              <span className="pr-sig-badge">{pr.sig}</span>
              <div className="pr-actions">
                <span className="pr-date-text">{pr.created_at}</span>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={e => e.stopPropagation()}
                  className="pr-out-link"
                  title="View on GitHub"
                >
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer / Pagination */}
      <div className="bento-prs-footer">
        <span className="prs-count-text">
          Showing {Math.min(visibleCount, filteredPrs.length)} of {filteredPrs.length} contributions
        </span>

        {filteredPrs.length > visibleCount && (
          <button
            onClick={() => setVisibleCount(prev => prev + 8)}
            className="load-more-prs-btn"
          >
            <span>Show more pull requests</span>
            <ArrowRight size={13} />
          </button>
        )}
      </div>
    </div>
  );
};
