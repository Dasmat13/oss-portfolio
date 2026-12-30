import { useState, useEffect } from 'react';
import { PROFILE, CERTIFICATIONS, EDUCATION, FEATURED_PROJECTS, KREW_PLUGINS } from '../data/portfolioData';
import { merges, recall, save } from './ledger';
import { chime } from './audio';

const cards = [
  ['Who is Dasmat? Background and experience', PROFILE.bio, PROFILE.github],
  ['Email contact hire', PROFILE.email, 'mailto:' + PROFILE.email],
  [
    'University degree education Odisha',
    EDUCATION.degree + ' · ' + EDUCATION.school + ' · ' + EDUCATION.period,
    PROFILE.linkedin,
  ],
  [
    'Merged pull requests count contributions',
    merges.length + ' merged PRs in the latest portfolio snapshot.',
    PROFILE.github,
  ],
  [
    'Reviewer Cilium networking recognition',
    'Kubespray added Dasmat as a reviewer for the Cilium network plugin in PR #13802.',
    'https://github.com/kubernetes-sigs/kubespray/pull/13802',
  ],
  ...CERTIFICATIONS.map((c) => ['Certification ' + c.title, c.focus, PROFILE.linkedin]),
  ...FEATURED_PROJECTS.map((p) => ['Project ' + p.title, p.description, p.url]),
  ...KREW_PLUGINS.map((p) => ['Go · ' + p.name, p.description, p.url]),
  ...merges.map((p) => [p.repo + ' #' + p.number, p.title, p.url]),
];
const tokenize = (s: string) =>
  s
    .toLowerCase()
    .replace(/k8s/g, 'kubernetes')
    .replace(/certificates?|certifications?|certified/g, 'certification')
    .replace(/\bprs?\b/g, 'pull requests')
    .match(/[a-z0-9]+/g)
    ?.filter(
      (x) =>
        x.length > 1 &&
        ![
          'how',
          'dasmat',
          'does',
          'what',
          'about',
          'the',
          'and',
          'is',
          'can',
          'did',
          'show',
          'with',
          'for',
          'his',
          'has',
          'me',
          'you',
        ].includes(x),
    ) ?? [];
const corpus = cards.map(([h, d]) => tokenize(h + ' ' + h + ' ' + d));
const vocabulary = new Map<string, number>();
for (const doc of corpus)
  for (const word of new Set(doc)) vocabulary.set(word, (vocabulary.get(word) ?? 0) + 1);
export function Navigator({ hat }: { hat: number }) {
  const [coat, paint] = useState(() => recall('coat')[0] || 0);
  return (
    <div className="identity">
      <svg viewBox="0 0 100 100" aria-label="Navigator portrait">
        <circle cx="50" cy="50" r="49" fill="#d4faff" />
        <path d="M13 87 Q50 39 87 87 Q52 112 13 87" fill={['#172e5b', '#a9232d', '#298179'][coat]} />
        <circle fill="#af6338" cx="50" cy="47" r="24" />
        <path d="M22 39 Q8 13 50 10 Q89 13 78 39Z" fill="#152743" />
        <path d="M22 36H78" stroke="#fac76c" strokeWidth="4" />
        <text x="50" y="31" fill="#ffdc7e" fontSize="18" textAnchor="middle">
          {['⚓', '✦', '◆'][hat]}
        </text>
        <circle cx="42" cy="47" r="2" />
        <circle cx="58" cy="47" r="2" />
        <path d="M43 56 Q50 62 57 56" fill="none" stroke="#512210" strokeWidth="2" />
      </svg>
      <div className="rowboat">
        {['Navy', 'Crimson', 'Teal'].map((c, i) => (
          <button
            key={c}
            aria-pressed={coat === i}
            onClick={() => {
              paint(i);
              save('coat', [i]);
            }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Captain() {
  const [q, ask] = useState(''),
    [hits, set] = useState<number[]>([0]);
  function search(input: string) {
    ask(input);
    const tokens = tokenize(input);
    const scores = corpus.map((doc, i) => ({
      i,
      score:
        (/\d{3,}/.test(input) && cards[i][0].includes(input.match(/\d{3,}/)?.[0] ?? input) ? 100 : 0) +
        tokens.reduce(
          (sum, word) =>
            sum +
            Math.log(1 + corpus.length / (vocabulary.get(word) ?? 1)) * doc.filter((t) => t === word).length,
          0,
        ) /
          Math.pow(doc.length, 0.32),
    }));
    set(
      scores
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map((x) => x.i),
    );
  }
  return (
    <>
      <p>
        Ask the Captain about my work. This offline search ranks excerpts from the portfolio and merge
        history.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          search(q);
        }}
      >
        <input
          aria-label="Ask the Captain"
          value={q}
          onChange={(e) => ask(e.target.value)}
          placeholder="What is whystuck?"
        />
        <button>Ask</button>
      </form>
      <div className="rowboat">
        {['Cilium reviewer', 'Azure certification', 'Go tools', 'PR 140999'].map((s) => (
          <button key={s} onClick={() => search(s)}>
            {s}
          </button>
        ))}
      </div>
      <section aria-live="polite">
        {hits.length ? (
          hits.map((i) => (
            <p key={i}>
              <a href={cards[i][2]} target="_blank" rel="noreferrer">
                {cards[i][0]} ↗
              </a>
              <br />
              {cards[i][1]}
            </p>
          ))
        ) : (
          <p>I couldn’t match that to a portfolio entry. Try a project name or PR number.</p>
        )}
      </section>
    </>
  );
}

const months = [...new Set(merges.map((p) => (p.mergedAt || p.updated_at).slice(0, 7)))].sort();
export function Timeline() {
  const [at, set] = useState(months.length - 1),
    [playing, play] = useState(false);
  useEffect(() => {
    if (!playing) return;
    if (at === months.length - 1) {
      play(false);
      return;
    }
    const timer = setTimeout(() => set(at + 1), 1450);
    return () => clearTimeout(timer);
  }, [playing, at]);
  const list = merges.filter((p) => (p.mergedAt || p.updated_at).startsWith(months[at]));
  return (
    <>
      <h3>
        {months[at]}　·　{list.length} merges
      </h3>
      <div className="month-bars">
        {months.map((m, i) => (
          <button
            key={m}
            title={m}
            aria-label={m}
            onClick={() => {
              set(i);
              play(false);
            }}
            aria-pressed={at === i}
            style={{
              height:
                Math.min(
                  108,
                  15 + merges.filter((p) => (p.mergedAt || p.updated_at).startsWith(m)).length * 2,
                ) + 'px',
            }}
          />
        ))}
      </div>
      <button
        onClick={() => {
          if (!playing && at === months.length - 1) set(0);
          play(!playing);
        }}
      >
        {playing ? 'Pause' : 'Replay timeline'}
      </button>
      {list.map((p) => (
        <p key={p.url}>
          <a href={p.url} target="_blank" rel="noreferrer">
            {p.repo} #{p.number} ↗
          </a>{' '}
          · {p.title}
        </p>
      ))}
    </>
  );
}

export function Brief() {
  const [secs, tick] = useState(0),
    [active, play] = useState(true);
  useEffect(() => {
    if (!active || secs === 30) return;
    const timer = setTimeout(() => tick(secs + 1), 1000);
    return () => clearTimeout(timer);
  }, [secs, active]);
  const story = [
    [
      'Open source',
      merges.length +
        ' merged pull requests in the synced portfolio. Member of Kubernetes SIGs and Backstage on GitHub.',
    ],
    ['Go developer', KREW_PLUGINS.map((p) => p.name).join(' · ')],
    ['Reviewer', 'Kubespray Cilium network plugin reviewer · PR #13802.'],
    [
      'Cloud',
      CERTIFICATIONS.map((c) => c.title)
        .slice(0, 2)
        .join(' · '),
    ],
    ['Contact', PROFILE.email],
  ];
  const idx = Math.min(4, Math.floor(secs / 6));
  return (
    <section className="brief">
      <small>Recruiter tour · {30 - secs}s</small>
      <progress value={secs} max={30} />
      <div key={idx}>
        <h3>{story[idx][0]}</h3>
        <p>{story[idx][1]}</p>
      </div>
      <button
        onClick={() => {
          if (secs === 30) {
            tick(0);
            play(true);
          } else play(!active);
        }}
      >
        {secs === 30 ? 'Replay' : active ? 'Pause' : 'Resume'}
      </button>
      <button onClick={() => tick(Math.min(30, (idx + 1) * 6))}>Next</button>
    </section>
  );
}

export function Security({ complete }: { complete: () => void }) {
  const [step, set] = useState(0),
    [msg, say] = useState('');
  const events = [
    [
      'An unfamiliar identity read an internal storage container. What evidence should you inspect first?',
      'Storage audit logs and sign-in history',
      'Weekly cost trend',
    ],
    [
      'The logs confirm unexpected use of an active session. What should you do?',
      'Delete the logs',
      'Revoke the session and restrict access',
    ],
    [
      'The session is revoked. How do you verify containment?',
      'Confirm denied reads and review affected objects',
      'Assume the incident is over',
    ],
  ];
  return step === 3 ? (
    <p>Incident contained. You preserved the evidence, blocked the session and verified the result.</p>
  ) : (
    <>
      <small>Practice environment · {step + 1}/3</small>
      <p>{events[step][0]}</p>
      <div className="rowboat">
        {events[step].slice(1).map((v, i) => (
          <button
            key={v}
            onClick={() => {
              if (i !== step % 2) return say('That action leaves the incident unresolved. Try again.');
              say('');
              set(step + 1);
              if (step === 2) complete();
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <p>{msg}</p>
    </>
  );
}

export function Architect({ cloud }: { cloud: boolean }) {
  const [resources, add] = useState<string[]>([]),
    [result, report] = useState('');
  const options = cloud
    ? ['Public gateway', 'Private app', 'Private database', 'Public database']
    : ['2 CPU node', '1 CPU node', '2 CPU pod', '1 CPU pod'];
  const valid = cloud
    ? resources.join('|') === options.slice(0, 3).join('|')
    : resources.some((r) => r.endsWith('pod')) &&
      resources.filter((r) => r.endsWith('pod')).reduce((s, r) => s + Number(r[0]), 0) <=
        Number(resources.find((r) => r.endsWith('node'))?.[0] || 0);
  return (
    <details>
      <summary>{cloud ? 'Design a cloud network' : 'Deploy a pod'}</summary>
      <p>
        {cloud
          ? 'Route traffic from the public edge through a private service to private storage.'
          : 'Choose a single node and schedule pods within its CPU capacity.'}
      </p>
      <div className="rowboat">
        {options.map((r) => (
          <button
            key={r}
            disabled={
              resources.length >= 4 ||
              (!cloud && r.endsWith('node') && resources.some((v) => v.endsWith('node')))
            }
            onClick={() => {
              add([...resources, r]);
              report('');
            }}
          >
            {r}
          </button>
        ))}
      </div>
      <p>{resources.join(' → ')}</p>
      <button
        onClick={() =>
          report(
            valid
              ? cloud
                ? 'Validated · database isolated'
                : 'Running · pods scheduled'
              : cloud
                ? 'Check the order and network boundaries.'
                : 'Pending · check the node capacity.',
          )
        }
      >
        {cloud ? 'Validate' : 'Deploy'}
      </button>
      <button
        onClick={() => {
          add([]);
          report('');
        }}
      >
        Clear
      </button>
      <p>{result}</p>
    </details>
  );
}

export function Encounter({ complete }: { complete: () => void }) {
  const [route, set] = useState(() => recall('route')[0] || 0);
  return (
    <>
      <p>A pirate cutter is trapped between the reef and a sea serpent. Your choice changes the ending.</p>
      <div className="rowboat">
        {['Signal the crew', 'Lead the serpent away'].map((label, i) => (
          <button
            key={i}
            aria-pressed={route === i + 1}
            onClick={() => {
              save('route', [i + 1]);
              set(i + 1);
              complete();
              chime(i + 1, true);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {route > 0 && (
        <p>
          {route === 1
            ? 'The cutter follows your lanterns to safety. The captain shares a hidden coordinate.'
            : 'The serpent follows your wake into deep water. The crew leaves a map at the harbor.'}{' '}
          Find the moon shell at 0 / 3 in the island cave.
        </p>
      )}
    </>
  );
}

export function Diploma() {
  const [name, set] = useState('');
  const rank =
    recall('route')[0] === 2
      ? 'Guardian of the deep'
      : recall('route')[0] === 1
        ? 'Keeper of the light'
        : 'Master navigator';
  function download() {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1024;
    const c = canvas.getContext('2d')!;
    c.fillStyle = '#061e34';
    c.fillRect(0, 0, 1600, 1024);
    c.strokeStyle = '#f1cc83';
    c.lineWidth = 4;
    c.strokeRect(42, 42, 1516, 940);
    c.strokeRect(62, 62, 1476, 900);
    c.textAlign = 'center';
    for (const [y, size, text] of [
      [188, 33, 'D A S M A T   H A N S D A     /     O D Y S S E Y'],
      [338, 78, 'Certificate of Voyage'],
      [511, 104, name.trim() || 'Guest explorer'],
      [626, 41, rank],
      [730, 33, 'Completed the Open Source Odyssey portfolio adventure'],
      [856, 31, new Date().toLocaleDateString()],
    ] as const) {
      c.fillStyle = y === 511 ? '#ffffff' : '#f6dfac';
      c.font = size + 'px Georgia';
      c.fillText(text, 800, y, 1380);
    }
    const link = document.createElement('a');
    link.href = canvas.toDataURL();
    link.download = 'Voyage.png';
    link.click();
  }
  return (
    <>
      <h3>{rank}</h3>
      <p>
        {rank === 'Guardian of the deep'
          ? 'The serpent guards the route you opened.'
          : rank === 'Keeper of the light'
            ? 'The rescued crew lights the harbor for your return.'
            : 'The last beacon lights your way home.'}
      </p>
      <input
        value={name}
        aria-label="Certificate name"
        placeholder="Explorer name"
        maxLength={48}
        onChange={(e) => set(e.target.value)}
      />
      <button onClick={download}>Download voyage certificate</button>
    </>
  );
}
