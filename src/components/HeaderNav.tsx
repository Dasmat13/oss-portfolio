import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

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
  const [expanded, setExpanded] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = document.documentElement.dataset.theme;
    return saved === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('oss-portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#ffffff' : '#090f12');
    }
  }, [theme]);

  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && expanded) {
          e.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
          setExpanded(false);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setExpanded(false);
      }}
    >
      <div className="header-inner">
        <a
          href="#overview"
          className="brand-link"
          aria-label={PROFILE.name}
          onClick={() => setExpanded(false)}
        >
          <span className="monogram">DH</span>
          <span className="brand-handle">/{PROFILE.handle}</span>
        </a>

        <button
          className="icon-link menu-toggle"
          aria-controls="navigation"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav id="navigation" className={expanded ? 'nav-links expanded' : 'nav-links'} aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              onClick={() => setExpanded(false)}
              aria-current={activeSection === item.id ? 'location' : undefined}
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
            onClick={() => {
              setExpanded(false);
              onOpenPalette();
            }}
            className="search-trigger"
            aria-label="Search contributions and tools"
            title="Search PRs, issues, and tools (Ctrl+K or Cmd+K)"
          >
            <Search size={16} />

            <kbd className="kbd-hint">⌘K</kbd>
          </button>

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
            className="icon-link"
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="resume-nav-btn"
            title="View Resume (PDF)"
          >
            Resume <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </header>
  );
};
