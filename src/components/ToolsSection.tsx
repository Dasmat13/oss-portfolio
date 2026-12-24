import { useState } from 'react';
import type { FC } from 'react';
import { Check, Copy, Download, ExternalLink, GitFork, Star, Terminal } from 'lucide-react';
import { KREW_PLUGINS } from '../data/portfolioData';

export const ToolsSection: FC = () => {
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [installMode, setInstallMode] = useState<Record<string, 'primary' | 'alt'>>({});
  const [openDemo, setOpenDemo] = useState<Record<string, boolean>>({});

  const copyCommand = (name: string, cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedName(name);
    setTimeout(() => setCopiedName(null), 1800);
  };

  const getAltLabel = (cmd: string) => {
    if (cmd.startsWith('go install')) return 'Go';
    if (cmd.startsWith('curl ')) return 'Shell';
    return 'Alt';
  };

  const getPrimaryLabel = (cmd: string) => {
    if (cmd.includes('krew')) return 'Krew';
    if (cmd.startsWith('go install')) return 'Go';
    return 'Install';
  };

  return (
    <section id="tools" className="page-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">CLI Tools &amp; Krew Plugins</h2>
          <p className="section-subtitle">
            Go utilities for Kubernetes workload diagnostics, admission webhook inspection, and local proxy redaction.
          </p>
        </div>
      </div>

      <div className="tools-grid">
        {KREW_PLUGINS.map(tool => {
          const isCopied = copiedName === tool.name;
          const activeMode = installMode[tool.name] || 'primary';
          const shownCmd = activeMode === 'alt' && tool.altInstallCmd ? tool.altInstallCmd : tool.installCmd;
          const isDemoOpen = Boolean(openDemo[tool.name]);

          return (
            <article key={tool.name} className="tool-card">
              <div className="tool-top">
                <div className="tool-name-row">
                  <h3 className="tool-name">{tool.name}</h3>
                  <span className="tool-version">{tool.version}</span>
                </div>
                <div className="tool-links">
                  {tool.referenceUrl && tool.referenceLabel && (
                    <a
                      href={tool.referenceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="subtle-link"
                    >
                      {tool.referenceLabel} <ExternalLink size={11} />
                    </a>
                  )}
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="subtle-link"
                  >
                    Source <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              {(tool.stars !== undefined || tool.downloads !== undefined) && (
                <div className="tool-stats-row">
                  {tool.stars !== undefined && (
                    <span className="tool-stat" title="GitHub stars">
                      <Star size={11} /> {tool.stars}
                    </span>
                  )}
                  {tool.forks !== undefined && tool.forks > 0 && (
                    <span className="tool-stat" title="GitHub forks">
                      <GitFork size={11} /> {tool.forks}
                    </span>
                  )}
                  {tool.downloads !== undefined && tool.downloads > 0 && (
                    <span className="tool-stat" title="Latest release asset downloads">
                      <Download size={11} /> {tool.downloads} dl
                    </span>
                  )}
                  {tool.updatedAt && (
                    <span className="tool-stat muted">updated {tool.updatedAt}</span>
                  )}
                </div>
              )}

              <p className="tool-desc">{tool.description}</p>

              <div className="tool-controls-bar">
                {tool.altInstallCmd && (
                  <div className="install-mode-toggle" role="group" aria-label={`Install method for ${tool.name}`}>
                    <button
                      type="button"
                      className={`install-mode-btn ${activeMode === 'primary' ? 'active' : ''}`}
                      onClick={() => setInstallMode(prev => ({ ...prev, [tool.name]: 'primary' }))}
                    >
                      {getPrimaryLabel(tool.installCmd)}
                    </button>
                    <button
                      type="button"
                      className={`install-mode-btn ${activeMode === 'alt' ? 'active' : ''}`}
                      onClick={() => setInstallMode(prev => ({ ...prev, [tool.name]: 'alt' }))}
                    >
                      {getAltLabel(tool.altInstallCmd)}
                    </button>
                  </div>
                )}

                {tool.demoOutput && tool.demoOutput.length > 0 && (
                  <button
                    type="button"
                    className={`demo-toggle-btn ${isDemoOpen ? 'active' : ''}`}
                    onClick={() => setOpenDemo(prev => ({ ...prev, [tool.name]: !prev[tool.name] }))}
                  >
                    <Terminal size={11} />
                    <span>{isDemoOpen ? 'Hide output' : 'Sample output'}</span>
                  </button>
                )}
              </div>

              {isDemoOpen && tool.demoOutput && (
                <pre className="tool-terminal" aria-label={`${tool.name} sample output`}>
                  <div className="term-cmd">$ {tool.demoCmd}</div>
                  {tool.demoOutput.map((line, i) => (
                    <div key={i} className="term-line">{line}</div>
                  ))}
                </pre>
              )}

              <div className="install-row">
                <code className="install-cmd">
                  <span className="cmd-prompt">$</span> {shownCmd}
                </code>
                <button
                  type="button"
                  onClick={() => copyCommand(tool.name, shownCmd)}
                  className="copy-cmd-btn"
                  title="Copy install command"
                >
                  {isCopied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{isCopied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
