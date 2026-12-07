import { VerticalTimeline, VerticalTimelineElement } from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import "./index.css";

function Education() {
  const education = [
    { year: "2022 - 2025", course: "Bachelor of Science - Computer Science", institution: "HPN Degree College", result: "CGPA: 7.2" },
    { year: "2019 - 2021", course: "Class XII", institution: "Sri Chaitanya Junior College", result: "954 / 1000" },
    { year: "2019", course: "Class X", institution: "Ravindra Bharathi School", result: "CGPA: 10.0" }
  ];
  return (
    <section className="section education-section" id="education">
      <div className="section-heading"><p className="section-kicker">MY ACADEMIC BACKGROUND</p><h2 className="section-title">Education <span>journey</span></h2></div>
      <VerticalTimeline lineColor="#393034">
        {education.map(item => (
          <VerticalTimelineElement key={item.institution}
            contentStyle={{background:"#171719",color:"#f5f5f5",border:"1px solid rgba(255,255,255,.09)",boxShadow:"none"}}
            contentArrowStyle={{borderRight:"7px solid #171719"}}
            date={item.year}
            iconStyle={{background:"#ff7a24",color:"#17110d",boxShadow:"0 0 0 4px #0b0b0d, 0 0 0 5px rgba(255,122,36,.35)"}}
            icon={<span className="education-icon">✦</span>}>
            <h3 className="vertical-timeline-element-title">{item.course}</h3>
            <h4 className="vertical-timeline-element-subtitle">{item.institution}</h4>
            <p className="education-result">{item.result}</p>
          </VerticalTimelineElement>
        ))}
      </VerticalTimeline>
    </section>
  );
}
export default Education;
