import type { FC } from 'react';
import { Terminal, Mail, Search, Activity } from 'lucide-react';
import { PROFILE, METRICS, KREW_PLUGINS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeaderNavProps {
  onOpenPalette: () => void;
  activeSection: string;
}

export const HeaderNav: FC<HeaderNavProps> = ({ onOpenPalette, activeSection }) => {
  return (
    <header className="header-nav">
      <div className="header-container">
        <div className="header-left">
          <a href="#overview" className="header-brand">
            <div className="brand-icon">
              <Terminal size={18} />
            </div>
            <div className="brand-text">
              <span className="brand-handle">~/{PROFILE.handle.toLowerCase()}</span>
              <span className="brand-status">
                <span className="status-dot"></span>
                <span>k8s contributor</span>
              </span>
            </div>
          </a>
        </div>

        <nav className="header-links">
          <a
            href="#overview"
            className={`nav-item ${activeSection === 'overview' ? 'active' : ''}`}
          >
            Overview
          </a>
          <a
            href="#prs"
            className={`nav-item ${activeSection === 'prs' ? 'active' : ''}`}
          >
            Contributions <span className="nav-count">{METRICS.totalPrs}</span>
          </a>
          <a
            href="#krew"
            className={`nav-item ${activeSection === 'krew' ? 'active' : ''}`}
          >
            Krew Plugins <span className="nav-badge">{KREW_PLUGINS.length}</span>
          </a>
          <a
            href="#projects"
            className={`nav-item ${activeSection === 'projects' ? 'active' : ''}`}
          >
            Systems Projects
          </a>
          <a
            href="#certs"
            className={`nav-item ${activeSection === 'certs' ? 'active' : ''}`}
          >
            Certs
          </a>
        </nav>

        <div className="header-actions">
          <button
            onClick={onOpenPalette}
            className="palette-trigger"
            title="Open command palette (Ctrl+K or ⌘K)"
          >
            <Search size={14} />
            <span className="trigger-text">Search PRs & Tools...</span>
            <kbd className="trigger-kbd">⌘K</kbd>
          </button>

          <div className="social-actions">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              title="GitHub"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="social-btn"
              title="LinkedIn"
            >
              <LinkedinIcon size={16} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="social-btn"
              title="Email"
            >
              <Mail size={16} />
            </a>
            <a
              href={PROFILE.devstats}
              target="_blank"
              rel="noreferrer"
              className="hire-btn"
              title="CNCF DevStats Profile"
            >
              <Activity size={14} />
              <span>DevStats</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
