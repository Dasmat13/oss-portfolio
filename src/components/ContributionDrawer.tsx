import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Check, Copy, ExternalLink, GitMerge, GitPullRequest, X } from 'lucide-react';
import type { PullRequest } from '../data/portfolioData';

interface ContributionDrawerProps {
  pr: PullRequest | null;
  onClose: () => void;
}

export const ContributionDrawer: FC<ContributionDrawerProps> = ({ pr, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!pr) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(pr.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={e => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-header-meta">
            <span className={`pr-state state-${pr.state}`}>
              {pr.state === 'merged' ? <GitMerge size={12} /> : <GitPullRequest size={12} />}
              <span>{pr.state}</span>
            </span>
            <span className="drawer-repo">{pr.repo}</span>
            <span className="drawer-num">#{pr.number}</span>
          </div>
          <button type="button" onClick={onClose} className="drawer-close" title="Close (Esc)" aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          <h2 className="drawer-title">{pr.title}</h2>

          <dl className="drawer-meta-list">
            <div className="drawer-meta-row">
              <dt>Area</dt>
              <dd>{pr.sig}</dd>
            </div>
            <div className="drawer-meta-row">
              <dt>Stack</dt>
              <dd>{pr.tech}</dd>
            </div>
            <div className="drawer-meta-row">
              <dt>Created</dt>
              <dd>{pr.created_at}</dd>
            </div>
            <div className="drawer-meta-row">
              <dt>Updated</dt>
              <dd>{pr.updated_at}</dd>
            </div>
          </dl>

          {pr.impact && (
            <div className="drawer-block">
              <h3 className="drawer-block-title">Summary</h3>
              <p className="drawer-summary">{pr.impact}</p>
            </div>
          )}

          {pr.labels && pr.labels.length > 0 && (
            <div className="drawer-block">
              <h3 className="drawer-block-title">Labels</h3>
              <div className="drawer-labels">
                {pr.labels.map(label => (
                  <span key={label} className="gh-label">{label}</span>
                ))}
              </div>
            </div>
          )}

          <div className="drawer-block">
            <h3 className="drawer-block-title">Repository</h3>
            <a
              href={`https://github.com/${pr.repo}`}
              target="_blank"
              rel="noreferrer"
              className="drawer-repo-link"
            >
              <span>github.com/{pr.repo}</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>

        <div className="drawer-footer">
          <button type="button" onClick={handleCopyLink} className="drawer-btn secondary">
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? 'Copied' : 'Copy PR URL'}</span>
          </button>
          <a href={pr.url} target="_blank" rel="noreferrer" className="drawer-btn primary">
            <span>View on GitHub</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    </div>
  );
};
