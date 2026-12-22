import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { useToast } from '../components/Toast';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { contactApi } from '../services/api';

const INITIAL_FORM = { fullName: '', email: '', subject: '', message: '' };
const emailRegex = /^\S+@\S+\.\S+$/;

const ContactSection = () => {
  const { personalInfo } = usePortfolioData();
  const { showToast } = useToast();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const infoItems = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    personalInfo.phone && {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: personalInfo.linkedin.replace(/^https?:\/\//, ''),
      href: personalInfo.linkedin,
      external: true,
    },
    {
      icon: Github,
      label: 'GitHub',
      value: personalInfo.github.replace(/^https?:\/\//, ''),
      href: personalInfo.github,
      external: true,
    },
    { icon: MapPin, label: 'Location', value: personalInfo.location },
  ].filter(Boolean);

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name (at least 2 characters).';
    if (!emailRegex.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject (at least 3 characters).';
    if (form.message.trim().length < 10) next.message = 'Please write a message of at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (feedback) setFeedback(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return showToast('Please fix the highlighted form fields.', 'error');

    setSubmitting(true);
    setFeedback(null);
    try {
      const response = await contactApi.submit({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      const message = response.data?.message || 'Your message has been sent successfully!';
      setFeedback({ type: 'success', text: message });
      showToast(message, 'success');
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors);
      const errMessage = err.response?.data?.message || 'Could not send your message right now.';
      setFeedback({ type: 'error', text: errMessage });
      showToast(errMessage, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact__grid">
          <div>
            <SectionHeader
              eyebrow="Get In Touch"
              title="Let's connect &"
              accentWord="collaborate"
              subtitle="Whether you're reaching out about a web, full stack, or MERN internship, a project collaboration, or just to say hello, I'd be glad to hear from you."
            />

            <div className="contact__info-list">
              {infoItems.map(({ icon: Icon, label, value, href, external }) => {
                const Tag = href ? 'a' : 'div';
                const props = href
                  ? { href, ...(external && { target: '_blank', rel: 'noopener noreferrer' }) }
                  : {};
                return (
                  <Tag key={label} className="contact-info-card" {...props}>
                    <div className="contact-info-card__icon"><Icon size={20} /></div>
                    <div>
                      <div className="contact-info-card__label">{label}</div>
                      <div className="contact-info-card__value">{value}</div>
                    </div>
                  </Tag>
                );
              })}
            </div>
          </div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>Send a Message</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.6rem' }}>
              Messages are validated and securely stored in MongoDB.
            </p>

            {feedback && (
              <div className={`form-alert form-alert--${feedback.type}`} role={feedback.type === 'error' ? 'alert' : 'status'}>
                {feedback.type === 'success' ? (
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                ) : (
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    className={`form-control ${errors.fullName ? 'form-control--error' : ''}`}
                    placeholder="Your full name"
                    value={form.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-control ${errors.email ? 'form-control--error' : ''}`}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  className={`form-control ${errors.subject ? 'form-control--error' : ''}`}
                  placeholder="Internship opportunity, collaboration, inquiry..."
                  value={form.subject}
                  onChange={handleChange}
                />
                {errors.subject && <span className="form-error">{errors.subject}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  className={`form-control ${errors.message ? 'form-control--error' : ''}`}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={handleChange}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </div>

              <button type="submit" className="btn btn--primary" style={{ width: '100%' }} disabled={submitting}>
                {submitting ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={17} />
                    Submit Message
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
