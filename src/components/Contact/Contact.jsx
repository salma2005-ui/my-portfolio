import { useState } from 'react';
import './Contact.css'; 

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        
        {/* الجانب الأيسر: معلومات الاتصال الخاصة بكِ */}
        <div className="contact-info">
          <h2>Let's Connect</h2>
          <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.</p>
          
          <div className="info-links">
            {/* تم وضع إيميلك وتعديله ليبدأ بـ mailto ليفتح برنامج الإيميل فورًا عند الضغط عليه */}
            <a href="mailto:salma.abdelhares.2005@gmail.com" className="info-item">
              <span className="icon">✉</span> salma.abdelhares.2005@gmail.com
            </a>
            
            {/* تم وضع رابط حساب الـ LinkedIn الخاص بكِ الموضح في الصورة */}
            <a href="https://linkedin.com/in/salma-saad-939aa0358" target="_blank" rel="noopener noreferrer" className="info-item">
              <span className="icon">💼</span> LinkedIn Profile
            </a>
          </div>
        </div>

        {/* الجانب الأيمن: نموذج المراسلة */}
        <div className="contact-form-wrapper">
          {isSubmitted ? (
            <div className="success-message">
              <h3>Thank you!</h3>
              <p>Your message has been sent successfully. I'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@mail.com" 
                  required 
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hi, let's work together!" 
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};

export default Contact;