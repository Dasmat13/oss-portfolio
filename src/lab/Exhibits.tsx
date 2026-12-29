import { useState, useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ALL_PULL_REQUESTS, type PullRequest } from '../data/portfolioData';
import { stack } from './stack';
import { stations } from './stations';

const cases = [
  {
    title: 'Scheduling',
    repo: 'kubernetes/kubernetes',
    number: 140999,
    problem: 'Two pods had the same start time. Which one should the scheduler treat as more important?',
    outcome:
      'I made the comparison deterministic so the same inputs produce the same ordering. This shipped in Kubernetes v1.38.',
  },
  {
    title: 'Reviewing',
    repo: 'kubernetes-sigs/kubespray',
    number: 13802,
    problem: 'How does a networking change get routed to the right reviewers?',
    outcome:
      'I joined the Cilium plugin reviewer list in Kubespray. The OWNERS file lets Prow route relevant pull requests to me.',
  },
  {
    title: 'Reliability',
    repo: 'mindersec/minder',
    number: 7719,
    problem: 'What happens when GitHub rate-limits a webhook update?',
    outcome:
      'Five methods waited for the limit to reset without retrying the operation. I connected them to Minder’s retry logic.',
  },
];

export function CaseFiles({ open }: { open: (pr: PullRequest) => void }) {
  const [active, pick] = useState(0);
  const item = cases[active];
  const pr = ALL_PULL_REQUESTS.find((p) => p.number === item.number && p.repo === item.repo);
  return (
    <div className="case-study">
      <div className="chip-row">
        {cases.map((c, i) => (
          <button key={c.title} aria-pressed={active === i} onClick={() => pick(i)}>
            {c.title}
          </button>
        ))}
      </div>
      <article key={active}>
        <small>
          {item.repo} · #{item.number}
        </small>
        <h2>{item.problem}</h2>
        <p>{item.outcome}</p>
        {pr && (
          <button onClick={() => open(pr)}>
            Inspect pull request <ArrowUpRight size={16} />
          </button>
        )}
      </article>
    </div>
  );
}
const groups = [
  { label: 'Cloud & infrastructure', ids: [0, 2, 6, 7, 8, 9, 10, 11, 12, 13, 14, 23, 30, 31] },
  { label: 'Languages', ids: [1, 4, 5, 22, 24, 26] },
  { label: 'Web & data', ids: [15, 16, 17, 18, 19, 25, 28, 29] },
  { label: 'Delivery', ids: [3, 20, 21, 27] },
];
export function Library() {
  const [filter, setFilter] = useState('All');
  const ids = groups.find((g) => g.label === filter)?.ids;
  return (
    <>
      <div className="chip-row">
        {['All', ...groups.map((g) => g.label)].map((label) => (
          <button key={label} aria-pressed={label === filter} onClick={() => setFilter(label)}>
            {label}
          </button>
        ))}
      </div>
      <div className="logo-grid">
        {stack.map((item, i) =>
          !ids || ids.includes(i) ? (
            <div key={item.name}>
              <img alt="" src={item.src} />
              {item.name}
            </div>
          ) : null
        )}
      </div>
    </>
  );
}
function Cluster() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let dead = false,
      dispose: (() => void) | undefined;
    const canvas = ref.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    import('./cluster')
      .then(async ({ cluster }) => {
        if (dead || !canvas.getContext('webgl2', { alpha: true, antialias: true })) return;
        dispose = await cluster(canvas);
        if (dead) dispose();
      })
      .catch(() => {
        /* The banner remains readable without WebGL. */
      });
    return () => {
      dead = true;
      dispose?.();
    };
  }, []);
  return <canvas ref={ref} aria-label="Rotating server cluster" />;
}
export function Banner({ id }: { id: string }) {
  const index = stations.findIndex((s) => s.id === id);
  if (index < 0) return null;
  const station = stations[index];
  return (
    <div className="station-banner">
      <span>
        0{index + 1} / 08　·　{station.name}
      </span>
      <strong>{station.stat}</strong>
      {id === 'stack' && <Cluster />}
    </div>
  );
}
