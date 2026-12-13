import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { X, GitPullRequest, GitMerge, ExternalLink, Copy, Check, Calendar, Tag, Code2 } from 'lucide-react';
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
    setTimeout(() => setCopied(false), 2000);
  };

  const getStateColor = (state: string) => {
    switch (state) {
      case 'merged': return 'state-merged';
      case 'open': return 'state-open';
      default: return 'state-closed';
    }
  };

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <div className="drawer-panel" onClick={e => e.stopPropagation()}>
        {/* Drawer Header */}
        <div className="drawer-header">
          <div className="drawer-header-left">
            <span className={`drawer-state-badge ${getStateColor(pr.state)}`}>
              {pr.state === 'merged' ? <GitMerge size={14} /> : <GitPullRequest size={14} />}
              <span>{pr.state.toUpperCase()}</span>
            </span>
            <span className="drawer-repo-tag">{pr.repo}</span>
            <span className="drawer-pr-num">#{pr.number}</span>
          </div>
          <button onClick={onClose} className="drawer-close-btn" title="Close drawer (Esc)">
            <X size={18} />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="drawer-content">
          <h2 className="drawer-title">{pr.title}</h2>

          <div className="drawer-meta-grid">
            <div className="meta-item">
              <span className="meta-label">
                <Tag size={13} />
                <span>SIG / Subsystem</span>
              </span>
              <span className="meta-value sig-value">{pr.sig}</span>
            </div>

            <div className="meta-item">
              <span className="meta-label">
                <Code2 size={13} />
                <span>Tech Stack</span>
              </span>
              <span className="meta-value tech-value">{pr.tech}</span>
            </div>

            <div className="meta-item">
              <span className="meta-label">
                <Calendar size={13} />
                <span>Created Date</span>
              </span>
              <span className="meta-value">{pr.created_at}</span>
            </div>

            <div className="meta-item">
              <span className="meta-label">
                <Calendar size={13} />
                <span>Last Updated</span>
              </span>
              <span className="meta-value">{pr.updated_at}</span>
            </div>
          </div>

          {/* Problem Statement & Impact */}
          <div className="drawer-section">
            <h3 className="section-title">Technical Problem & Patch Impact</h3>
            <div className="drawer-impact-box">
              <p>
                {pr.impact ||
                  'Upstream patch addressing controller reliability, webhook safety checks, API stability, or test deterministic execution in Kubernetes ecosystem components.'}
              </p>
            </div>
          </div>

          {/* Labels if available */}
          {pr.labels && pr.labels.length > 0 && (
            <div className="drawer-section">
              <h3 className="section-title">GitHub Labels</h3>
              <div className="drawer-labels-row">
                {pr.labels.map(label => (
                  <span key={label} className="gh-label-pill">
                    {label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Upstream Repository Details */}
          <div className="drawer-section">
            <h3 className="section-title">Upstream Repository</h3>
            <div className="repo-info-box">
              <div className="repo-info-row">
                <span className="repo-name">{pr.repo}</span>
                <a
                  href={`https://github.com/${pr.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-link"
                >
                  View Repo <ExternalLink size={12} />
                </a>
              </div>
              <p className="repo-note">
                {pr.repo.startsWith('kubernetes') || pr.repo.startsWith('cilium') || pr.repo.startsWith('backstage') || pr.repo.startsWith('argoproj') || pr.repo.startsWith('helm') || pr.repo.startsWith('meshery') || pr.repo.startsWith('prometheus-operator')
                  ? 'Upstream Kubernetes subproject or CNCF project.'
                  : pr.repo.startsWith('mindersec')
                    ? 'OpenSSF security tooling project.'
                    : 'Open-source upstream repository.'}
              </p>
            </div>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="drawer-footer">
          <button
            onClick={handleCopyLink}
            className={`drawer-action-btn secondary ${copied ? 'copied' : ''}`}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? 'Link Copied' : 'Copy PR URL'}</span>
          </button>
          <a
            href={pr.url}
            target="_blank"
            rel="noreferrer"
            className="drawer-action-btn primary"
          >
            <span>Open on GitHub</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};
