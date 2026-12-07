import "./index.css";

function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-glow"></div>
      <div className="home-content">
        <div className="home-copy">
          <p className="home-kicker"><span></span> OPEN TO OPPORTUNITIES</p>
          <h1>Hi, I'm <span>Vikash</span><br />Potnuru.</h1>
          <h2>Frontend Developer</h2>
          <p className="home-description">
            I build responsive, interactive and user-friendly web experiences
            with a focus on clean design and maintainable code.
          </p>
          <div className="home-actions">
            <a className="primary-button" href="#projects">Explore my work <span>↗</span></a>
            <a className="text-button" href="/resume.pdf" download>Download resume <span>↓</span></a>
          </div>
          <div className="home-socials">
            <a href="https://www.linkedin.com/in/potnuru-vikash-6002ab260/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/Vikash-Potnuru" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="mailto:vikashpotnuru94@gmail.com">Email ↗</a>
          </div>
        </div>
        <div className="home-image-wrap">
          <div className="image-outline"></div>
          <img src="/profile.png" alt="Portrait of Vikash Potnuru" className="profile-image" />
          <div className="image-label"><span className="label-dot"></span><div><strong>Vikash Potnuru</strong><small>Frontend Developer</small></div></div>
          <div className="image-decoration">{"</>"}</div>
        </div>
      </div>
      <a href="#about" className="scroll-indicator">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
  );
}
export default Home;
