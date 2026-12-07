import "./index.css";
function Skills() {
  const groups = [
    { title: "Programming Languages", skills: ["JavaScript","Python","SQL"] },
    { title: "Frontend Development", skills: ["React.js","HTML5","CSS3","Bootstrap","Responsive Web Design","DOM Manipulation","Flexbox"] },
    { title: "Backend Development", skills: ["Node.js"] },
    { title: "API & Web Concepts", skills: ["API Integration","REST API Concepts","Fetch API"] }
  ];
  return (
    <section className="section skills-section" id="skills">
      <div className="section-heading">
        <p className="section-kicker">WHAT I WORK WITH</p>
        <h2 className="section-title">My <span>skills</span></h2>
        <p className="section-description">Technologies and concepts I have worked with while learning and building web projects.</p>
      </div>
      <div className="skills-grid">
        {groups.map((group,index) => (
          <div className="skill-card" key={group.title}>
            <div className="skill-card-top"><span className="skill-number">0{index+1}</span><span className="skill-line"></span></div>
            <h3>{group.title}</h3>
            <div className="skill-list">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Skills;
