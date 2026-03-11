import './Section.css'
import './Contact.css'

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <h2 className="section-title">Get in Touch</h2>
      <p className="section-body">
        I’m always open to connecting about debate, advocacy, environmental work, or opportunities to collaborate. 
        Reach out via email or LinkedIn.
      </p>
      <div className="contact-links">
        <a href="mailto:your.email@example.com" className="contact-link">Email</a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="contact-link">LinkedIn</a>
      </div>
      <p className="contact-note">
        The Woodlands, TX
      </p>
    </section>
  )
}
