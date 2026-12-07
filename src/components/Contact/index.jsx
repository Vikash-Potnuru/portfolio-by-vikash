import { useState } from "react";
import "./index.css";
function Contact() {
  const [formData,setFormData] = useState({name:"",email:"",subject:"",message:""});
  const [error,setError] = useState("");
  function handleChange(event) {
    const {name,value} = event.target;
    setFormData({...formData,[name]:value});
  }
  function handleSubmit(event) {
    event.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setError("Please fill in all fields before submitting."); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address."); return;
    }
    setError("");
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:vikashpotnuru94@gmail.com?subject=${subject}&body=${body}`;
  }
  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading"><p className="section-kicker">HAVE A PROJECT OR OPPORTUNITY?</p><h2 className="section-title">Let's work <span>together</span></h2><p className="section-description">Have a question, opportunity or idea? Send me a message. I'd be happy to connect.</p></div>
      <div className="contact-grid">
        <div className="contact-details">
          <h3>Get in touch</h3><p>I'm open to connecting about frontend development, learning opportunities and interesting projects.</p>
          <a className="contact-detail" href="mailto:vikashpotnuru94@gmail.com"><span className="contact-detail-icon">@</span><span><small>Email</small><strong>vikashpotnuru94@gmail.com</strong></span></a>
          <a className="contact-detail" href="tel:7780556322"><span className="contact-detail-icon">⌕</span><span><small>Phone</small><strong>+91 7780556322</strong></span></a>
          <a className="contact-detail" href="https://www.linkedin.com/in/potnuru-vikash-6002ab260/" target="_blank" rel="noreferrer"><span className="contact-detail-icon">in</span><span><small>LinkedIn</small><strong>Connect with me ↗</strong></span></a>
          <a className="contact-detail" href="https://github.com/Vikash-Potnuru" target="_blank" rel="noreferrer"><span className="contact-detail-icon">⌘</span><span><small>GitHub</small><strong>View my repositories ↗</strong></span></a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Your name<input name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" /></label>
            <label>Email address<input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" /></label>
          </div>
          <label>Subject<input name="subject" value={formData.subject} onChange={handleChange} placeholder="What is this about?" /></label>
          <label>Message<textarea name="message" rows="5" value={formData.message} onChange={handleChange} placeholder="Write your message..."></textarea></label>
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="primary-button form-submit">Send message ↗</button>
          <p className="form-note">Submitting opens your default email application with your message prepared.</p>
        </form>
      </div>
    </section>
  );
}
export default Contact;
