import { useMemo, useState } from 'react';
import type { FC } from 'react';
import {
  ArrowDown,
  BadgeCheck,
  Check,
  Copy,
  GitMerge,
  GitPullRequest,
  MapPin,
  MessageSquare,
  BookOpen
} from 'lucide-react';
import { Cluster } from './Cluster';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  CALENDAR_KEYS,
  CONTRIBUTION_CALENDARS,
  METRICS,
  MONTHLY_VELOCITY,
  ORGANIZATIONS,
  PROFILE,
  REPO_BREAKDOWN
} from '../data/portfolioData';

function formatCompact(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

function formatMergeTime(hours: number): string {
  if (!hours || hours <= 0) return '—';
  if (hours < 24) return `${Math.round(hours)}h`;
  const days = hours / 24;
  return `${days >= 10 ? Math.round(days) : days.toFixed(1)}d`;
}

function formatMonthLabel(ym: string): string {
  const [y, m] = ym.split('-');
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const idx = Number(m) - 1;
  return `${names[idx] || m}${m === '01' ? ` '${y.slice(2)}` : ''}`;
}

export const IntroSection: FC = () => {
  const [copied, setCopied] = useState(false);
  const [activeCalKey, setActiveCalKey] = useState<string>(() =>
    CONTRIBUTION_CALENDARS[String(METRICS.calendarYear)] ? String(METRICS.calendarYear) : 'rolling'
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      window.location.href = 'mailto:' + PROFILE.email;
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const activeCal = CONTRIBUTION_CALENDARS[activeCalKey] || CONTRIBUTION_CALENDARS.rolling;

  const mergedPct = (METRICS.mergedPrs / METRICS.totalPrs) * 100;
  const openPct = (METRICS.openPrs / METRICS.totalPrs) * 100;
  const closedPct = (METRICS.closedPrs / METRICS.totalPrs) * 100;

  const maxMonthly = useMemo(
    () => Math.max(1, ...MONTHLY_VELOCITY.map((m) => m.merged + m.open + m.closed)),
    []
  );

  return (
    <section id="overview" className="intro-wrapper">
      <div className="hero">
        <div className="identity">
          <p className="eyebrow">
            <span /> Open source portfolio
          </p>
          <h1>
            {PROFILE.name}
            <span>.</span>
          </h1>
          <p className="role">{PROFILE.title}</p>
          <p className="bio">
            I build Go tools for debugging Kubernetes clusters and contribute to workload scheduling in Kueue
            and LeaderWorkerSet.
          </p>
          <div className="actions">
            <a href="#prs" className="explore">
              Explore contributions <ArrowDown size={17} />
            </a>
            <a href={PROFILE.github} className="social" aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href={PROFILE.linkedin} className="social" aria-label="LinkedIn">
              <LinkedinIcon size={19} />
            </a>
            <button
              className="social"
              onClick={handleCopyEmail}
              title={PROFILE.email}
              aria-label="Copy email address"
            >
              {copied ? <Check size={18} /> : <Copy size={17} />}
            </button>
            <span role="status">{copied && 'Copied'}</span>
          </div>
          <div className="affiliations">
            <span>
              <MapPin size={14} /> {PROFILE.location}
            </span>
            {ORGANIZATIONS.map((org) => (
              <a key={org.login} href={org.url} title={org.role}>
                <BadgeCheck size={14} />
                {org.login}
              </a>
            ))}
          </div>
        </div>
        <Cluster />
      </div>

      <dl className="numbers">
        {[
          { icon: GitPullRequest, label: 'Upstream PRs', value: METRICS.totalPrs },
          { icon: GitMerge, label: 'Merged PRs', value: METRICS.mergedPrs },
          { icon: BookOpen, label: 'Repositories', value: METRICS.cncfRepos },
          {
            icon: MessageSquare,
            label: `Issues in ${METRICS.calendarYear}`,
            value: METRICS.issueContributions
          }
        ].map(({ icon: Icon, label, value }) => (
          <div key={label}>
            <dt>
              <Icon size={19} />
              {label}
            </dt>
            <dd>{value.toLocaleString()}</dd>
          </div>
        ))}
      </dl>

      <div className="heatmap-card" aria-label="GitHub contribution calendar">
        <div className="heatmap-header">
          <h2 className="section-title">Contribution activity</h2>
          <div className="cal-year-switch" role="group" aria-label="Contribution period">
            {CALENDAR_KEYS.map((key) => {
              const label = key === 'rolling' ? '12m' : key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activeCalKey === key}
                  onClick={() => setActiveCalKey(key)}
                  className={`cal-year-btn ${activeCalKey === key ? 'active' : ''}`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        <p className="heatmap-breakdown">
          <strong>
            {activeCal.total.toLocaleString()} contributions{' '}
            {activeCalKey === 'rolling' ? 'in the last 12 months' : `in ${activeCalKey}`}
          </strong>{' '}
          · {activeCal.commits} commits · {activeCal.prs} PRs · {activeCal.issues} issues ·{' '}
          {activeCal.reviews} reviews
        </p>

        <div className="heatmap-scroll">
          <div className="heatmap-grid">
            {activeCal.weeks.map((week, wIdx) => (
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

        <details className="analytics">
          <summary>Pull request breakdown</summary>
          <div className="stats-sub-row">
            <span
              title={`+${METRICS.totalAdditions.toLocaleString()} / -${METRICS.totalDeletions.toLocaleString()} lines across merged PRs`}
            >
              <strong className="diff-add">+{formatCompact(METRICS.totalAdditions)}</strong>{' '}
              <strong className="diff-del">-{formatCompact(METRICS.totalDeletions)}</strong> LOC merged
            </span>
            <span>
              Median merge: <strong>{formatMergeTime(METRICS.medianMergeHours)}</strong>
            </span>
            <span>
              Released: <strong>{METRICS.releasedPrs}</strong> PRs
            </span>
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
              <span>
                <i className="dot merged" /> {METRICS.mergedPrs} merged
              </span>
              <span>
                <i className="dot open" /> {METRICS.openPrs} open
              </span>
              <span>
                <i className="dot closed" /> {METRICS.closedPrs} closed
              </span>
              <span className="ratio-total">{METRICS.totalPrs} PRs</span>
            </div>
          </div>
          {MONTHLY_VELOCITY.length > 0 && (
            <div className="velocity-wrap" aria-label="Monthly pull request velocity">
              <div className="breakdown-header">
                <span className="breakdown-title">Monthly PR velocity</span>
                <span className="breakdown-sub">
                  Last 12 months by opened date (stacked merged / open / closed)
                </span>
              </div>
              <div className="velocity-chart">
                {MONTHLY_VELOCITY.map((pt) => {
                  const total = pt.merged + pt.open + pt.closed;
                  const heightPct = total > 0 ? Math.max(8, (total / maxMonthly) * 100) : 0;
                  const mergedH = total > 0 ? (pt.merged / total) * 100 : 0;
                  const openH = total > 0 ? (pt.open / total) * 100 : 0;
                  const closedH = total > 0 ? (pt.closed / total) * 100 : 0;
                  return (
                    <div
                      key={pt.month}
                      className="velocity-col"
                      title={`${pt.month}: ${pt.merged} merged, ${pt.open} open, ${pt.closed} closed (${total} total)`}
                    >
                      <div className="velocity-track">
                        {total > 0 && <span className="velocity-total-label">{total}</span>}
                        <div className="velocity-bar" style={{ height: `${heightPct}%` }}>
                          {pt.closed > 0 && (
                            <span className="v-seg closed" style={{ height: `${closedH}%` }} />
                          )}
                          {pt.open > 0 && <span className="v-seg open" style={{ height: `${openH}%` }} />}
                          {pt.merged > 0 && (
                            <span className="v-seg merged" style={{ height: `${mergedH}%` }} />
                          )}
                        </div>
                      </div>
                      <span className="velocity-month">{formatMonthLabel(pt.month)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="breakdown-wrap">
            <div className="breakdown-header">
              <span className="breakdown-title">Merged PR distribution</span>
              <span className="breakdown-sub">
                {METRICS.mergedPrs} merged across {METRICS.cncfRepos} upstream repos
              </span>
            </div>
            <div className="breakdown-bar" role="img" aria-label="Merged PR distribution by repository">
              {REPO_BREAKDOWN.map((seg) => (
                <div
                  key={seg.label}
                  className={`breakdown-seg seg-${seg.color}`}
                  style={{ width: `${(seg.count / METRICS.mergedPrs) * 100}%` }}
                  title={`${seg.label}: ${seg.count} merged PRs`}
                />
              ))}
            </div>
            <div className="breakdown-legend">
              {REPO_BREAKDOWN.map((seg) => (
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
        </details>
      </div>
    </section>
  );
};
