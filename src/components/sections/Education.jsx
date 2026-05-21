import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';

export default function Education() {
  return (
    <section className="section" id="edu">
      <div className="container">
        <SectionHeader
          kicker="Chapter V"
          title="Education"
          muggle="Formal training"
          spell="Pedigree"
        />
        <div className="cards">
          {data.education.map((e, i) => (
            <article className="edu-card" key={i}>
              <div className="edu-card__when">{e.span}</div>
              <div className="edu-card__title">{e.degree}</div>
              <div className="edu-card__sub">{e.school}</div>
              <div className="edu-card__grade">{e.grade}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
