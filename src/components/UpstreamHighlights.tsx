import type { FC } from 'react';
import { ExternalLink } from 'lucide-react';
import { ALL_PULL_REQUESTS, UPSTREAM_HIGHLIGHTS, type PullRequest } from '../data/portfolioData';

export const UpstreamHighlights: FC<{ open: (pr: PullRequest) => void }> = ({ open }) => {
  return (
    <section id="highlights" className="page-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Key Upstream Work</h2>
          <p className="section-subtitle">
            Merged engineering work across Kubernetes SIGs, CNCF projects, and OpenSSF tooling.
          </p>
        </div>
      </div>

      <div className="highlights-list">
        {UPSTREAM_HIGHLIGHTS.map((item) => (
          <div key={item.repo} className="highlight-row">
            <div className="highlight-top">
              <div className="highlight-title-group">
                <span className="highlight-repo">{item.repo}</span>
                <span className="highlight-role">{item.role}</span>
              </div>
              <span className="highlight-stats">{item.stats}</span>
            </div>

            <p className="highlight-summary">{item.summary}</p>

            <div className="highlight-prs">
              {item.prs.map((link) => {
                const pr = ALL_PULL_REQUESTS.find((p) => p.url === link.url);
                return pr ? (
                  <button key={link.url} className="highlight-pr-link" onClick={() => open(pr)}>
                    {link.label}
                  </button>
                ) : (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="highlight-pr-link"
                  >
                    {link.label}
                    <ExternalLink size={10} />
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
