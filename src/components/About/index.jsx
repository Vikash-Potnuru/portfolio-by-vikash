import "./index.css";
function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p className="section-kicker">A LITTLE INTRODUCTION</p>
        <h2 className="section-title">About <span>me</span></h2>
      </div>
      <div className="about-grid">
        <div className="about-mark">{"<"}<span>VK</span>{"/>"}</div>
        <div className="about-content">
          <h3>Turning ideas into clean, thoughtful web experiences.</h3>
          <p>I'm Vikash Potnuru, a motivated Frontend Developer with a Bachelor's degree in Computer Science. I enjoy building responsive interfaces and creating web experiences that are simple to use and visually clear.</p>
          <p>My core interests include React.js, JavaScript, UI development and API integration. I continuously work on improving my problem-solving skills and writing readable, maintainable code. I'm looking forward to contributing to real-world web applications while growing as a developer.</p>
          <div className="about-tags"><span>Frontend Development</span><span>Responsive UI</span><span>React.js</span><span>Continuous Learning</span></div>
        </div>
      </div>
    </section>
  );
}
export default About;
