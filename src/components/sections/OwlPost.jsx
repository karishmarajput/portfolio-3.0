import { useState } from 'react';
import data from '../../data.json';
import SectionHeader from '../primitives/SectionHeader';
import MagicTerm from '../primitives/MagicTerm';
import Glyphs from '../primitives/Glyphs';

export default function OwlPost() {
  const [form, setForm] = useState({ name: '', msg: '' });

  function submit(e) {
    e.preventDefault();
    const subject = `Message from ${form.name || 'a visitor'} — portfolio`;
    window.location.href =
      `mailto:${data.email}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(form.msg)}`;
  }

  return (
    <section className="section" id="owl">
      <div className="container">
        <SectionHeader
          kicker="Chapter VIII"
          title="Contact"
          muggle="The fastest ways to reach me"
          spell="Owl Post"
        />
        <div className="owl">
          <div className="owl__side">
            <p>
              Currently shipping at Hezky Tech in Mumbai. Open to freelance
              builds, collaborations, and conversations about clean
              architecture, performance, or building things that scale.
            </p>
            <p>The fastest way to reach me is email — I usually reply within a day.</p>
            <div className="owl__links">
              <a className="owl__link" href={`mailto:${data.email}`}>
                {Glyphs.mail}
                <span>{data.email}</span>
                <span className="owl__link__meta">Email</span>
              </a>
              <a className="owl__link" href={data.github} target="_blank" rel="noreferrer">
                {Glyphs.github}
                <span>karishmarajput</span>
                <span className="owl__link__meta">GitHub</span>
              </a>
              <a className="owl__link" href={data.linkedin} target="_blank" rel="noreferrer">
                {Glyphs.linkedin}
                <span>karishma-rajput</span>
                <span className="owl__link__meta">LinkedIn</span>
              </a>
              <a className="owl__link" href="/karishma-rajput-cv.pdf" download>
                {Glyphs.download}
                <span>
                  Download CV (PDF)
                </span>
                <span className="owl__link__meta">PDF · CV</span>
              </a>
            </div>
          </div>
          <form className="form" onSubmit={submit}>
            <div className="form__row">
              <label htmlFor="n">Your name</label>
              <input
                id="n"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form__row">
              <label htmlFor="m">Your message</label>
              <textarea
                id="m"
                rows={5}
                required
                value={form.msg}
                onChange={(e) => setForm({ ...form, msg: e.target.value })}
              />
            </div>
            <div className="form__hint">
              Opens your email app with the message ready to send to{' '}
              <a href={`mailto:${data.email}`}>{data.email}</a>.
            </div>
            <button className="btn btn--solid" type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
