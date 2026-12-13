import { useState } from 'react';
import type { FC } from 'react';
import { Check, Copy, ExternalLink, FileText, MapPin } from 'lucide-react';
import { CONTRIBUTION_WEEKS, METRICS, ORGANIZATIONS, PROFILE, REPO_BREAKDOWN } from '../data/portfolioData';

export const IntroSection: FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mergedPct = (METRICS.mergedPrs / METRICS.totalPrs) * 100;
  const openPct = (METRICS.openPrs / METRICS.totalPrs) * 100;
  const closedPct = (METRICS.closedPrs / METRICS.totalPrs) * 100;

  return (
    <section id="overview" className="intro-wrapper">
      <div className="intro-section">
        <div className="intro-main">
          <div className="intro-identity">
            <img src={PROFILE.avatar} alt={PROFILE.name} className="profile-avatar" />
            <div>
              <h1 className="profile-name">{PROFILE.name}</h1>
              <p className="profile-role">
                {PROFILE.title} · <MapPin size={12} className="inline-icon" /> {PROFILE.location}
              </p>
            </div>
          </div>

          <p className="profile-bio">{PROFILE.bio}</p>

          <div className="org-badges-row" aria-label="GitHub organizations">
            {ORGANIZATIONS.map(org => (
              <a
                key={org.login}
                href={org.url}
                target="_blank"
                rel="noreferrer"
                className="org-badge-link"
                title={org.description}
              >
                <img src={org.avatar} alt={org.login} className="org-avatar" />
                <span className="org-login">{org.login}</span>
                <span className="org-role-tag">{org.role}</span>
              </a>
            ))}
          </div>

          <div className="intro-links">
            <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer" className="text-link">
              <FileText size={12} /> Resume (PDF)
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-link">
              github.com/{PROFILE.handle} <ExternalLink size={12} />
            </a>
            <a href={PROFILE.devstats} target="_blank" rel="noreferrer" className="text-link">
              CNCF DevStats <ExternalLink size={12} />
            </a>
            <a href={PROFILE.devto} target="_blank" rel="noreferrer" className="text-link">
              Dev.to <ExternalLink size={12} />
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="text-link">
              LinkedIn <ExternalLink size={12} />
            </a>
            <button type="button" onClick={handleCopyEmail} className="copy-email-btn">
              {copied ? <Check size={12} /> : <Copy size={12} />}
              <span>{copied ? 'Copied email' : PROFILE.email}</span>
            </button>
          </div>
        </div>

        <aside className="stats-panel" aria-label="Contribution summary">
          <div className="stats-grid">
            <div className="stat-cell">
              <span className="stat-value stat-merged">{METRICS.mergedPrs}</span>
              <span className="stat-label">Merged PRs</span>
            </div>
            <div className="stat-cell">
              <span className="stat-value stat-open">{METRICS.issueContributions}</span>
              <span className="stat-label">Issues Authored</span>
            </div>
            <div className="stat-cell">
              <span className="stat-value">{METRICS.cncfRepos}</span>
              <span className="stat-label">Upstream Repos</span>
            </div>
            <div className="stat-cell">
              <span className="stat-value">{METRICS.totalContributions.toLocaleString()}</span>
              <span className="stat-label">2026 Contributions</span>
            </div>
          </div>

          <div className="ratio-wrap">
            <div
              className="ratio-bar"
              role="img"
              aria-label={`${METRICS.mergedPrs} merged, ${METRICS.openPrs} open, ${METRICS.closedPrs} closed`}
            >
              <div className="ratio-seg merged" style={{ width: `${mergedPct}%` }} />
              <div className="ratio-seg open" style={{ width: `${openPct}%` }} />
              <div className="ratio-seg closed" style={{ width: `${closedPct}%` }} />
            </div>
            <div className="ratio-legend">
              <span><i className="dot merged" /> {METRICS.mergedPrs} merged</span>
              <span><i className="dot open" /> {METRICS.openPrs} open</span>
              <span><i className="dot closed" /> {METRICS.closedPrs} closed</span>
              <span className="ratio-total">{METRICS.totalPrs} PRs</span>
            </div>
          </div>
        </aside>
      </div>

      <div className="heatmap-card" aria-label="2026 GitHub contribution calendar">
        <div className="heatmap-header">
          <span className="heatmap-title">
            {METRICS.totalContributions.toLocaleString()} contributions in 2026
          </span>
          <span className="heatmap-breakdown">
            {METRICS.commitContributions} commits · {METRICS.totalPrs} upstream PRs · {METRICS.issueContributions} issues · {METRICS.reviewContributions} reviews
          </span>
        </div>

        <div className="heatmap-scroll">
          <div className="heatmap-grid">
            {CONTRIBUTION_WEEKS.map((week, wIdx) => (
              <div key={wIdx} className="heatmap-week">
                {week.map(([date, count, level]) => (
                  <span
                    key={date}
                    className={`heatmap-cell lvl-${level}`}
                    title={`${count} contributions on ${date}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="heatmap-legend">
          <span>Less</span>
          <span className="heatmap-cell lvl-0" />
          <span className="heatmap-cell lvl-1" />
          <span className="heatmap-cell lvl-2" />
          <span className="heatmap-cell lvl-3" />
          <span className="heatmap-cell lvl-4" />
          <span>More</span>
        </div>

        <div className="breakdown-wrap">
          <div className="breakdown-header">
            <span className="breakdown-title">Merged PR distribution</span>
            <span className="breakdown-sub">{METRICS.mergedPrs} merged across {METRICS.cncfRepos} upstream repos</span>
          </div>
          <div className="breakdown-bar" role="img" aria-label="Merged PR distribution by repository">
            {REPO_BREAKDOWN.map(seg => (
              <div
                key={seg.label}
                className={`breakdown-seg seg-${seg.color}`}
                style={{ width: `${(seg.count / METRICS.mergedPrs) * 100}%` }}
                title={`${seg.label}: ${seg.count} merged PRs`}
              />
            ))}
          </div>
          <div className="breakdown-legend">
            {REPO_BREAKDOWN.map(seg => (
              <span key={seg.label} className="breakdown-item">
                <i className={`b-dot seg-${seg.color}`} />
                <span>{seg.label}</span>
                <span className="breakdown-pct">
                  {seg.count} ({Math.round((seg.count / METRICS.mergedPrs) * 100)}%)
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
