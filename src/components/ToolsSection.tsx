import { useState } from 'react';
import type { FC } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { KREW_PLUGINS } from '../data/portfolioData';

export const ToolsSection: FC = () => {
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const copyCommand = (name: string, cmd: string) => {
    navigator.clipboard.writeText(cmd);
    setCopiedName(name);
    setTimeout(() => setCopiedName(null), 1800);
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

              <p className="tool-desc">{tool.description}</p>

              <div className="install-row">
                <code className="install-cmd">
                  <span className="cmd-prompt">$</span> {tool.installCmd}
                </code>
                <button
                  type="button"
                  onClick={() => copyCommand(tool.name, tool.installCmd)}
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
