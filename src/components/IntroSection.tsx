import { useState } from 'react';
import type { FC } from 'react';
import { Check, Copy, ExternalLink, MapPin } from 'lucide-react';
import { METRICS, PROFILE } from '../data/portfolioData';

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
    <section id="overview" className="intro-section">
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

        <div className="intro-links">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="text-link">
            github.com/{PROFILE.handle} <ExternalLink size={12} />
          </a>
          <a href={PROFILE.devstats} target="_blank" rel="noreferrer" className="text-link">
            CNCF DevStats <ExternalLink size={12} />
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
            <span className="stat-value stat-open">{METRICS.openPrs}</span>
            <span className="stat-label">Open PRs</span>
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
          <div className="ratio-bar" role="img" aria-label={`${METRICS.mergedPrs} merged, ${METRICS.openPrs} open, ${METRICS.closedPrs} closed`}>
            <div className="ratio-seg merged" style={{ width: `${mergedPct}%` }} />
            <div className="ratio-seg open" style={{ width: `${openPct}%` }} />
            <div className="ratio-seg closed" style={{ width: `${closedPct}%` }} />
          </div>
          <div className="ratio-legend">
            <span><i className="dot merged" /> {METRICS.mergedPrs} merged</span>
            <span><i className="dot open" /> {METRICS.openPrs} open</span>
            <span><i className="dot closed" /> {METRICS.closedPrs} closed</span>
            <span className="ratio-total">{METRICS.totalPrs} total</span>
          </div>
        </div>
      </aside>
    </section>
  );
};
