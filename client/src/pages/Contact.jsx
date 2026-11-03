import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import ScrollReveal from '../components/ScrollReveal';
const initialForm = {
  firstname: '',
  lastname: '',
  phone: '',
  email: '',
  message: ''
};
export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((v) => ({ ...v, [name]: value }));
    setErrorMessage('');
    setSuccessMessage('');
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.firstname ||
      !formData.lastname ||
      !formData.email ||
      !formData.message
    ) {
      setErrorMessage('Please complete the required fields.');
      return;
    }
    setIsSending(true);
    try {
      const r = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const result = await r.json().catch(() => ({}));
      if (!r.ok) {
        throw new Error(
          result.error || result.message || 'Unable to send message.'
        );
      }
      setFormData(initialForm);
      setSuccessMessage('Message sent successfully!');
    } catch (error) {
      setErrorMessage(
        error.message || 'Could not connect to the server.'
      );
    } finally {
      setIsSending(false);
    }
  };
  return (
    <section className="container page-section contact-page">
      <SectionTitle
        eyebrow="CONTACT ME"
        title={<>Have an idea?<br /><em>Let’s talk.</em></>}
        text="A web project, a technical problem, a collaboration or simply a good conversation — I’m open to it."
      />
      <div className="contact-layout">
        <ScrollReveal className="contact-info">
          <div className="contact-orb">
            <img src="/assets/jazeel-logo-contact.png" alt="Jazeel Macareena logo" />
          </div>
          <span className="eyebrow">FIND ME HERE</span>
          <h2>Let’s make something<br /><em>useful.</em></h2>
          <div className="contact-links">
            <a href="mailto:jpeterje@my.centennialcollege.ca">
              <small>Email</small>
              <span>jpeterje@my.centennialcollege.ca</span>↗
            </a>
            <a href="https://linkedin.com/in/jazeelmacareena" target="_blank" rel="noreferrer">
              <small>LinkedIn</small>
              <span>linkedin.com/in/jazeelmacareena</span>↗
            </a>
            <a href="tel:+14378797808">
              <small>Phone</small>
              <span>+1 437 879 7808</span>↗
            </a>
            <div>
              <small>Location</small>
              <span>Toronto, Ontario · Canada</span>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal className="contact-form-card" delay={100}>
          <div className="form-top">
            <span>MESSAGE</span>
            <span>ALL FIELDS WITH * REQUIRED</span>
          </div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>
                First name *
                <input name="firstname" value={formData.firstname} onChange={handleChange} placeholder="Jazeel" />
              </label>
              <label>
                Last name *
                <input name="lastname" value={formData.lastname} onChange={handleChange} placeholder="Macareena" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Contact number
                <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 ..." />
              </label>
              <label>
                Email address *
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
              </label>
            </div>
            <label>
              Message *
              <textarea name="message" value={formData.message} onChange={handleChange} rows="7" placeholder="Tell me a little about what you’re building..." />
            </label>
            {errorMessage && <p className="form-error">{errorMessage}</p>}
            {successMessage && <p className="form-success">{successMessage}</p>}
            <button className="form-submit" disabled={isSending}>
              {isSending ? 'Sending…' : 'Send message'} <span>↗</span>
            </button>
          </form>
          <small className="form-note">
            Your message is submitted to the Express API and saved in MongoDB.
          </small>
        </ScrollReveal>
      </div>
    </section>
  );
}
