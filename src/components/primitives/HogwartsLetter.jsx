import { useState } from 'react';

export default function HogwartsLetter({ onDismiss }) {
  const [closing, setClosing] = useState(false);

  function close(target) {
    setClosing(true);
    setTimeout(() => {
      onDismiss();
      if (target) {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 700);
  }

  return (
    <div className={'letter-overlay' + (closing ? ' letter-overlay--out' : '')}>
      <div className="scroll" role="dialog" aria-label="A letter from Karishma">
        <div className="scroll__roll scroll__roll--top" />
        <div className="scroll__body">
          <div className="scroll__seal">
            <span>KR</span>
          </div>
          <button className="scroll__skip" onClick={() => close(null)}>
            roll up ✕
          </button>

          <div className="scroll__addr">
            To the curious visitor,<br />
            wherever in the realm you may be —
          </div>
          <div className="scroll__greeting">Dear Reader,</div>
          <p>
            You've stumbled into the portfolio of <strong>Karishma Rajput</strong> —
            full-stack developer, IEEE-published researcher, and occasional
            caster of well-tested code.
          </p>
          <div className="scroll__sig">
            Karishma R.
            <small>Sender of owls, shipper of features</small>
          </div>
          <div className="scroll__actions">
            <button className="scroll__btn" onClick={() => close('#about')}>
              Meet me first
            </button>
            <button className="scroll__btn scroll__btn--solid" onClick={() => close('#quests')}>
              Show me the work
            </button>
          </div>
        </div>
        <div className="scroll__roll scroll__roll--bottom" />
      </div>
    </div>
  );
}
