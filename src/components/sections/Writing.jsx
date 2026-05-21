import { useState, useEffect } from 'react';
import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';
import MagicTerm from '../primitives/MagicTerm';

function WritingModal({ entry, onClose }) {
  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal__sheet"
        role="dialog"
        aria-label={entry.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal__x" onClick={onClose} aria-label="Close">✕</button>
        <div className="modal__meta">
          <span className="modal__tag">{entry.tag}</span>
          <span className="modal__pill">{entry.status}</span>
          <span>{entry.mins} min read · draft</span>
        </div>
        <h3 className="modal__title">{entry.title}</h3>
        <div className="modal__body">
          {entry.excerpt.map((p, i) => {
            if (typeof p === 'string' && p.startsWith('## ')) {
              return <h4 key={i} className="modal__h">{p.slice(3)}</h4>;
            }
            return <p key={i}>{p}</p>;
          })}
        </div>
        <div className="modal__cta">
          <button className="btn btn--ghost" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default function Writing() {
  const [openIdx, setOpenIdx] = useState(null);
  const open = openIdx !== null ? data.writing[openIdx] : null;

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => e.key === 'Escape' && setOpenIdx(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [openIdx]);

  return (
    <section className="section" id="writing">
      <div className="container">
        <SectionHeader
          kicker="Chapter VII"
          title="Blog"
          muggle="Long-form writing — drafts visible, full essays on the way"
          spell="The Restricted Section"
        />
        <div className="writing">
          {data.writing.map((w, i) => (
            <article
              className="write-card"
              key={i}
              onClick={() => setOpenIdx(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setOpenIdx(i)}
            >
              <div className="write-card__meta">
                <span>{w.tag}</span>
                <span>{w.mins} min read</span>
              </div>
              <div className="write-card__title">{w.title}</div>
              <p className="write-card__teaser">{w.teaser}</p>
              <div className="write-card__foot">
                <span className="write-card__pill">{w.status}</span>
                <span className="write-card__more">Read draft →</span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {open && <WritingModal entry={open} onClose={() => setOpenIdx(null)} />}
    </section>
  );
}
