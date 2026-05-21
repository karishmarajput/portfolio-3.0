import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeader
          kicker="Chapter I"
          title={<>About <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>me</em></>}
          muggle="Who I am and how I work"
          spell="~ The Witch Behind the Wand ~"
        />
        <div className="about-block">
          <div className="about-block__lead">
            <p>{data.about}</p>
            <p>
              I've worked across <strong>pharma telemetry</strong>,{' '}
              <strong>industrial heat-tracing software</strong>, and{' '}
              <strong>blockchain certificate platforms</strong>. I care about
              clean architecture, end-to-end ownership, and writing the tests
              I'd want to inherit.
            </p>
          </div>
          <div className="about-block__stats">
            {data.stats.map((s, i) => (
              <div className="about-stat" key={i}>
                <div className="about-stat__n">{s.n}</div>
                <div className="about-stat__l">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
