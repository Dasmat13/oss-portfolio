import { useState } from 'react';
import {
  Check,
  X,
  ArrowRight,
  Compass,
  ChevronLeft,
  ChevronRight,
  Star,
  ShipWheel,
  Award,
} from 'lucide-react';
import { chime } from './audio';
import './crossing.css';
import { ports } from './ports';

export function Route({
  index,
  jump,
  solved,
}: {
  index: number;
  jump: (i: number) => void;
  solved: number[];
}) {
  return (
    <div className="passage">
      <button aria-label="Previous scene" onClick={() => jump(index - 1)}>
        <ChevronLeft />
      </button>
      <div className="route-line">
        {['Departure', ...ports.map((p) => p.name)].map((name, i) => (
          <button
            key={name}
            title={name}
            aria-label={name}
            aria-current={i === index ? 'step' : undefined}
            onClick={() => jump(i)}
          >
            {solved.includes(i - 1) ? <Check /> : <i />}
          </button>
        ))}
      </div>
      <button aria-label="Next scene" onClick={() => jump(index + 1)}>
        <ChevronRight />
      </button>
    </div>
  );
}
export function Story({
  id,
  open,
  board,
  resume,
  play,
  won,
}: {
  id: number;
  open: (i: number) => void;
  board: () => void;
  resume?: () => void;
  play: () => void;
  won: boolean;
}) {
  const p = ports[id];
  return (
    <section className="title story-copy" key={id} aria-live="polite">
      <small>
        0{id + 1} / 04　·　{p.name}
      </small>
      <h1>
        {p.heading[0]} <em>{p.heading[1]}</em>
      </h1>
      <p>{p.story}</p>
      <div>
        <button className="gold" onClick={() => open(p.section)}>
          {p.link}
          <ArrowRight />
        </button>
        <button onClick={play}>
          {won ? <Check /> : <Compass />}
          {won ? 'Solved' : 'Challenge'}
        </button>
      </div>
      <button className="board-here" onClick={resume ?? board}>
        <ShipWheel />
        {resume ? 'Keep sailing' : 'Board the ship at ' + p.name}
      </button>
    </section>
  );
}

export function Challenge({
  id,
  close,
  solved,
  earn,
  next,
  unlock,
}: {
  id: number;
  close: () => void;
  solved: number[];
  earn: () => void;
  next: () => void;
  unlock: () => void;
}) {
  const p = ports[id],
    won = solved.includes(id);
  const [pick, choose] = useState<number | null>(null);
  return (
    <div
      className="sheet"
      onClick={(e) => {
        if (e.currentTarget === e.target) close();
      }}
    >
      <section className="quest" role="dialog" aria-modal="true" aria-label="Island challenge">
        <header>
          <small>
            <Award /> {p.name}　·　{solved.length}/4
          </small>
          <button className="round" onClick={close} autoFocus aria-label="Close challenge">
            <X />
          </button>
        </header>
        <h2>{p.question}</h2>
        {p.options.map((s, i) => (
          <button
            key={s}
            disabled={won}
            className={'choice ' + (won && i === p.answer ? 'correct' : !won && i === pick ? 'retry' : '')}
            onClick={() => {
              choose(i);
              if (i === p.answer) {
                earn();
                chime(4, true);
              } else chime(1);
            }}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {s}
            {won && i === p.answer && <Check />}
          </button>
        ))}
        <p aria-live="polite">
          {won
            ? p.reason
            : pick === null
              ? 'Solve all four to unlock the Aurora desktop.'
              : 'Try a different answer.'}
        </p>
        {won &&
          (solved.length === 4 ? (
            <button className="gold" onClick={unlock}>
              <Star />
              Launch Aurora studio
            </button>
          ) : (
            <button className="gold" onClick={next}>
              Next challenge <ArrowRight />
            </button>
          ))}
      </section>
    </div>
  );
}
