import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';
import MagicTerm from '../primitives/MagicTerm';

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <SectionHeader
          kicker="Chapter IV"
          title="Experience"
          muggle="Where I've worked, what I shipped"
          spell="Journey"
        />
        <ol className="journey">
          {data.journey.map((j, i) => (
            <li className="journey__item" key={i}>
              <div className="journey__year">{j.year}</div>
              <div className="journey__role">{j.role}</div>
              <div className="journey__org">
                {j.org}
                <span title={j.house}>{j.house}</span>
              </div>
              <ul className="journey__points">
                {j.points.map((p, k) => (
                  <li key={k}>{p}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
