import { useState } from 'react';
import './Contact.css'; 

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const openEmail = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    setStatus('Opening your email app…');
    window.location.href = `mailto:salma.abdelhares.2005@gmail.com?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('salma.abdelhares.2005@gmail.com');
      setStatus('Email address copied');
    } catch {
      setStatus('Email: salma.abdelhares.2005@gmail.com');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-heading">
        <span>Get in touch</span>
        <h2>Have a project in mind?</h2>
        <p>Tell me what you want to build. I'll get back to you as soon as possible.</p>
      </div>

      <div className="contact-container">
        <aside className="contact-info">
          <div>
            <span className="contact-label">Email</span>
            <a href="mailto:salma.abdelhares.2005@gmail.com">salma.abdelhares.2005@gmail.com</a>
          </div>
          <div>
            <span className="contact-label">Location</span>
            <p>Assiut, Egypt</p>
          </div>
          <div>
            <span className="contact-label">Social</span>
            <a href="https://linkedin.com/in/salma-saad-939aa0358" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
          <button className="copy-email" type="button" onClick={copyEmail}>Copy email</button>
          {status && <p className="contact-status" role="status">{status}</p>}
        </aside>

        <form className="contact-form" onSubmit={openEmail}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="6" value={formData.message} onChange={handleChange} placeholder="Tell me about your project..." required />
          </div>

          <button type="submit" className="submit-btn">Send message <span>↗</span></button>
        </form>
      </div>
    </section>
  );
};

export default Contact;