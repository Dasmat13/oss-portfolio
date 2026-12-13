import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Check, Copy, ExternalLink, FileCode2, GitMerge, GitPullRequest, X } from 'lucide-react';
import type { PullRequest } from '../data/portfolioData';

interface ContributionDrawerProps {
  pr: PullRequest | null;
  onClose: () => void;
}

interface ChangedFile {
  filename: string;
  status: string;
  additions: number;
  deletions: number;
}

interface LivePrDetails {
  additions: number;
  deletions: number;
  changedFiles: number;
  commits: number;
  mergedAt: string | null;
  bodyExcerpt: string;
  files: ChangedFile[];
}

const prDetailsCache = new Map<string, LivePrDetails>();

function cleanPrBody(raw: string | null | undefined): string {
  if (!raw) return '';
  const noComments = raw.replace(/<!--[\s\S]*?-->/g, '');
  const lines = noComments
    .split('\n')
    .map(l => l.trim())
    .filter(
      l =>
        l &&
        !l.startsWith('####') &&
        !l.startsWith('### ') &&
        !l.startsWith('## ') &&
        !l.startsWith('# ') &&
        !l.startsWith('- [ ]') &&
        !l.startsWith('- [x]') &&
        !l.startsWith('```')
    );
  const text = lines.join(' ').replace(/\s+/g, ' ').trim();
  return text.length > 360 ? `${text.slice(0, 357)}...` : text;
}

export const ContributionDrawer: FC<ContributionDrawerProps> = ({ pr, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [liveDetails, setLiveDetails] = useState<LivePrDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!pr) {
      setLiveDetails(null);
      setLoading(false);
      setFetchError(null);
      return;
    }

    const cacheKey = `${pr.repo}#${pr.number}`;
    const cached = prDetailsCache.get(cacheKey);
    if (cached) {
      setLiveDetails(cached);
      setLoading(false);
      setFetchError(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setLiveDetails(null);
    setFetchError(null);

    const headers = { Accept: 'application/vnd.github+json' };
    Promise.all([
      fetch(`https://api.github.com/repos/${pr.repo}/pulls/${pr.number}`, {
        headers,
        signal: controller.signal
      }),
      fetch(`https://api.github.com/repos/${pr.repo}/pulls/${pr.number}/files?per_page=15`, {
        headers,
        signal: controller.signal
      })
    ])
      .then(async ([prRes, filesRes]) => {
        if (!prRes.ok) {
          throw new Error(prRes.status === 403 ? 'rate_limit' : `HTTP ${prRes.status}`);
        }
        const prData = await prRes.json();
        const filesData = filesRes.ok ? await filesRes.json() : [];
        const details: LivePrDetails = {
          additions: prData.additions ?? 0,
          deletions: prData.deletions ?? 0,
          changedFiles: prData.changed_files ?? 0,
          commits: prData.commits ?? 0,
          mergedAt: prData.merged_at ? String(prData.merged_at).slice(0, 10) : null,
          bodyExcerpt: cleanPrBody(prData.body),
          files: Array.isArray(filesData)
            ? filesData.map((f: ChangedFile) => ({
                filename: f.filename,
                status: f.status,
                additions: f.additions,
                deletions: f.deletions
              }))
            : []
        };
        prDetailsCache.set(cacheKey, details);
        setLiveDetails(details);
        setLoading(false);
      })
      .catch(err => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setLoading(false);
        setFetchError(
          err?.message === 'rate_limit'
            ? 'GitHub unauthenticated API rate limit reached; open on GitHub to view full diff.'
            : 'Unable to load live diff stats right now.'
        );
      });

    return () => controller.abort();
  }, [pr]);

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
              <dt>{liveDetails?.mergedAt ? 'Merged' : 'Updated'}</dt>
              <dd>{liveDetails?.mergedAt || pr.updated_at}</dd>
            </div>
          </dl>

          {(pr.impact || liveDetails?.bodyExcerpt) && (
            <div className="drawer-block">
              <h3 className="drawer-block-title">Summary</h3>
              <p className="drawer-summary">{pr.impact || liveDetails?.bodyExcerpt}</p>
            </div>
          )}

          <div className="drawer-block">
            <div className="drawer-diff-header">
              <h3 className="drawer-block-title">Diff &amp; Changed Files</h3>
              {liveDetails && (
                <div className="drawer-diff-counts">
                  <span className="diff-add">+{liveDetails.additions}</span>
                  <span className="diff-del">-{liveDetails.deletions}</span>
                  <span className="diff-files">
                    {liveDetails.changedFiles} {liveDetails.changedFiles === 1 ? 'file' : 'files'} · {liveDetails.commits}{' '}
                    {liveDetails.commits === 1 ? 'commit' : 'commits'}
                  </span>
                </div>
              )}
            </div>

            {loading && <p className="drawer-muted">Loading diff metadata from GitHub...</p>}
            {fetchError && <p className="drawer-muted">{fetchError}</p>}

            {liveDetails && liveDetails.files.length > 0 && (
              <ul className="drawer-files-list">
                {liveDetails.files.map(file => (
                  <li key={file.filename} className="drawer-file-row">
                    <span className="drawer-file-name" title={file.filename}>
                      <FileCode2 size={12} className="file-icon" />
                      <span>{file.filename}</span>
                    </span>
                    <span className="drawer-file-stat">
                      {file.additions > 0 && <span className="diff-add">+{file.additions}</span>}
                      {file.deletions > 0 && <span className="diff-del">-{file.deletions}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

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
