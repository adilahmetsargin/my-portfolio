import "./../styles/hero.css";

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-inner container">
        <div className="hero-copy">
          <h1 className="name">Adil Ahmet Sargin</h1>
          <p className="tag">
            Frontend Developer — React.js &amp; React Native
          </p>
          <p className="lead">
            I build clean, accessible interfaces and reliable user experiences.
            Currently focused on small product MVPs and mobile-first web apps.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-avatar" aria-hidden>
          <div className="avatar-box">AAS</div>
        </div>
      </div>
    </header>
  );
}
