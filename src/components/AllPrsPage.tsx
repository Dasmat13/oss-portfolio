import { useMemo, useState } from 'react';
import type { FC } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  ExternalLink,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
  GitPullRequestDraft,
  Layers,
  List,
  Search,
  X
} from 'lucide-react';
import {
  ALL_ACCOUNT_PRS,
  ALL_ACCOUNT_PRS_SYNCED_AT,
  type AccountPullRequest
} from '../data/allAccountPrs';
import { ALL_PULL_REQUESTS, PROFILE, type PullRequest } from '../data/portfolioData';

interface AllPrsPageProps {
  onBack: () => void;
  onSelectPr: (pr: PullRequest) => void;
}

type StatusFilter = 'all' | 'merged' | 'open' | 'draft' | 'closed';
type GroupMode = 'repo' | 'flat';
type SortOrder = 'newest' | 'oldest';

function getDisplayStatus(pr: AccountPullRequest): Exclude<StatusFilter, 'all'> {
  if (pr.state === 'merged') return 'merged';
  if (pr.state === 'open') return pr.draft ? 'draft' : 'open';
  return 'closed';
}

function toPortfolioPr(pr: AccountPullRequest): PullRequest {
  const existing = ALL_PULL_REQUESTS.find(
    item => item.repo === pr.repo && item.number === pr.number
  );
  if (existing) return existing;
  return {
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
  };
}

function renderStatusIcon(status: Exclude<StatusFilter, 'all'>) {
  switch (status) {
    case 'merged':
      return <GitMerge size={12} />;
    case 'open':
      return <GitPullRequest size={12} />;
    case 'draft':
      return <GitPullRequestDraft size={12} />;
    case 'closed':
      return <GitPullRequestClosed size={12} />;
  }
}

function escapeCsvCell(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const AllPrsPage: FC<AllPrsPageProps> = ({ onBack, onSelectPr }) => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [selectedRepo, setSelectedRepo] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');
  const [groupMode, setGroupMode] = useState<GroupMode>('repo');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [copiedMd, setCopiedMd] = useState(false);

  const stats = useMemo(() => {
    let merged = 0;
    let open = 0;
    let draft = 0;
    let closed = 0;
    const repoSet = new Set<string>();
    let minDate = ALL_ACCOUNT_PRS[0]?.created_at || '';
    let maxDate = ALL_ACCOUNT_PRS[0]?.created_at || '';

    for (const pr of ALL_ACCOUNT_PRS) {
      repoSet.add(pr.repo);
      const st = getDisplayStatus(pr);
      if (st === 'merged') merged += 1;
      else if (st === 'open') open += 1;
      else if (st === 'draft') draft += 1;
      else closed += 1;

      if (pr.created_at < minDate) minDate = pr.created_at;
      if (pr.created_at > maxDate) maxDate = pr.created_at;
    }

    return {
      total: ALL_ACCOUNT_PRS.length,
      merged,
      open,
      draft,
      closed,
      repoCount: repoSet.size,
      minDate,
      maxDate
    };
  }, []);

  const repoList = useMemo(() => {
    const counts = new Map<string, { total: number; merged: number }>();
    for (const pr of ALL_ACCOUNT_PRS) {
      const entry = counts.get(pr.repo) || { total: 0, merged: 0 };
      entry.total += 1;
      if (pr.state === 'merged') entry.merged += 1;
      counts.set(pr.repo, entry);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1].total - a[1].total || a[0].toLowerCase().localeCompare(b[0].toLowerCase()))
      .map(([repo, meta]) => ({
        repo,
        short: repo.split('/')[1] || repo,
        total: meta.total,
        merged: meta.merged
      }));
  }, []);

  const filteredPrs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ALL_ACCOUNT_PRS.filter(pr => {
      if (statusFilter !== 'all' && getDisplayStatus(pr) !== statusFilter) return false;
      if (selectedRepo && pr.repo !== selectedRepo) return false;
      if (!q) return true;

      return (
        pr.title.toLowerCase().includes(q) ||
        pr.repo.toLowerCase().includes(q) ||
        pr.number.toString().includes(q) ||
        getDisplayStatus(pr).includes(q) ||
        pr.labels.some(l => l.toLowerCase().includes(q))
      );
    });

    if (sortOrder === 'oldest') {
      return [...list].sort(
        (a, b) =>
          a.created_at.localeCompare(b.created_at) ||
          a.repo.localeCompare(b.repo) ||
          a.number - b.number
      );
    }
    return list;
  }, [statusFilter, selectedRepo, searchQuery, sortOrder]);

  const groupedByRepo = useMemo(() => {
    const map = new Map<string, AccountPullRequest[]>();
    for (const pr of filteredPrs) {
      const bucket = map.get(pr.repo) || [];
      bucket.push(pr);
      map.set(pr.repo, bucket);
    }
    return [...map.entries()]
      .sort((a, b) => b[1].length - a[1].length || a[0].toLowerCase().localeCompare(b[0].toLowerCase()))
      .map(([repo, items]) => ({
        repo,
        items,
        merged: items.filter(i => i.state === 'merged').length
      }));
  }, [filteredPrs]);

  const hasActiveFilters = statusFilter !== 'all' || selectedRepo !== '' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setStatusFilter('all');
    setSelectedRepo('');
    setSearchQuery('');
  };

  const handleCopyMarkdown = () => {
    const lines = filteredPrs.map(
      pr => `- [${pr.repo}#${pr.number}](${pr.url}) (${getDisplayStatus(pr)}, ${pr.created_at}) — ${pr.title}`
    );
    navigator.clipboard.writeText(lines.join('\n'));
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 1800);
  };

  const handleExportCsv = () => {
    const header = ['repo', 'number', 'status', 'title', 'created_at', 'closed_at', 'url', 'labels'];
    const rows = filteredPrs.map(pr => [
      pr.repo,
      String(pr.number),
      getDisplayStatus(pr),
      pr.title,
      pr.created_at,
      pr.closed_at || '',
      pr.url,
      pr.labels.join('; ')
    ]);
    const csv = [header, ...rows].map(r => r.map(escapeCsvCell).join(',')).join('\n');
    triggerDownload(`dasmat13-prs-${ALL_ACCOUNT_PRS_SYNCED_AT}.csv`, csv, 'text/csv;charset=utf-8');
  };

  const handleExportJson = () => {
    triggerDownload(
      `dasmat13-prs-${ALL_ACCOUNT_PRS_SYNCED_AT}.json`,
      JSON.stringify(filteredPrs, null, 2),
      'application/json;charset=utf-8'
    );
  };

  const renderPrRow = (pr: AccountPullRequest, showRepo: boolean) => {
    const displayStatus = getDisplayStatus(pr);
    return (
      <div
        key={`${pr.repo}#${pr.number}`}
        onClick={() => onSelectPr(toPortfolioPr(pr))}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectPr(toPortfolioPr(pr));
          }
        }}
        role="button"
        tabIndex={0}
        className="pr-row"
      >
        <div className="pr-row-main">
          <div className="pr-row-meta">
            <span className={`pr-state state-${displayStatus}`}>
              {renderStatusIcon(displayStatus)}
              <span>{displayStatus}</span>
            </span>
            {showRepo && <span className="pr-repo">{pr.repo}</span>}
            <span className="pr-num">#{pr.number}</span>
            {pr.closed_at && (
              <span className="pr-sig">
                {displayStatus === 'merged' ? 'Merged' : 'Closed'} {pr.closed_at}
              </span>
            )}
          </div>
          <div className="pr-title">{pr.title}</div>
        </div>

        <div className="pr-row-right">
          <span className="pr-date" title={`Opened ${pr.created_at}`}>
            {pr.created_at}
          </span>
          <a
            href={pr.url}
            target="_blank"
            rel="noreferrer"
            onClick={e => e.stopPropagation()}
            className="pr-ext"
            title="Open on GitHub"
            aria-label={`Open ${pr.repo} #${pr.number} on GitHub`}
          >
            <ExternalLink size={13} />
          </a>
        </div>
      </div>
    );
  };

  return (
    <section className="all-prs-page" aria-label="All Pull Requests">
      <div className="all-prs-topbar">
        <button type="button" onClick={onBack} className="all-prs-back-btn">
          <ArrowLeft size={14} />
          <span>Back to portfolio</span>
        </button>

        <div className="all-prs-sync-meta">
          <span className="all-prs-stamp">Synced {ALL_ACCOUNT_PRS_SYNCED_AT}</span>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            @{PROFILE.handle} <ExternalLink size={11} />
          </a>
        </div>
      </div>

      <div className="all-prs-header">
        <div>
          <h1 className="all-prs-title">All Pull Requests</h1>
          <p className="all-prs-subtitle">
            Every PR authored by @{PROFILE.handle} ({stats.minDate} to {stats.maxDate}) —{' '}
            {stats.total} total across {stats.repoCount} repos, including personal and
            learning repos. Click any row for diff stats, or export the filtered view.
          </p>
        </div>
      </div>

      <div className="all-prs-stats" role="group" aria-label="PR status counts">
        <button
          type="button"
          onClick={() => setStatusFilter('all')}
          className={`all-prs-stat-card ${statusFilter === 'all' ? 'active' : ''}`}
        >
          <span className="all-prs-stat-val">{stats.total}</span>
          <span className="all-prs-stat-lbl">Total PRs</span>
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter(prev => (prev === 'merged' ? 'all' : 'merged'))}
          className={`all-prs-stat-card ${statusFilter === 'merged' ? 'active' : ''}`}
        >
          <span className="all-prs-stat-val tone-merged">{stats.merged}</span>
          <span className="all-prs-stat-lbl">Merged</span>
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter(prev => (prev === 'open' ? 'all' : 'open'))}
          className={`all-prs-stat-card ${statusFilter === 'open' ? 'active' : ''}`}
        >
          <span className="all-prs-stat-val tone-open">{stats.open}</span>
          <span className="all-prs-stat-lbl">Open</span>
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter(prev => (prev === 'draft' ? 'all' : 'draft'))}
          className={`all-prs-stat-card ${statusFilter === 'draft' ? 'active' : ''}`}
        >
          <span className="all-prs-stat-val tone-closed">{stats.draft}</span>
          <span className="all-prs-stat-lbl">Draft</span>
        </button>
        <button
          type="button"
          onClick={() => setStatusFilter(prev => (prev === 'closed' ? 'all' : 'closed'))}
          className={`all-prs-stat-card ${statusFilter === 'closed' ? 'active' : ''}`}
        >
          <span className="all-prs-stat-val tone-closed">{stats.closed}</span>
          <span className="all-prs-stat-lbl">Closed</span>
        </button>
        <div className="all-prs-stat-card static">
          <span className="all-prs-stat-val">{stats.repoCount}</span>
          <span className="all-prs-stat-lbl">Repos</span>
        </div>
      </div>

      <div className="all-prs-toolbar">
        <div className="filter-tabs" role="tablist" aria-label="Filter by status">
          {(
            [
              ['all', 'All', stats.total],
              ['merged', 'Merged', stats.merged],
              ['open', 'Open', stats.open],
              ['draft', 'Draft', stats.draft],
              ['closed', 'Closed', stats.closed]
            ] as [StatusFilter, string, number][]
          ).map(([id, label, count]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={statusFilter === id}
              onClick={() => setStatusFilter(id)}
              className={`filter-tab ${statusFilter === id ? 'active' : ''}`}
            >
              <span>{label}</span>
              <span className="tab-count">{count}</span>
            </button>
          ))}
        </div>

        <div className="pr-controls">
          <div className="sort-toggle" role="group" aria-label="Group pull requests">
            <button
              type="button"
              onClick={() => setGroupMode('repo')}
              className={`sort-btn ${groupMode === 'repo' ? 'active' : ''}`}
            >
              <Layers size={12} className="inline-icon" /> By repo
            </button>
            <button
              type="button"
              onClick={() => setGroupMode('flat')}
              className={`sort-btn ${groupMode === 'flat' ? 'active' : ''}`}
            >
              <List size={12} className="inline-icon" /> Flat list
            </button>
          </div>

          <div className="sort-toggle" role="group" aria-label="Sort pull requests">
            <button
              type="button"
              onClick={() => setSortOrder('newest')}
              className={`sort-btn ${sortOrder === 'newest' ? 'active' : ''}`}
            >
              Newest
            </button>
            <button
              type="button"
              onClick={() => setSortOrder('oldest')}
              className={`sort-btn ${sortOrder === 'oldest' ? 'active' : ''}`}
            >
              Oldest
            </button>
          </div>

          <select
            value={selectedRepo}
            onChange={e => setSelectedRepo(e.target.value)}
            className="all-prs-repo-select"
            aria-label="Filter by repository"
          >
            <option value="">All repos ({stats.repoCount})</option>
            {repoList.map(r => (
              <option key={r.repo} value={r.repo}>
                {r.repo} ({r.total})
              </option>
            ))}
          </select>

          <div className="pr-search-box">
            <Search size={14} className="pr-search-icon" />
            <input
              type="text"
              placeholder="Filter title, repo, #number…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pr-search-input"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="pr-search-clear"
                aria-label="Clear search"
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="repo-strip">
        <span className="repo-strip-label">Top repos:</span>
        {repoList.slice(0, 10).map(item => (
          <button
            key={item.repo}
            type="button"
            onClick={() => setSelectedRepo(prev => (prev === item.repo ? '' : item.repo))}
            className={`repo-chip ${selectedRepo === item.repo ? 'active' : ''}`}
            title={item.repo}
          >
            <span>{item.short}</span>
            <span className="repo-chip-count">{item.total}</span>
          </button>
        ))}
        {hasActiveFilters && (
          <button type="button" onClick={resetFilters} className="repo-clear-btn">
            Reset filters
          </button>
        )}
      </div>

      <div className="all-prs-meta-bar">
        <div className="all-prs-result-meta">
          Showing {filteredPrs.length} of {stats.total} pull requests
          {groupMode === 'repo' && filteredPrs.length > 0
            ? ` across ${groupedByRepo.length} repos`
            : ''}
        </div>

        <div className="export-actions" aria-label="Export filtered pull requests">
          <button type="button" onClick={handleCopyMarkdown} className="export-btn" disabled={filteredPrs.length === 0}>
            {copiedMd ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedMd ? 'Copied MD' : 'Copy Markdown'}</span>
          </button>
          <button type="button" onClick={handleExportCsv} className="export-btn" disabled={filteredPrs.length === 0}>
            <Download size={12} />
            <span>CSV</span>
          </button>
          <button type="button" onClick={handleExportJson} className="export-btn" disabled={filteredPrs.length === 0}>
            <Download size={12} />
            <span>JSON</span>
          </button>
        </div>
      </div>

      {filteredPrs.length === 0 ? (
        <div className="pr-list">
          <div className="pr-empty">No pull requests match the current filters.</div>
        </div>
      ) : groupMode === 'repo' ? (
        <div className="all-prs-groups">
          {groupedByRepo.map(group => (
            <div key={group.repo} className="all-prs-group">
              <div className="all-prs-group-header">
                <a
                  href={`https://github.com/${group.repo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="all-prs-group-repo"
                >
                  {group.repo} <ExternalLink size={12} />
                </a>
                <span className="all-prs-group-count">
                  {group.merged > 0 ? `${group.merged} merged · ` : ''}
                  {group.items.length} PR{group.items.length === 1 ? '' : 's'}
                </span>
              </div>
              <div className="pr-list">
                {group.items.map(pr => renderPrRow(pr, false))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="pr-list">
          {filteredPrs.map(pr => renderPrRow(pr, true))}
        </div>
      )}
    </section>
  );
};
