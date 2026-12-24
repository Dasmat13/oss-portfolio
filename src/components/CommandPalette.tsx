import { useEffect, useMemo, useRef, useState } from 'react';
import type { FC, ReactNode } from 'react';
import { CircleDot, ExternalLink, GitPullRequest, MessageSquare, Search, Terminal, X } from 'lucide-react';
import {
  ALL_ISSUES,
  ALL_PULL_REQUESTS,
  ALL_REVIEWS,
  FEATURED_PROJECTS,
  KREW_PLUGINS,
  PROFILE,
  type PullRequest
} from '../data/portfolioData';
import { ALL_ACCOUNT_PRS } from '../data/allAccountPrs';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPr: (pr: PullRequest) => void;
}

interface PaletteItem {
  id: string;
  category: 'PR' | 'Account' | 'Issue' | 'Review' | 'Tool' | 'Project' | 'Link';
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
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const allItems: PaletteItem[] = useMemo(() => {
    const list: PaletteItem[] = [];

    KREW_PLUGINS.forEach(tool => {
      list.push({
        id: `tool-${tool.name}`,
        category: 'Tool',
        title: tool.name,
        subtitle: tool.installCmd,
        icon: <Terminal size={14} />,
        action: () => {
          window.location.hash = '#tools';
          onClose();
        }
      });
    });

    FEATURED_PROJECTS.forEach(proj => {
      list.push({
        id: `project-${proj.title}`,
        category: 'Project',
        title: proj.title,
        subtitle: proj.note,
        icon: <Terminal size={14} />,
        action: () => {
          window.location.hash = '#projects';
          onClose();
        }
      });
    });

    list.push({
      id: 'link-all-prs',
      category: 'Link',
      title: `All Account PRs (${ALL_ACCOUNT_PRS.length})`,
      subtitle: 'Browse and export every pull request authored by @Dasmat13',
      icon: <GitPullRequest size={14} />,
      action: () => {
        window.location.hash = '#all-prs';
        onClose();
      }
    });

    list.push({
      id: 'link-resume',
      category: 'Link',
      title: 'Open Resume (PDF)',
      subtitle: 'Dasmat Hansda — Resume',
      icon: <ExternalLink size={14} />,
      action: () => {
        window.open(PROFILE.resumeUrl, '_blank');
        onClose();
      }
    });

    list.push({
      id: 'link-github',
      category: 'Link',
      title: 'GitHub Profile',
      subtitle: PROFILE.github,
      icon: <ExternalLink size={14} />,
      action: () => {
        window.open(PROFILE.github, '_blank');
        onClose();
      }
    });

    list.push({
      id: 'link-devstats',
      category: 'Link',
      title: 'CNCF DevStats',
      subtitle: PROFILE.devstats,
      icon: <ExternalLink size={14} />,
      action: () => {
        window.open(PROFILE.devstats, '_blank');
        onClose();
      }
    });

    const upstreamKeys = new Set<string>();
    ALL_PULL_REQUESTS.forEach(pr => {
      upstreamKeys.add(`${pr.repo}#${pr.number}`);
      list.push({
        id: `pr-${pr.repo}-${pr.number}`,
        category: 'PR',
        title: `#${pr.number} ${pr.title}`,
        subtitle: `${pr.repo} · ${pr.state}${pr.release ? ` · ${pr.release}` : ''} · ${pr.sig}`,
        icon: <GitPullRequest size={14} />,
        action: () => {
          onSelectPr(pr);
          onClose();
        }
      });
    });

    ALL_ACCOUNT_PRS.forEach(pr => {
      if (upstreamKeys.has(`${pr.repo}#${pr.number}`)) return;
      list.push({
        id: `acct-${pr.repo}-${pr.number}`,
        category: 'Account',
        title: `#${pr.number} ${pr.title}`,
        subtitle: `${pr.repo} · ${pr.state} · ${pr.created_at}`,
        icon: <GitPullRequest size={14} />,
        action: () => {
          onSelectPr({
            number: pr.number,
            repo: pr.repo,
            title: pr.title,
            url: pr.url,
            state: pr.state,
            draft: pr.draft,
            created_at: pr.created_at,
            updated_at: pr.closed_at || pr.created_at,
            sig: pr.repo.startsWith('Dasmat13/') ? 'Personal Repo' : 'GitHub',
            tech: 'GitHub',
            labels: pr.labels
          });
          onClose();
        }
      });
    });

    ALL_ISSUES.forEach(issue => {
      list.push({
        id: `issue-${issue.repo}-${issue.number}`,
        category: 'Issue',
        title: `#${issue.number} ${issue.title}`,
        subtitle: `${issue.repo} · ${issue.state} · ${issue.sig}`,
        icon: <CircleDot size={14} />,
        action: () => {
          window.open(issue.url, '_blank');
          onClose();
        }
      });
    });

    ALL_REVIEWS.forEach(rev => {
      list.push({
        id: `rev-${rev.repo}-${rev.number}`,
        category: 'Review',
        title: `#${rev.number} ${rev.title}`,
        subtitle: `${rev.repo} · ${rev.reviewState.toLowerCase()} · ${rev.reviewed_at}`,
        icon: <MessageSquare size={14} />,
        action: () => {
          window.open(rev.url, '_blank');
          onClose();
        }
      });
    });

    return list;
  }, [onClose, onSelectPr]);

  const filteredItems = useMemo(() => {
    if (!query.trim()) return allItems.slice(0, 14);
    const q = query.toLowerCase();
    return allItems
      .filter(
        item =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 16);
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
        <div className="palette-input-row">
          <Search size={15} className="palette-search-icon" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search all PRs, issues, reviews, repos, or tools..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="palette-input"
          />
          <button type="button" onClick={onClose} className="palette-close" aria-label="Close">
            <X size={15} />
          </button>
        </div>

        <div className="palette-list">
          {filteredItems.length === 0 ? (
            <div className="palette-empty">No matches for &ldquo;{query}&rdquo;.</div>
          ) : (
            filteredItems.map((item, idx) => (
              <div
                key={item.id}
                onClick={item.action}
                onMouseEnter={() => setSelectedIndex(idx)}
                className={`palette-item ${selectedIndex === idx ? 'selected' : ''}`}
              >
                <span className="palette-item-icon">{item.icon}</span>
                <div className="palette-item-body">
                  <span className="palette-item-title">{item.title}</span>
                  <span className="palette-item-sub">{item.subtitle}</span>
                </div>
                <span className="palette-item-cat">{item.category}</span>
              </div>
            ))
          )}
        </div>

        <div className="palette-footer">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
};
