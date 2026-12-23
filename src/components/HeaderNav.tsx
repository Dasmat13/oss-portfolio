import type { FC } from 'react';
import { FileText, Search } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';

interface HeaderNavProps {
  onOpenPalette: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'highlights', label: 'Impact' },
  { id: 'tools', label: 'CLI Tools' },
  { id: 'prs', label: 'Contributions' },
  { id: 'all-prs', label: 'All PRs' },
  { id: 'projects', label: 'Projects' },
  { id: 'credentials', label: 'Credentials' }
];

export const HeaderNav: FC<HeaderNavProps> = ({ onOpenPalette, activeSection }) => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#overview" className="brand-link">
          <span className="brand-name">{PROFILE.name}</span>
          <span className="brand-handle">@{PROFILE.handle}</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_ITEMS.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-right">
          <button
            type="button"
            onClick={onOpenPalette}
            className="search-trigger"
            title="Search PRs and tools (Ctrl+K or Cmd+K)"
          >
            <Search size={13} />
            <span className="search-trigger-label">Search PRs…</span>
            <kbd className="kbd-hint">⌘K</kbd>
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="resume-nav-btn"
            title="View Resume (PDF)"
          >
            <FileText size={13} />
            <span>Resume</span>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="icon-link"
            title="GitHub"
            aria-label="GitHub"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="icon-link"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
        </div>
      </div>
    </header>
  );
};
