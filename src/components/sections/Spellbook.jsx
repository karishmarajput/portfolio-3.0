import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';
import MagicTerm from '../primitives/MagicTerm';
import Glyphs from '../primitives/Glyphs';

const iconMap = {
  'Frontend': Glyphs.charms,
  'Backend': Glyphs.conjuring,
  'Databases & Data': Glyphs.divination,
  'Cloud & DevOps': Glyphs.apparition,
  'Testing & QA': Glyphs.defence,
  'Languages': Glyphs.runes,
};

export default function Spellbook() {
  return (
    <section className="section" id="spellbook">
      <div className="container">
        <SectionHeader
          kicker="Chapter II"
          title="Skills"
          spell="Spellbook"
          muggle="The frameworks, languages and tools I work with"
        />
        <div className="spellbook">
          {data.spellbook.map((cat) => (
            <article className="spell-card" key={cat.tier}>
              <div className="spell-card__frame">
                <div className="spell-card__portrait">
                  <span className="spell-card__eye spell-card__eye--l" />
                  <span className="spell-card__eye spell-card__eye--r" />
                  {iconMap[cat.tier] || Glyphs.charms}
                </div>
                <div>
                  <div className="spell-card__title">{cat.tier}</div>
                  <div className="spell-card__muggle">{cat.muggle}</div>
                </div>
              </div>
              <div className="spell-list">
                {cat.spells.map((s) => (
                  <span className="spell-pill" key={s}>{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
