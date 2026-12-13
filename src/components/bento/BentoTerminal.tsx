import { useState } from 'react';
import type { FC } from 'react';
import { Copy, Check, Terminal, ExternalLink } from 'lucide-react';
import { KREW_PLUGINS } from '../../data/portfolioData';

type ToolTab = 'kubecorrelate' | 'kubectl-tripwire' | 'whystuck' | 'wiretrim';

const EXTRA_TOOLS: Record<'whystuck' | 'wiretrim', { installCmd: string; url: string; footer: string }> = {
  whystuck: {
    installCmd: 'go install github.com/Dasmat13/whystuck/cmd/whystuck@latest',
    url: 'https://github.com/Dasmat13/whystuck',
    footer: 'Zero-dependency Go CLI & kubectl plugin (v0.1.0)'
  },
  wiretrim: {
    installCmd: 'go install github.com/Dasmat13/wiretrim/cmd/wiretrim@latest',
    url: 'https://github.com/Dasmat13/wiretrim',
    footer: 'Local HTTP proxy + secret firewall + /_ui/ DevTools (v0.1.0)'
  }
};

export const BentoTerminal: FC = () => {
  const [activeTab, setActiveTab] = useState<ToolTab>('kubecorrelate');
  const [copied, setCopied] = useState(false);

  const krewPlugin = KREW_PLUGINS.find(p => p.name === activeTab);
  const currentTool = krewPlugin
    ? {
        installCmd: krewPlugin.installCmd,
        url: krewPlugin.url,
        footer: `Merged into kubernetes-sigs/krew-index (${krewPlugin.version})`
      }
    : EXTRA_TOOLS[activeTab === 'wiretrim' ? 'wiretrim' : 'whystuck'];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentTool.installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bento-card bento-terminal">
      <div className="bento-terminal-top">
        <div className="terminal-window-controls">
          <span className="window-dot red"></span>
          <span className="window-dot yellow"></span>
          <span className="window-dot green"></span>
        </div>

        <div className="terminal-tabs">
          <button
            onClick={() => setActiveTab('kubecorrelate')}
            className={`terminal-tab ${activeTab === 'kubecorrelate' ? 'active' : ''}`}
          >
            kubecorrelate
          </button>
          <button
            onClick={() => setActiveTab('kubectl-tripwire')}
            className={`terminal-tab ${activeTab === 'kubectl-tripwire' ? 'active' : ''}`}
          >
            tripwire
          </button>
          <button
            onClick={() => setActiveTab('whystuck')}
            className={`terminal-tab ${activeTab === 'whystuck' ? 'active' : ''}`}
          >
            whystuck
          </button>
          <button
            onClick={() => setActiveTab('wiretrim')}
            className={`terminal-tab ${activeTab === 'wiretrim' ? 'active' : ''}`}
          >
            wiretrim
          </button>
        </div>

        <a
          href={currentTool.url}
          target="_blank"
          rel="noreferrer"
          className="terminal-repo-link"
          title="View GitHub repository"
        >
          <ExternalLink size={13} />
        </a>
      </div>

      <div className="terminal-command-bar">
        <div className="command-text">
          <span className="prompt-char">$</span>
          <code>{currentTool.installCmd}</code>
        </div>
        <button
          onClick={handleCopy}
          className={`terminal-copy-btn ${copied ? 'copied' : ''}`}
          title="Copy install command"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      <div className="terminal-screen">
        {activeTab === 'kubecorrelate' && (
          <pre className="terminal-output">
            <span className="t-dim">[00:01:14]</span> <span className="t-green">READY</span> Pod/checkout-worker-7f89d (2/2){'\n'}
            <span className="t-dim">[00:01:18]</span> <span className="t-amber">WARN</span> Event: Liveness probe failed on port 8080{'\n'}
            <span className="t-dim">[00:01:21]</span> <span className="t-red">FAIL</span> CrashLoopBackOff (exit 137 OOMKilled){'\n'}
            <span className="t-dim">[00:01:22]</span> <span className="t-purple">CORRELATE</span> Matched node memory pressure on worker-pool-2
          </pre>
        )}
        {activeTab === 'kubectl-tripwire' && (
          <pre className="terminal-output">
            <span className="t-dim">[TRIPWIRE]</span> Probing validating webhook: cert-manager-webhook{'\n'}
            <span className="t-dim">[TRIPWIRE]</span> <span className="t-green">PASS</span> Latency 4.2ms (threshold: 10s){'\n'}
            <span className="t-dim">[TRIPWIRE]</span> Probing mutating webhook: sidecar-injector.vault{'\n'}
            <span className="t-dim">[TRIPWIRE]</span> <span className="t-amber">WARN</span> failurePolicy=Fail on critical kube-system
          </pre>
        )}
        {activeTab === 'whystuck' && (
          <pre className="terminal-output">
            <span className="t-dim">[TRACE]</span> Job/train-llama-8b -&gt; Workload/job-train-llama-8b{'\n'}
            <span className="t-dim">[KUEUE]</span> <span className="t-amber">BLOCKED</span> ClusterQueue/gpu-cq: nvidia.com/gpu 16/16 used{'\n'}
            <span className="t-dim">[KARPENTER]</span> <span className="t-red">PENDING</span> NodeClaim/gpu-4x: InsufficientCapacity{'\n'}
            <span className="t-dim">[NEXT]</span> <span className="t-purple">kubectl describe clusterqueue gpu-cq</span>
          </pre>
        )}
        {activeTab === 'wiretrim' && (
          <pre className="terminal-output">
            <span className="t-dim">[PROXY]</span> Listening on 127.0.0.1:8787 (UI: /_ui/){'\n'}
            <span className="t-dim">[FIREWALL]</span> <span className="t-red">REDACTED</span> 2 ENV_SECRET hits -&gt; [REDACTED:ENV_SECRET#a91f]{'\n'}
            <span className="t-dim">[REDUCER]</span> <span className="t-green">SAVED</span> 3,124 -&gt; 1,286 tokens (-58.8%, cache prefix preserved){'\n'}
            <span className="t-dim">[BUDGET]</span> <span className="t-purple">$0.5857 saved</span> across 30 local agent sessions
          </pre>
        )}
      </div>

      <div className="bento-terminal-footer">
        <span className="krew-approved-tag">
          <Terminal size={12} />
          <span>{currentTool.footer}</span>
        </span>
      </div>
    </div>
  );
};
