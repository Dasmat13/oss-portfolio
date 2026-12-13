import { useState, useEffect, useMemo, useRef } from 'react';
import type { FC, ReactNode } from 'react';
import { Search, X, GitPullRequest, Terminal, ExternalLink, CornerDownLeft } from 'lucide-react';
import { ALL_PULL_REQUESTS, KREW_PLUGINS, FEATURED_PROJECTS, PROFILE, type PullRequest } from '../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPr: (pr: PullRequest) => void;
}

interface PaletteItem {
  id: string;
  category: 'PR' | 'Plugin' | 'Project' | 'Action';
  title: string;
  subtitle: string;
  icon: ReactNode;
  action: () => void;
}

export const CommandPalette: FC<CommandPaletteProps> = ({ isOpen, onClose, onSelectPr }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const allItems: PaletteItem[] = useMemo(() => {
    const list: PaletteItem[] = [];

    // 1. Krew Plugins
    KREW_PLUGINS.forEach(plugin => {
      list.push({
        id: `plugin-${plugin.name}`,
        category: 'Plugin',
        title: plugin.name,
        subtitle: `Krew Plugin: ${plugin.installCmd}`,
        icon: <Terminal size={14} className="palette-icon-purple" />,
        action: () => {
          window.location.hash = '#krew';
          onClose();
        }
      });
    });

    // 2. Projects
    FEATURED_PROJECTS.forEach(proj => {
      list.push({
        id: `project-${proj.title}`,
        category: 'Project',
        title: proj.title,
        subtitle: proj.tagline,
        icon: <Terminal size={14} className="palette-icon-cyan" />,
        action: () => {
          window.location.hash = '#projects';
          onClose();
        }
      });
    });

    // 3. Quick Actions
    list.push({
      id: 'action-github',
      category: 'Action',
      title: 'Open GitHub Profile',
      subtitle: PROFILE.github,
      icon: <ExternalLink size={14} className="palette-icon-green" />,
      action: () => {
        window.open(PROFILE.github, '_blank');
        onClose();
      }
    });

    list.push({
      id: 'action-linkedin',
      category: 'Action',
      title: 'Open LinkedIn Profile',
      subtitle: PROFILE.linkedin,
      icon: <ExternalLink size={14} className="palette-icon-cyan" />,
      action: () => {
        window.open(PROFILE.linkedin, '_blank');
        onClose();
      }
    });

    // 4. Pull Requests
    ALL_PULL_REQUESTS.forEach(pr => {
      list.push({
        id: `pr-${pr.repo}-${pr.number}`,
        category: 'PR',
        title: `#${pr.number} ${pr.title}`,
        subtitle: `${pr.repo} • [${pr.state.toUpperCase()}] • ${pr.sig}`,
        icon: <GitPullRequest size={14} className="palette-icon-amber" />,
        action: () => {
          onSelectPr(pr);
          onClose();
        }
      });
    });

    return list;
  }, [onClose, onSelectPr]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return allItems.slice(0, 15);
    const q = query.toLowerCase();
    return allItems.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.subtitle.toLowerCase().includes(q)
    ).slice(0, 15);
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredItems]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (filteredItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div className="palette-backdrop" onClick={onClose}>
      <div className="palette-modal" onClick={e => e.stopPropagation()}>
        <div className="palette-search-box">
          <Search size={18} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a PR number, project name, or keyword..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="palette-input"
          />
          <button onClick={onClose} className="palette-close-btn">
            <X size={16} />
          </button>
        </div>

        <div className="palette-results-list">
          {filteredItems.length === 0 ? (
            <div className="palette-empty">
              No matching PRs or commands found for "{query}".
            </div>
          ) : (
            filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={item.action}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`palette-item ${selectedIndex === idx ? 'selected' : ''}`}
              >
                <div className="palette-item-icon">
                  {item.icon}
                </div>
                <div className="palette-item-text">
                  <span className="palette-item-title">{item.title}</span>
                  <span className="palette-item-subtitle">{item.subtitle}</span>
                </div>
                <div className="palette-item-end">
                  <span className="palette-category-badge">{item.category}</span>
                  {selectedIndex === idx && (
                    <CornerDownLeft size={13} className="palette-enter-icon" />
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="palette-footer">
          <div className="palette-keys-hint">
            <span><kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
            <span><kbd>↵</kbd> to select</span>
            <span><kbd>esc</kbd> to dismiss</span>
          </div>
        </div>
      </div>
    </div>
  );
};
