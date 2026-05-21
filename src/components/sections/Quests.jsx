import { useState } from 'react';
import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';
import MagicTerm from '../primitives/MagicTerm';
import Glyphs from '../primitives/Glyphs';

const iconMap = {
  vault: Glyphs.vault,
  shield: Glyphs.shield,
  maze: Glyphs.maze,
  potion: Glyphs.potion,
};

function FrogCards({ quests }) {
  const [flipped, setFlipped] = useState(new Set());

  function toggle(id) {
    const next = new Set(flipped);
    next.has(id) ? next.delete(id) : next.add(id);
    setFlipped(next);
  }

  return (
    <>
      <div className="frog-hint">
        Project Cards — hover or tap any card to read the story behind the project.
      </div>
      <div className="frog-grid">
        {quests.map((q, i) => {
          const isFlipped = flipped.has(q.id);
          return (
            <div
              key={q.id}
              className={'frog' + (isFlipped ? ' is-flipped' : '')}
              onClick={() => toggle(q.id)}
            >
              <div className="frog__inner">
                {/* FRONT */}
                <div className="frog__face frog__face--front">
                  <div className="frog__no">№ {String(i + 1).padStart(2, '0')}</div>
                  <div className="frog__portrait">
                    <div className="frog__halo" />
                    <div className="frog__glyph">
                      {iconMap[q.icon] || Glyphs.vault}
                    </div>
                  </div>
                  <div className="frog__name">{q.name}</div>
                  <div className="frog__muggle">{q.muggle}</div>
                  <div className="frog__role">{q.role}</div>
                  <div className="frog__year">{q.year}</div>
                  <div className="frog__flip-hint">flip for the story ↻</div>
                </div>
                {/* BACK */}
                <div className="frog__face frog__face--back">
                  <div className="frog__back__name">{q.name}</div>
                  <div className="frog__back__section">
                    <div className="frog__back__lbl">The Problem</div>
                    <p>{q.problem}</p>
                  </div>
                  <div className="frog__back__section">
                    <div className="frog__back__lbl">What I Built</div>
                    <p>{q.did}</p>
                  </div>
                  <div className="frog__back__section">
                    <div className="frog__back__lbl">Impact</div>
                    <div className="frog__back__impact">
                      {q.impact.map((x) => (
                        <span key={x}>✦ {x}</span>
                      ))}
                    </div>
                  </div>
                  <div className="frog__back__stack">
                    {q.stack.map((s) => (
                      <span className="spell-pill" key={s}>{s}</span>
                    ))}
                  </div>
                  {q.repo && (
                    <a
                      className="frog__back__cta"
                      href={q.repo}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View source on GitHub →
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function QuestList({ quests }) {
  return (
    <div className="quest-list">
      {quests.map((q, i) => (
        <article className="quest-card" key={q.id}>
          <div className="quest-card__head">
            <div>
              <div className="quest-card__name">{q.name}</div>
              <div className="quest-card__role">{q.role} · {q.year}</div>
            </div>
            <div className="quest-card__no">#{String(i + 1).padStart(2, '0')}</div>
          </div>
          <div className="quest-card__muggle">{q.muggle}</div>
          <p className="quest-card__blurb">{q.blurb}</p>
          <div className="quest-card__impact">
            {q.impact.map((x) => (
              <span key={x}>✦ {x}</span>
            ))}
          </div>
          <div className="frog__back__stack" style={{ marginTop: 12 }}>
            {q.stack.map((s) => (
              <span className="spell-pill" key={s}>{s}</span>
            ))}
          </div>
          {q.repo && (
            <a
              href={q.repo}
              target="_blank"
              rel="noreferrer"
              style={{
                marginTop: 14,
                display: 'inline-block',
                fontFamily: 'var(--display)',
                fontSize: 14,
                letterSpacing: '.22em',
                textTransform: 'uppercase',
              }}
            >
              View on GitHub →
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

export default function Quests() {
  const [view, setView] = useState('cards');

  return (
    <section className="section quests" id="quests">
      <div className="container">
        <SectionHeader
          kicker="Chapter III"
          title="Projects"
          muggle="Shipped projects — flip a card to read the story"
          spell="Quests"
        />
        <div className="quests__toggle" role="tablist">
          <button
            className={view === 'cards' ? 'is-on' : ''}
            onClick={() => setView('cards')}
            role="tab"
          >
            Cards
          </button>
          <button
            className={view === 'list' ? 'is-on' : ''}
            onClick={() => setView('list')}
            role="tab"
          >
            List
          </button>
        </div>

        {view === 'cards' && <FrogCards quests={data.quests} />}
        {view === 'list' && <QuestList quests={data.quests} />}
      </div>
    </section>
  );
}
