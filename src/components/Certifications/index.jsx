import "./index.css";
function Certifications() {
  const certificates = [
    {title:"Responsive Web Design using Flexbox",issuer:"NxtWave",date:"June 2025",link:"https://certificates.ccbp.in/academy/responsive-web-design-using-flexbox?id=KOWODCHGNZ"},
    {title:"JavaScript Essentials",issuer:"NxtWave",date:"January 2024",link:"https://certificates.ccbp.in/academy/javascript-essentials?id=BJXAEAJSTN"},
    {title:"Build Your Own Static Website",issuer:"NxtWave",date:"March 2024",link:"https://certificates.ccbp.in/academy/static-website?id=CXUPTBBPLR"},
    {title:"Developer Foundations",issuer:"NxtWave",date:"June 2024",link:"https://certificates.ccbp.in/academy/developer-foundations?id=OYWGURXRDC"},
    {title:"UI/UX Participation Certificate",issuer:"NxtWave",date:"Participation",link:"https://cdn1.ccbp.in/misc/uiux_participation_cert_acad/IJTCST6TST.png"},
    {title:"Introduction to Databases",issuer:"NxtWave",date:"February 2024",link:""}
  ];
  return (
    <section className="section certifications-section" id="certifications">
      <div className="section-heading"><p className="section-kicker">LEARNING & DEVELOPMENT</p><h2 className="section-title">Certificates & <span>learning</span></h2><p className="section-description">Courses and learning milestones that have helped strengthen my development fundamentals.</p></div>
      <div className="certificates-grid">
        {certificates.map((certificate,index) => (
          <article className="certificate-card" key={certificate.title}>
            <div className="certificate-icon">✦</div>
            <div className="certificate-info"><span className="certificate-count">CERTIFICATE 0{index+1}</span><h3>{certificate.title}</h3><p>{certificate.issuer} · {certificate.date}</p></div>
            {certificate.link ? <a href={certificate.link} target="_blank" rel="noreferrer" aria-label={`View ${certificate.title}`}>↗</a> : <span className="certificate-unavailable" title="No certificate URL supplied">—</span>}
          </article>
        ))}
      </div>
    </section>
  );
}
export default Certifications;
