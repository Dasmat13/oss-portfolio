import type { FC } from 'react';
import { Terminal, ExternalLink, GitPullRequest, Shield } from 'lucide-react';
import { KREW_PLUGINS } from '../../data/portfolioData';

export const BentoPlugins: FC = () => {
  return (
    <div id="krew" className="bento-card bento-plugins">
      <div className="bento-card-header">
        <span className="card-pill">
          <Terminal size={12} />
          <span>Krew Plugins</span>
        </span>
        <span className="card-badge-muted">Official Index</span>
      </div>

      <div className="plugins-grid-inner">
        {KREW_PLUGINS.map(plugin => (
          <div key={plugin.name} className="plugin-spotlight-tile">
            <div className="spotlight-header">
              <span className="spotlight-title">{plugin.name}</span>
              <span className="krew-status-pill">
                <Shield size={11} />
                <span>krew.sigs.k8s.io</span>
              </span>
            </div>

            <p className="spotlight-desc">{plugin.description}</p>

            <div className="spotlight-features">
              {plugin.features.slice(0, 2).map((feat, idx) => (
                <div key={idx} className="spotlight-feat-item">
                  <span className="feat-bullet">›</span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="spotlight-actions">
              <a
                href={plugin.url}
                target="_blank"
                rel="noreferrer"
                className="spotlight-btn primary"
              >
                <span>Repo</span>
                <ExternalLink size={12} />
              </a>
              <a
                href={plugin.krewPr}
                target="_blank"
                rel="noreferrer"
                className="spotlight-btn secondary"
              >
                <span>Krew PR</span>
                <GitPullRequest size={12} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
