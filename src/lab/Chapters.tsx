import { useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
  ShieldCheck,
  GitMerge,
  Terminal
} from 'lucide-react';
import { ALL_PULL_REQUESTS, KREW_PLUGINS, METRICS, PROFILE, type PullRequest } from '../data/portfolioData';
import { chime } from './audio';
import { stack } from './stack';

export type Reader = { open: (index: number) => void; inspect: (pr: PullRequest) => void };

const delay = (i: number) => ({ '--i': i }) as CSSProperties;
const tool = KREW_PLUGINS.find((t) => t.name === 'whystuck');

function Trace({ open }: Reader) {
  const [run, setRun] = useState(false);
  return (
    <>
      <div className="copy">
        <small>02 &nbsp; / &nbsp; whystuck · Go</small>
        <h2>
          Why is this job <em>still waiting?</em>
        </h2>
        <p>
          “Pending” tells me a training job hasn’t started. I built whystuck to follow the job through
          Kubernetes and Kueue until it finds the blocker.
        </p>
        <div className="choices">
          <button
            className="hot"
            onClick={() => {
              setRun(!run);
              chime(1);
            }}
          >
            {run ? 'Reset trace' : 'Trace the job'} {run ? <RotateCcw /> : <ArrowRight />}
          </button>
          <button onClick={() => open(1)}>
            All four Go tools <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className={'trace visual ' + (run ? 'scanned' : '')}>
        <div className="terminal-caption">
          <Terminal size={17} /> Sample trace <span>ml-training</span>
        </div>
        <code>$ {tool?.demoCmd}</code>
        <div className="pathway">
          {['Job', 'Workload', 'LocalQueue', 'ClusterQueue'].map((name, i) => (
            <div key={name} style={delay(i)}>
              <i />
              {name}
              <b>{['train-llama-8b', 'job-train-llama-8b', 'team-gpu', 'gpu-pool'][i]}</b>
            </div>
          ))}
        </div>
        <div className="gpus" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} style={delay(i)}>
              <i />
              <span>0{i + 1}</span>
            </div>
          ))}
        </div>
        <output key={String(run)}>
          {run ? '8 / 8 GPUs allocated. No quota left for this job.' : 'Awaiting trace · GPU quota unknown'}
        </output>
      </div>
    </>
  );
}

function Redact({ open }: Reader) {
  const [safe, setSafe] = useState(false);
  return (
    <>
      <div className="copy">
        <small>03 &nbsp; / &nbsp; wiretrim · Go</small>
        <h2>
          What leaves <em>my machine?</em>
        </h2>
        <p>
          Debug logs can carry credentials. I built wiretrim, a local HTTP proxy that removes secrets before
          the request leaves the machine.
        </p>
        <div className="choices">
          <button
            className="hot"
            onClick={() => {
              setSafe((v) => !v);
              chime(2);
            }}
          >
            {safe ? 'Show original' : 'Redact sample'} {safe ? <RotateCcw /> : <ShieldCheck />}
          </button>
          <button onClick={() => open(1)}>
            See wiretrim <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className={'visual privacy ' + (safe ? 'clean' : '')}>
        <div className="terminal-caption">
          <ShieldCheck size={17} /> Local proxy <span>Simulation</span>
        </div>
        <div className="payload">
          <code>POST /diagnostics</code>
          {['API_KEY', 'DB_PASSWORD', 'AUTH_TOKEN'].map((key, i) => (
            <code key={key}>
              {key}=
              <mark style={delay(i)}>
                {safe ? '[REDACTED]' : ['sample-only', 'demo-value', 'test-token'][i]}
              </mark>
            </code>
          ))}
          <code>LOG_LEVEL=debug</code>
        </div>
        <div className="pipeline">
          <span>Client</span>
          <i />
          <b>wiretrim</b>
          <i />
          <span>Server</span>
        </div>
        <output aria-live="polite">
          {safe ? '3 values masked · 1 setting preserved' : '3 sample secrets detected'}
        </output>
      </div>
    </>
  );
}

const stories = [
  [
    'Kueue',
    'kubernetes-sigs/kueue',
    17708,
    'I extended kueuectl so operators can work with cohorts and topology from the command line.'
  ],
  [
    'LeaderWorkerSet',
    'kubernetes-sigs/lws',
    1303,
    'I fixed a crash that occurred when a configuration omitted the subgroup policy type.'
  ],
  [
    'Kubernetes',
    'kubernetes/kubernetes',
    140999,
    'Two pods could have the same start time. I made the scheduler’s tie-breaking deterministic.'
  ],
  [
    'Minder',
    'mindersec/minder',
    7719,
    'I fixed five GitHub API operations that waited for a rate limit to reset but never retried the request.'
  ]
] as const;
const merged = ALL_PULL_REQUESTS.filter((p) => p.state === 'merged');
const colors = ['#ff8a4b', '#54dddc', '#c3b4ff', '#fdd177', '#577188'];
const tiles = merged
  .map((pr) => {
    const n = stories.findIndex((s) => s[1] === pr.repo);
    return n < 0 ? 4 : n;
  })
  .sort((a, b) => a - b);
function Upstream({ inspect, open }: Reader) {
  const [index, setIndex] = useState(0);
  const [name, repo, n, summary] = stories[index];
  const pr = merged.find((p) => p.repo === repo && p.number === n);
  const count = tiles.filter((i) => i === index).length;
  const cols = Math.ceil(Math.sqrt(tiles.length * 1.4));
  return (
    <>
      <div className="copy">
        <small>04 &nbsp; / &nbsp; Upstream contributions</small>
        <h2>
          Inside the <em>source.</em>
        </h2>
        <div className="repo-switch">
          {stories.map(([label], i) => (
            <button
              key={label}
              aria-pressed={i === index}
              onClick={() => {
                setIndex(i);
                chime(i);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <p key={index}>{summary}</p>
        <div className="choices">
          {pr && (
            <button className="hot" onClick={() => inspect(pr)}>
              Read PR #{n} <ArrowUpRight />
            </button>
          )}
          <button onClick={() => open(6)}>
            All pull requests <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className="visual commits" style={{ '--tint': colors[index] } as CSSProperties}>
        <div className="terminal-caption">
          <GitMerge size={17} /> {name}
          <span>{count} merged</span>
        </div>
        <svg
          role="img"
          aria-label={count + ' of ' + tiles.length + ' merged pull requests in ' + repo}
          viewBox="0 0 560 348"
        >
          <defs>
            <g id="unit">
              <path d="M0 0 17 9 17 20 0 11Z" fill="currentColor" opacity=".45" />
              <path d="M34 0 17 9 17 20 34 11Z" fill="currentColor" opacity=".25" />
              <path d="M0 0 17 -9 34 0 17 9Z" fill="currentColor" />
              <path d="M0 0 17 9 34 0M17 9V20" stroke="currentColor" fill="none" />
            </g>
          </defs>
          {tiles.map((type, i) => {
            const x = i % cols,
              y = Math.floor(i / cols);
            return (
              <g key={i} transform={`translate(${220 + (x - y) * 19} ${56 + (x + y) * 10})`}>
                <use
                  href="#unit"
                  className={index === type ? 'selected' : ''}
                  style={{
                    color: index === type ? colors[type] : '#607d91',
                    transitionDelay: (x + y) * 15 + 'ms'
                  }}
                />
              </g>
            );
          })}
        </svg>
        <output>One block per merged PR · {METRICS.mergedPrs} total</output>
      </div>
    </>
  );
}

const history = [
  ['kubernetes/kubernetes', 140999, 'Scheduler tie-break fix'],
  ['kubernetes-sigs/lws', 1094, 'Configuration API graduates to v1'],
  ['kubernetes-sigs/kubespray', 13716, 'Preserve existing etcd certificates'],
  ['kubernetes-sigs/kubespray', 13802, 'Cilium plugin reviewer']
] as const;
function Review({ inspect, open }: Reader) {
  return (
    <>
      <div className="copy">
        <small>05 &nbsp; / &nbsp; Kubespray · Cilium</small>
        <h2>
          Contributor <em>to reviewer.</em>
        </h2>
        <p>
          I joined Kubespray’s reviewer list for the Cilium network plugin. Now I also review changes to how
          clusters set up networking.
        </p>
        <div className="choices">
          <button className="hot" onClick={() => open(3)}>
            Roles & certifications <ArrowUpRight />
          </button>
        </div>
      </div>
      <div className="visual timeline">
        <div className="terminal-caption">
          <GitMerge size={17} /> Merged work <span>2026</span>
        </div>
        {history.map(([repo, num, label], i) => {
          const pr = merged.find((p) => p.repo === repo && p.number === num);
          if (!pr) return null;
          return (
            <button key={num} style={delay(i)} onClick={() => inspect(pr)}>
              <img src={stack[i === 3 ? 13 : 0].src} alt="" />
              <span>
                <small>
                  {pr.mergedAt?.slice(0, 10)} &nbsp; / &nbsp; #{num}
                </small>
                {label}
              </span>
              <ArrowUpRight />
            </button>
          );
        })}
      </div>
    </>
  );
}

function Contact({ open }: Reader) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      location.href = 'mailto:' + PROFILE.email;
    }
  }
  return (
    <div className="copy">
      <small>06 &nbsp; / &nbsp; Rourkela, India</small>
      <h2>
        What are <em>you building?</em>
      </h2>
      <p>I’d love to hear about the Kubernetes problems your team is solving.</p>
      <div className="choices">
        <button className="hot" onClick={() => open(4)}>
          Contact & résumé <ArrowUpRight />
        </button>
        <button onClick={copy}>
          {copied ? 'Email copied' : 'Copy email'}
          {copied ? <Check /> : <Copy />}
        </button>
      </div>
    </div>
  );
}
const pages = [null, Trace, Redact, Upstream, Review, Contact] as const;
export function Chapter({ index, ...reader }: Reader & { index: number }) {
  const Page = pages[index];
  return Page ? <Page {...reader} /> : null;
}
