import "./index.css";
function Projects() {
  const projects = [
    { number:"01", name:"DotEye Post Order Tracker", description:"A responsive e-commerce post-purchase interface featuring order tracking, status management, customer support chat and dispute resolution.", tech:["React.js","JavaScript","Vite","HTML","CSS"], live:"https://doteyeordertracker.netlify.app", github:"https://github.com/Vikash-Potnuru/DotEye-Order-Tracker-React" },
    { number:"02", name:"Personal Finance Analytics Dashboard", description:"An interactive dashboard to track income, expenses, savings and spending patterns, with filtering and analytical insights.", tech:["React.js","ES6 Modules","HTML","CSS"], live:"https://vikash-potnuru.github.io/finance-dashboard/", github:"https://github.com/Vikash-Potnuru/finance-dashboard" },
    { number:"03", name:"NXT Trendz – Product Deals Search", description:"A responsive product deals interface that lets users search, sort and filter products based on price and category.", tech:["React.js","JavaScript","REST APIs","HTML","CSS"], live:"https://dealsfilter.ccbp.tech", github:"" },
    { number:"04", name:"Food Munch – Food Ordering Website", description:"A mobile-first food ordering website with menu browsing, dynamic search functionality and smooth navigation.", tech:["HTML","CSS","JavaScript","Bootstrap"], live:"https://foodmunchvikash.ccbp.tech/", github:"" }
  ];
  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading"><p className="section-kicker">SELECTED WORK</p><h2 className="section-title">Projects I've <span>built</span></h2><p className="section-description">A selection of projects where I applied my frontend development skills to build practical web experiences.</p></div>
      <div className="projects-grid">
        {projects.map(project => (
          <article className="project-card" key={project.number}>
            <div className="project-top"><span className="project-number">{project.number} / PROJECT</span><span className="project-symbol">↗</span></div>
            <h3>{project.name}</h3><p className="project-description">{project.description}</p>
            <div className="project-tech">{project.tech.map(tech => <span key={tech}>{tech}</span>)}</div>
            <div className="project-links"><a href={project.live} target="_blank" rel="noreferrer">Live preview ↗</a>{project.github && <a href={project.github} target="_blank" rel="noreferrer">Source code ↗</a>}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default Projects;
