import data from '../../data.json';
import MagicTerm from '../primitives/MagicTerm';
import Glyphs from '../primitives/Glyphs';


export default function Hero() {
  return (
    <section className="hero" id="top">
      <img src="/harry-potter.png" alt="" aria-hidden="true" className="hero__wizard" />
      <div className="container">
        <div className="hero__inner">
          <div className="hero__sigil">{Glyphs.sigil}</div>
          <div className="hero__kicker">
            The Order of Code
          </div>
          <h1 className="hero__name">
            <span>Karishma</span>
            <span>Rajput</span>
          </h1>
          <div className="hero__title">{data.title}</div>
          <p className="hero__tag">{data.tagline}</p>
          <div className="hero__ctas">
            <a className="btn btn--solid" href="#quests">View My Work</a>
            <a className="btn" href="#owl">Get in Touch</a>
          </div>
          <div className="hero__meta">
            <span>📍 {data.location}</span>
            <span className="hero__meta__dot" />
            <a href={data.github} target="_blank" rel="noreferrer">GitHub</a>
            <span className="hero__meta__dot" />
            <a href={data.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="hero__scroll">Scroll</div>
    </section>
  );
}
