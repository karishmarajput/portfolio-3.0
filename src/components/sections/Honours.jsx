import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';
import MagicTerm from '../primitives/MagicTerm';

export default function Honours() {
  return (
    <section className="section" id="honours">
      <div className="container">
        <SectionHeader
          kicker="Chapter VI"
          title="Honours"
          muggle="Recognition and published work"
          spell="Order of Merit"
        />
        <div className="cards">
          {data.honours.map((h, i) => (
            <article className="hon-card" key={i}>
              <div className="hon-card__when">{h.when}</div>
              <div className="hon-card__title">{h.title}</div>
              <p className="hon-card__blurb">{h.blurb}</p>
              {h.link && (
                <a className="hon-card__link" href={h.link} target="_blank" rel="noreferrer">View publication →</a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
