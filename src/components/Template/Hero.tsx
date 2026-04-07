import Link from 'next/link';

import ThemePortrait from './ThemePortrait';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-avatar">
          <ThemePortrait width={160} height={160} priority />
        </div>

        <h1 className="hero-title">
          <span className="hero-name">Tushar Darsena</span>
        </h1>

        <p className="hero-tagline">
          CS &amp; Engineering Student at{' '}
          <a href="https://www.iiitnr.ac.in" className="hero-highlight">
            IIIT Naya Raipur
          </a>
          , building in AI, blockchain, and web development.
        </p>

        <div className="hero-chips">
          <span className="hero-chip">Blockchain Dev</span>
          <span className="hero-chip">AI Enthusiast</span>
          <span className="hero-chip">Full-Stack Web</span>
        </div>

        <div className="hero-cta">
          <Link href="/about" className="button button-primary">
            About Me
          </Link>
          <Link href="/resume" className="button button-secondary">
            View Resume
          </Link>
        </div>
      </div>

      <div className="hero-bg" aria-hidden="true">
        <div className="hero-gradient" />
      </div>
    </section>
  );
}
