import { useState } from 'react';
import { Facebook, Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import DiscordIcon from '../components/DiscordIcon';
import PageIntro from '../components/PageIntro';
import SEO from '../components/SEO';
import { getSocialLinks, siteConfig } from '../data/siteConfig';

const initialForm = { name: '', email: '', subject: '', message: '' };
const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Facebook,
  Discord: DiscordIcon,
  Gmail: Mail,
};

export default function Contact({ embedded = false, headingLevel, isPageStart = false }) {
  const PageElement = embedded ? 'section' : 'main';
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [isSending, setIsSending] = useState(false);
  const socials = getSocialLinks();

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSending(true);
    setStatus({ type: 'sending', message: 'Sending your message...' });

    try {
      const honeyField = event.currentTarget.elements.namedItem('_honey');
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, _honey: honeyField?.value || '' }),
      });
      const responseText = await response.text();
      let result;
      try {
        result = responseText ? JSON.parse(responseText) : null;
      } catch {
        throw new Error(
          'The email API did not return JSON. Deploy the latest Vercel project or run it with `vercel dev`.',
        );
      }

      if (!result || typeof result !== 'object') {
        throw new Error(
          'The email API returned an empty response. Deploy the latest Vercel project or run it with `vercel dev`.',
        );
      }
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Your message could not be sent. Please try again.');
      }

      setForm(initialForm);
      setStatus({ type: 'success', message: 'Your message was sent successfully. Thank you for reaching out.' });
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Your message could not be sent. Please try again.',
      });
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      {!embedded && (
        <SEO
          title="Contact Prayash Karki | Web Developer in Nepal"
          description="Contact Prayash Karki in Nepal about web development, internships, or collaboration opportunities."
          path="/contact"
        />
      )}
      <PageElement
        id={embedded ? 'contact-section' : undefined}
        className={`page-shell inner-page${embedded ? ' portfolio-section' : ''}${isPageStart ? ' page-flow-start' : ''}`}
      >
        <PageIntro
          title="Contact"
          subheading="Let's build something together."
          subheadingLevel={embedded ? 3 : 2}
          description="Have a project, internship, or collaboration in mind? Send a message or reach me directly."
          headingLevel={headingLevel ?? (embedded ? 2 : 1)}
        />
        <section className="contact-layout">
          <div className="contact-details">
            <span className="eyebrow">Contact information</span>
            <h2>
              Get in <span className="gradient-text">touch.</span>
            </h2>
            <p className="section-lead">
              For project enquiries and opportunities, email or call me. You can also connect
              through my social profiles.
            </p>
            <div className="contact-methods">
              <a className="contact-method surface-card" href={`mailto:${siteConfig.email}`}>
                <span className="fact-icon">
                  <Mail size={18} />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{siteConfig.email}</strong>
                </span>
              </a>
              <a className="contact-method surface-card" href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}>
                <span className="fact-icon">
                  <Phone size={18} />
                </span>
                <span>
                  <small>Phone</small>
                  <strong>{siteConfig.phone}</strong>
                </span>
              </a>
              <div className="contact-method surface-card">
                <span className="fact-icon">
                  <MapPin size={18} />
                </span>
                <span>
                  <small>Location</small>
                  <strong>{siteConfig.location}</strong>
                </span>
              </div>
            </div>
            <div className="contact-social-block">
              <span className="eyebrow">Connect online</span>
              <div className="contact-socials">
                {socials.map(({ label, href }) => {
                  const Icon = socialIcons[label];
                  return (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      title={label}
                    >
                      <Icon size={17} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
          <form
            className="contact-form surface-card"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="_honey"
              tabIndex={-1}
              autoComplete="off"
              style={{ display: 'none' }}
            />
            <div className="form-heading">
              <span className="eyebrow">Send a message</span>
              <h2>Tell me about it.</h2>
            </div>
            <div className="form-fields-grid">
              <div className="form-row">
                <label htmlFor="contact-name">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={updateField}
                  required
                  maxLength={100}
                  placeholder="Full name"
                />
              </div>
              <div className="form-row">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={updateField}
                  required
                  maxLength={254}
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div className="form-row">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                value={form.subject}
                onChange={updateField}
                required
                maxLength={160}
                placeholder="What would you like to discuss?"
              />
            </div>
            <div className="form-row">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                value={form.message}
                onChange={updateField}
                required
                minLength={10}
                maxLength={5000}
                placeholder="Share a few details about your enquiry..."
              />
            </div>
            <button className="button form-submit" type="submit" disabled={isSending}>
              {isSending ? 'Sending...' : 'Send message'} <Send size={16} />
            </button>
            <p className={`form-status ${status.type}`} role="status" aria-live="polite">{status.message}</p>
          </form>
        </section>
      </PageElement>
    </>
  );
}
