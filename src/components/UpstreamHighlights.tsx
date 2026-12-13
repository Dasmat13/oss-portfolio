import type { FC } from 'react';
import { ExternalLink } from 'lucide-react';
import { UPSTREAM_HIGHLIGHTS } from '../data/portfolioData';

export const UpstreamHighlights: FC = () => {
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
        {UPSTREAM_HIGHLIGHTS.map(item => (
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
              {item.prs.map(pr => (
                <a
                  key={pr.url}
                  href={pr.url}
                  target="_blank"
                  rel="noreferrer"
                  className="highlight-pr-link"
                >
                  <span>{pr.label}</span>
                  <ExternalLink size={10} />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
