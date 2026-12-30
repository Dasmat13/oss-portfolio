import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  X,
  Compass,
  ShipWheel,
  Star,
  ArrowUpRight,
  Map,
  ChevronLeft,
  Trophy,
  BookOpen,
  KeyRound,
} from 'lucide-react';
import { EDUCATION, PROFILE, KREW_PLUGINS } from '../data/portfolioData';
import { stack } from './stack';
import { merges, beacons, fleetNames, landmarks } from './ledger';
import { chime } from './audio';
import './adventure.css';

import { Navigator, Captain, Timeline, Security, Encounter, Diploma, Architect, Brief } from './Logbook';
import { recall, save } from './ledger';
const Ashore = lazy(() => import('./Ashore').then((m) => ({ default: m.Ashore })));
const names = [
  'Go Harbor',
  'Kubernetes Kingdom',
  'Cloud City',
  'Open Source Castle',
  'Odisha Island',
  'Sunken reef',
  'The outage',
  'Shipyard',
  'Captain’s journal',
  'Recruiter view',
  'Open Source Odyssey',
  'The glass grotto',
  'Security Fortress',
  'GitHub time machine',
  'Ask the Captain',
  'Beacon Island',
  'Crossing paths',
  'Final approach',
];
const badges = [
  'Toolsmith',
  'Pod medic',
  'Cloud builder',
  'Stargazer',
  'Homeward',
  'Deep diver',
  'Incident commander',
];
const prizes = [1, 0, 6, 3, 13, 2, 12];
const pages = [
  'I grew up in Odisha. This voyage starts in Rourkela and heads north to Punjab, where I studied computer science at Lovely Professional University.',
  'In a busy cluster, a stalled job leaves clues in several places. I built whystuck to follow those clues from a single command.',
  'In Kubernetes, two pods tied and the order could change. I worked on deterministic preemption ordering in PR #140999.',
  'Kubespray PR #13802 added me to the Cilium network plugin reviewer list. Now the next change I read might be someone else’s.',
];
const incident = [
  [
    'Checkout errors jumped to 70% after a release.',
    'Inspect rollout and pod events',
    'Restart every node',
    'A cluster-wide restart would interrupt healthy services.',
  ],
  [
    'New pods report ImagePullBackOff. The new image tag is missing. The previous release is compatible.',
    'Add more replicas',
    'Roll back to the healthy revision',
    'More replicas would request the same missing tag.',
  ],
  [
    'The previous version is running. How do you confirm recovery?',
    'Verify readiness and checkout error rate',
    'Close the incident immediately',
    'Running containers alone do not establish recovery.',
  ],
];
function Terminal({ win }: { win: () => void }) {
  const [input, set] = useState(''),
    [log, write] = useState('Try ls, inspect whystuck or run whystuck.');
  const run = (cmd: string) => {
    if (cmd.startsWith('run ')) {
      const n = cmd.slice(4).trim(),
        tool = KREW_PLUGINS.find((p) => p.name === n);
      if (tool) {
        write(
          '$ ' +
            cmd +
            ' · sample cluster\n' +
            (n === 'whystuck'
              ? 'job/train → workload/train → queue/gpu → Pending · requested 2 GPUs, 0 free'
              : n === 'kubecorrelate'
                ? '14:20 Node pressure → Pod eviction → Deployment rescheduling'
                : n === 'wiretrim'
                  ? 'authorization header → [REDACTED]'
                  : 'Deployment api · revision 8 → revision 9 · change detected'),
        );
        win();
        set('');
        return;
      }
    }
    const name = cmd
      .trim()
      .toLowerCase()
      .replace(/^inspect +/, '');
    const tool = KREW_PLUGINS.find((t) => t.name.toLowerCase() === name);
    write(
      '$ ' +
        cmd +
        '\n' +
        (tool
          ? tool.description + '\n' + tool.installCmd
          : name === 'ls'
            ? KREW_PLUGINS.map((t) => t.name).join('  ')
            : name === 'help'
              ? 'ls · inspect <tool> · clear'
              : name === 'clear'
                ? ''
                : 'Unknown tool. Type ls for a list.'),
    );
    if (tool) win();
    set('');
  };
  return (
    <>
      <p>Inspect a Go tool to earn its mark. This terminal simulates commands locally.</p>
      <form
        className="shellbox"
        onSubmit={(e) => {
          e.preventDefault();
          run(input);
        }}
      >
        <pre aria-live="polite">{log}</pre>
        <label>
          ${' '}
          <input
            aria-label="Command"
            value={input}
            placeholder="inspect whystuck"
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <button>Run</button>
      </form>
      <div className="rowboat">
        {KREW_PLUGINS.map((t) => (
          <button key={t.name} onClick={() => run('inspect ' + t.name)}>
            {t.name}
          </button>
        ))}
      </div>
    </>
  );
}

function Stars({ win }: { win: () => void }) {
  const [selected, select] = useState(0),
    [query, filter] = useState('');
  const item = merges[selected];
  const list = merges
    .map((p, i) => ({ p, i }))
    .filter(({ p }) =>
      (p.repo + ' #' + p.number + ' ' + p.title).toLowerCase().includes(query.toLowerCase()),
    );
  function focus(i: number) {
    select(i);
    win();
  }
  return (
    <>
      <p>Each star is a merged pull request. Select one to read its entry.</p>
      <div className="skybook">
        <i />
        {list.map(({ p, i }) => (
          <button
            key={p.url}
            aria-label={p.repo + ' #' + p.number}
            title={p.title}
            aria-pressed={selected === i}
            style={{
              left: 2 + 96 * ((i * 0.61803) % 1) + '%',
              top: 6 + 85 * ((i * 0.37271 + i * i * 0.0371) % 1) + '%',
            }}
            onClick={() => focus(i)}
          >
            ✦
          </button>
        ))}
      </div>
      <input
        aria-label="Find a merge"
        placeholder="Search by project, PR or keyword"
        value={query}
        onChange={(e) => {
          filter(e.target.value);
        }}
      />
      <div className="rowboat">
        <select
          aria-label="Merged pull requests"
          value={list.some((x) => x.i === selected) ? selected : ''}
          onChange={(e) => focus(Number(e.target.value))}
        >
          <option value="" disabled>
            {list.length} matches
          </option>
          {list.map(({ p, i }) => (
            <option key={p.url} value={i}>
              {p.repo} #{p.number}
            </option>
          ))}
        </select>
        <button
          disabled={!list.length}
          onClick={() => focus(list[(list.findIndex((x) => x.i === selected) + 1) % list.length].i)}
        >
          Next star
        </button>
      </div>
      {item && (
        <p>
          {item.repo} #{item.number} · {item.title}{' '}
          <a href={item.url} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </p>
      )}
      <div className="rowboat">
        {landmarks.map(([n, label, type]) => (
          <span key={n} className={merges.length >= n ? 'medal' : 'pending'}>
            {n} · {label} {type}
          </span>
        ))}
      </div>
    </>
  );
}

export function Odyssey({
  start,
  stage,
  close,
  read,
  won,
  earn,
  color,
  dye,
  still,
  demos,
}: {
  start: number;
  stage: (id: number) => void;
  close: () => void;
  read: (n: number) => void;
  won: number[];
  earn: (n: number) => void;
  color: number;
  dye: (n: number) => void;
  still: boolean;
  demos: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [page, turn] = useState(start),
    [step, next] = useState(0),
    [message, say] = useState(''),
    [depth, descend] = useState(0);
  const [found, find] = useState<number[]>([]);

  const [walk, explore] = useState(-1);
  const [hat, wear] = useState(() => recall('avatar')[0] || 0);
  const [extra, bonus] = useState(() => recall('extras'));
  const xp = won.length * 100 + extra.length * 50 + (recall('shell').length ? 50 : 0);
  const finish = won.length === 7 && extra.includes(12);
  function grant() {
    const v = [...new Set([...extra, page])];
    bonus(v);
    save('extras', v);
  }
  useEffect(() => {
    if (walk >= 0) {
      stage(-1);
      return;
    }
    stage(page);
  }, [walk, page, stage]);
  const done = won.includes(page);
  useEffect(() => {
    const d = modal.current!;
    d.showModal();
    return () => d.close();
  }, []);
  function go(n: number) {
    explore(-1);
    turn(n);
    next(0);
    say('');
    descend(0);
    find([]);
    chime(n);
    modal.current?.scrollTo(0, 0);
  }
  function win() {
    if (!done) {
      earn(page);
      chime(page, true);
    }
  }
  function choice(i: number) {
    if (i !== [0, 1, 0][step]) {
      say(incident[step][3]);
      return;
    }
    say('');
    if (step === 2) win();
    else next(step + 1);
  }
  const missing = [0, 1, 2, 3, 4, 5].filter((n) => !won.includes(n));
  const nodes = ['API · Ready', 'Jobs · Pending', 'Store · Ready'];
  const home = page === 10;
  return (
    <dialog
      ref={modal}
      aria-label={names[page]}
      className={'adventure area' + page + (still ? ' calm' : '')}
      onCancel={(e) => {
        e.preventDefault();
        if (walk >= 0) explore(-1);
        else close();
      }}
    >
      {walk >= 0 ? (
        <Suspense fallback={<p>Approaching shore…</p>}>
          <Ashore
            key={walk}
            id={walk}
            hat={hat}
            back={() => go(10)}
            mission={() => go(walk === 5 ? 15 : walk)}
            still={still}
          />
        </Suspense>
      ) : (
        <>
          <div className="vista" key={page} aria-hidden="true" />
          <header>
            <button onClick={home ? close : () => go(10)}>
              <ChevronLeft />
              {home ? 'Return' : 'Atlas'}
            </button>
            <small>
              Lv {1 + Math.floor(xp / 200)} · {xp} XP · {won.length}/7
            </small>
            <button aria-label="Close Odyssey" onClick={close}>
              <X />
            </button>
          </header>
          <article key={page}>
            <small>
              {home
                ? 'Dasmat Hansda　 /　 India'
                : page < 7
                  ? 'Expedition　 /　 0' + (page + 1)
                  : 'Dasmat Hansda'}
            </small>
            <h2>{names[page]}</h2>
            {page < 5 && <button onClick={() => explore(page)}>Walk ashore →</button>}
            {page === 12 && <Security complete={grant} />}
            {page === 13 && <Timeline />}
            {page === 14 && <Captain />}
            {page === 16 && <Encounter complete={grant} />}
            {page === 15 && finish && (
              <section className="arrival-final">
                <h3>Dasmat Hansda</h3>
                <p>From Odisha to the Kubernetes ecosystem. The journey has only just begun.</p>
                <div className="rowboat">
                  <button onClick={() => explore(5)}>Enter lab</button>
                  <button onClick={() => read(3)}>Credentials</button>
                  <button onClick={() => read(2)}>Projects</button>
                </div>
                <Diploma />
                <div className="rowboat">
                  <a href={'mailto:' + PROFILE.email}>Hire me</a>
                  <a href={PROFILE.resumeUrl} download="Dasmat-Hansda.pdf">
                    Download résumé
                  </a>
                  <button onClick={() => go(10)}>Continue exploring</button>
                </div>
              </section>
            )}
            {page === 15 && !finish && (
              <>
                <p>
                  Collect the seven badges and resolve the alert at Security Fortress to raise Beacon Island.
                </p>
                <button onClick={() => go(won.length === 7 ? 12 : 10)}>Continue</button>
              </>
            )}

            {home && (
              <>
                <p>
                  Choose a mission or walk ashore. Earn seven badges and secure the fortress to raise Beacon
                  Island.
                </p>
                <div className="rowboat">
                  <button onClick={() => explore(0)}>Walk ashore</button>
                  <button onClick={() => go(14)}>Ask the Captain</button>
                  <button onClick={() => go(15)}>{finish ? 'Enter Beacon Island' : 'Final island ◇'}</button>
                </div>
                <div className="atlas-buttons">
                  {names.slice(0, 7).map((label, i) => (
                    <button key={label} onClick={() => go(i)}>
                      <b>{won.includes(i) ? '✓' : '0' + (i + 1)}</b>
                      {label}
                      {i === 6 && missing.length > 0 ? <KeyRound /> : <ArrowUpRight />}
                    </button>
                  ))}
                </div>
                <div className="rowboat">
                  <button onClick={() => go(7)}>
                    <ShipWheel />
                    Shipyard
                  </button>
                  <button onClick={() => go(8)}>
                    <BookOpen />
                    Journal
                  </button>
                  <button onClick={() => go(9)}>Recruiter view</button>
                  <button onClick={() => go(12)}>Security Fortress {extra.includes(12) ? '✓' : ''}</button>
                  <button onClick={() => go(13)}>Time machine</button>
                  <button onClick={() => go(16)}>Pirate encounter</button>
                  <button onClick={demos}>Engineering demos</button>
                </div>
              </>
            )}
            {page === 0 && <Terminal win={win} />}
            {page === 1 && (
              <>
                <p>
                  Inspect the three towers. Restore the pending workload without disrupting the healthy pods.
                </p>
                <div className="towers">
                  {nodes.map((label, i) => (
                    <button
                      key={label}
                      aria-pressed={step === i + 1}
                      onClick={() => {
                        next(i + 1);
                        say('');
                      }}
                    >
                      <span className="pod-stack">
                        <i />
                        <i />
                        <i />
                      </span>
                      <img src={stack[0].src} alt="" />
                      {i === 1 && done ? 'Jobs · Ready' : label}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <p>
                    {step !== 2 || done
                      ? 'Ready · All checks passing'
                      : 'Pending · No node has 2 free CPUs. Each node has 1 CPU available. The job needs both CPUs.'}
                  </p>
                )}
                {step === 2 && !done && (
                  <div className="rowboat">
                    <button onClick={() => say('The same CPU request would still be pending.')}>
                      Restart the pod
                    </button>
                    <button onClick={win}>Add a node with 2 free CPUs</button>
                  </div>
                )}
              </>
            )}
            {page === 2 && (
              <>
                <p>
                  Connect each floating platform to its role.{' '}
                  {done
                    ? 'All three platforms are connected.'
                    : 'Select ' +
                      ['the infrastructure-as-code tool', 'Microsoft’s cloud', 'Amazon’s cloud'][step] +
                      '.'}
                </p>
                <div className="towers">
                  {[7, 6, 8].map((n) => (
                    <button
                      key={n}
                      onClick={() => {
                        if (done) return;
                        if (n !== [8, 6, 7][step]) return say('Try another platform.');
                        say('');
                        if (step === 2) win();
                        else next(step + 1);
                      }}
                    >
                      <img src={stack[n].src} alt="" />
                      {stack[n].name}
                    </button>
                  ))}
                </div>
              </>
            )}
            {(page === 1 || page === 2) && <Architect key={page} cloud={page === 2} />}
            {page === 3 && <Stars win={win} />}
            {(page === 4 || page === 8) && (
              <>
                {page === 8 && <Navigator hat={hat} />}
                <div className="journal" key={step}>
                  <small>Log entry　0{step + 1} / 04</small>
                  <p>{pages[step]}</p>
                  <em>Dasmat Hansda</em>
                </div>
                <div className="rowboat">
                  <button disabled={!step} onClick={() => next(step - 1)}>
                    Previous
                  </button>
                  {step < 3 ? (
                    <button
                      onClick={() => {
                        next(step + 1);
                        if (step === 2) {
                          earn(4);
                          chime(4, true);
                        }
                      }}
                    >
                      Turn page →
                    </button>
                  ) : (
                    <button onClick={() => read(0)}>Full profile</button>
                  )}
                </div>
                {page === 8 && (
                  <>
                    <p>
                      {merges.length} stars · {fleetNames.length} repository ships · {beacons.length}{' '}
                      landmarks
                    </p>
                    <div className="rowboat">
                      {badges.map((name, i) => (
                        <span key={name} className={won.includes(i) ? 'medal' : 'pending'}>
                          {name}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
            {page === 5 && (
              <>
                <p>
                  Follow the glowing jellyfish. Collect three lights at different depths to reveal a hidden
                  wreck.
                </p>
                {done && <button onClick={() => go(11)}>Enter the hidden grotto →</button>}
                <div className="abyss" style={{ backgroundPositionY: depth + '%' }}>
                  {depth < 3 ? (
                    [0, 1, 2].map((i) => (
                      <button
                        className="jelly"
                        aria-label={'Collect light ' + (i + 1)}
                        key={i}
                        disabled={found.includes(i)}
                        style={{ left: [18, 49, 78][i] + '%', top: 24 + ((depth * 28 + i * 22) % 56) + '%' }}
                        onClick={() => {
                          find([...found, i]);
                          descend(depth + 1);
                          chime(i);
                        }}
                      >
                        <i />
                        <i />
                        <i />
                      </button>
                    ))
                  ) : (
                    <button className="wreck" onClick={win}>
                      {done ? 'Treasure recovered' : 'Open hidden chest'}
                    </button>
                  )}
                  <small>
                    {depth * 40} m　·　{depth}/3
                  </small>
                </div>
              </>
            )}
            {page === 6 &&
              (missing.length ? (
                <>
                  <p>Collect the remaining marks before the final incident.</p>
                  <div className="rowboat">
                    {missing.map((n) => (
                      <button key={n} onClick={() => go(n)}>
                        {names[n]}
                      </button>
                    ))}
                  </div>
                </>
              ) : done ? (
                <p>
                  Checkout is healthy. You isolated the failed rollout, restored service and verified
                  recovery.
                </p>
              ) : (
                <>
                  <small>Simulated production incident　 {step + 1} / 3</small>
                  <progress value={step + 1} max="3" />
                  <p>{incident[step][0]}</p>
                  <div className="rowboat">
                    {[0, 1].map((i) => (
                      <button key={i} onClick={() => choice(i)}>
                        {incident[step][i + 1]}
                      </button>
                    ))}
                  </div>
                </>
              ))}
            {page === 11 && (
              <>
                <div className="grotto">
                  {Array.from({ length: 15 }, (_, i) => (
                    <i key={i} style={{ left: ((i * 43) % 94) + '%', animationDelay: -i * 0.59 + 's' }} />
                  ))}
                </div>
                <p>A secret cove beneath the reef. The wreck held a pearl sail for your ship.</p>
                <button
                  onClick={() => {
                    dye(4);
                    close();
                  }}
                >
                  Raise the pearl sail
                </button>
              </>
            )}
            {page === 7 && (
              <>
                <p>
                  Choose your mainsail. Your colors and progress stay in this browser when storage is
                  available.
                </p>
                <div className="rowboat">
                  {['Vermilion', 'Lagoon', 'Gold', 'Amethyst', ...(won.includes(5) ? ['Pearl'] : [])].map(
                    (label, i) => (
                      <button key={i} aria-pressed={color === i} onClick={() => dye(i)}>
                        <b
                          style={{ background: ['#ff4622', '#00a8ac', '#fac84b', '#9f73ff', '#fff9d9'][i] }}
                        />
                        {label}
                      </button>
                    ),
                  )}
                </div>
                <Navigator hat={hat} />
                <p>
                  Navigator insignia ·{' '}
                  {xp >= 200 ? 'Fast rig unlocked · +35% sailing speed' : 'Earn 200 XP for faster sailing'}
                </p>
                <div className="rowboat">
                  {['Anchor', 'Star', 'Diamond'].map((n, i) => (
                    <button
                      key={n}
                      aria-pressed={hat === i}
                      onClick={() => {
                        wear(i);
                        save('avatar', [i]);
                      }}
                    >
                      {['⚓', '✦', '◆'][i]} {n}
                    </button>
                  ))}
                </div>
                <p>Collected marks</p>
                <div className="rowboat">
                  {prizes.map((id, i) => (
                    <button key={id} onClick={() => go(i)}>
                      {won.includes(i) ? <img src={stack[id].src} alt="" /> : <KeyRound />}
                      {stack[id].name}
                    </button>
                  ))}
                </div>
                <button onClick={close}>Return to voyage</button>
              </>
            )}
            {page === 9 && (
              <>
                <Brief />
                <h3>
                  {PROFILE.name} · {PROFILE.title}
                </h3>
                <p>{PROFILE.bio}</p>
                <p>
                  {EDUCATION.degree} · {EDUCATION.school} · {EDUCATION.period}
                </p>
                <p>
                  {merges.length} merged pull requests across {new Set(merges.map((p) => p.repo)).size}{' '}
                  repositories.
                </p>
                <div className="rowboat">
                  <a href={PROFILE.resumeUrl} download="Dasmat-Hansda.pdf">
                    Download résumé ↓
                  </a>
                  <a href={'mailto:' + PROFILE.email}>Email</a>
                  <a href={PROFILE.github} target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                </div>
                <div className="atlas-buttons">
                  {[
                    'Profile',
                    'CLI tools',
                    'Projects',
                    'Certifications',
                    'Contact',
                    'Tech stack',
                    'Pull requests',
                    'Open source',
                  ].map((label, i) => (
                    <button key={label} onClick={() => read(i)}>
                      {label}
                      <ArrowUpRight />
                    </button>
                  ))}
                </div>
              </>
            )}
            {page === 12 && extra.includes(12) && <button onClick={() => go(15)}>Beacon Island →</button>}
            {message && <p role="status">{message}</p>}
            {done && page < 7 && (
              <div className="reward">
                <img src={stack[prizes[page]].src} alt={stack[prizes[page]].name} />
                <Trophy /> {badges[page]}{' '}
                <button onClick={() => go(missing[0] ?? (page === 6 ? (finish ? 15 : 12) : 6))}>
                  {page === 6 ? (finish ? 'Beacon Island' : 'Security Fortress') : 'Next mission'} →
                </button>
              </div>
            )}
            {page < 5 && (
              <button className="source-link" onClick={() => read([1, 6, 3, 7, 0][page])}>
                <Compass />
                View my work <ArrowUpRight />
              </button>
            )}
          </article>
          <footer>
            <button onClick={() => go(10)}>
              <Map />
              Atlas
            </button>
            <button onClick={() => go(3)}>
              <Star />
              {merges.length} stars
            </button>
            <button onClick={() => go(8)}>
              <BookOpen />
              Journal
            </button>
          </footer>
        </>
      )}
    </dialog>
  );
}
