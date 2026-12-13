import type { FC } from 'react';
import { GitPullRequest, GitMerge, FolderGit2, Flame } from 'lucide-react';
import { METRICS } from '../../data/portfolioData';

export const BentoStats: FC = () => {
  return (
    <div className="bento-card bento-stats">
      <div className="bento-card-header">
        <span className="card-pill">
          <Flame size={12} />
          <span>Telemetry</span>
        </span>
        <span className="card-badge-muted">Real-time</span>
      </div>

      <div className="stats-metric-grid">
        <div className="stat-item">
          <div className="stat-label-row">
            <GitPullRequest size={14} className="stat-icon-cyan" />
            <span className="stat-label">Total PRs</span>
          </div>
          <span className="stat-num">{METRICS.totalPrs}</span>
          <span className="stat-desc">Upstream OSS &amp; CNCF</span>
        </div>

        <div className="stat-item">
          <div className="stat-label-row">
            <GitMerge size={14} className="stat-icon-green" />
            <span className="stat-label">Merged</span>
          </div>
          <span className="stat-num stat-green">{METRICS.mergedPrs}</span>
          <span className="stat-desc">SIGs &amp; Subprojects</span>
        </div>

        <div className="stat-item">
          <div className="stat-label-row">
            <FolderGit2 size={14} className="stat-icon-purple" />
            <span className="stat-label">Repos</span>
          </div>
          <span className="stat-num">{METRICS.cncfRepos}</span>
          <span className="stat-desc">Distinct Upstreams</span>
        </div>

        <div className="stat-item">
          <div className="stat-label-row">
            <Flame size={14} className="stat-icon-amber" />
            <span className="stat-label">Activity</span>
          </div>
          <span className="stat-num">{METRICS.totalContributions}</span>
          <span className="stat-desc">2026 Contributions</span>
        </div>
      </div>

      <div className="stats-ratio-bar">
        <div
          className="ratio-segment merged"
          style={{ width: `${(METRICS.mergedPrs / METRICS.totalPrs) * 100}%` }}
          title={`${METRICS.mergedPrs} Merged`}
        ></div>
        <div
          className="ratio-segment open"
          style={{ width: `${(METRICS.openPrs / METRICS.totalPrs) * 100}%` }}
          title={`${METRICS.openPrs} Open`}
        ></div>
        <div
          className="ratio-segment closed"
          style={{ width: `${(METRICS.closedPrs / METRICS.totalPrs) * 100}%` }}
          title={`${METRICS.closedPrs} Closed`}
        ></div>
      </div>
      <div className="stats-ratio-legend">
        <span><span className="dot-green"></span> {METRICS.mergedPrs} Merged</span>
        <span><span className="dot-amber"></span> {METRICS.openPrs} Open</span>
        <span><span className="dot-dim"></span> {METRICS.closedPrs} Closed</span>
      </div>
    </div>
  );
};
