import { useState, useEffect } from 'react';
import './styles/index.css';

import BackgroundLayers from './components/primitives/BackgroundLayers';
import WandCursor from './components/primitives/WandCursor';
import HogwartsLetter from './components/primitives/HogwartsLetter';
import Ornament from './components/primitives/Ornament';
import Sigil from './components/primitives/Sigil';

import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Spellbook from './components/sections/Spellbook';
import Quests from './components/sections/Quests';
import Journey from './components/sections/Journey';
import Education from './components/sections/Education';
import Honours from './components/sections/Honours';
// import Writing from './components/sections/Writing';
import OwlPost from './components/sections/OwlPost';

export default function App() {
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'phoenix');
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  useEffect(() => {
    const seen = sessionStorage.getItem('kr_letter_seen');
    if (!seen) setShowLetter(true);
  }, []);

  function dismissLetter() {
    sessionStorage.setItem('kr_letter_seen', '1');
    setShowLetter(false);
  }

  return (
    <>
      <BackgroundLayers />
      <WandCursor />

      <nav className="nav">
        <a href="#top" className="nav__logo" aria-label="Karishma Rajput — home">
          <Sigil />
        </a>
        <div className="nav__links">
          <a href="#about">About</a>
          <a href="#spellbook">Skills</a>
          <a href="#quests">Projects</a>
          <a href="#journey">Experience</a>
          <a href="#honours">Honours</a>
          <a href="#owl">Contact</a>
        </div>
      </nav>

      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <Ornament />
        <About />
        <Ornament />
        <Spellbook />
        <Ornament />
        <Quests />
        <Ornament />
        <Journey />
        <Ornament />
        <Education />
        <Ornament />
        <Honours />
        <Ornament />
        {/* <Writing /> */}
        {/* <Ornament /> */}
        <OwlPost />
      </main>

      <footer className="foot">
        <div className="foot__line">
          ✧ Crafted with quill, code &amp; caffeine · Karishma Rajput · {new Date().getFullYear()} ✧
        </div>
        <div style={{ fontFamily: 'var(--body)', fontStyle: 'italic', letterSpacing: 0, textTransform: 'none', color: 'var(--ink-faint)' }}>
          Owl always ready · send word any time.
        </div>
      </footer>

      {showLetter && <HogwartsLetter onDismiss={dismissLetter} />}
    </>
  );
}
