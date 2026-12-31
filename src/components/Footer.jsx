import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import SocialLinks from './SocialLinks';

const footerLinks = [
  { label: 'About Me', to: '/about/' },
  { label: 'Education', to: '/education/' },
  { label: 'Skills & Services', to: '/skills/' },
  { label: 'Projects', to: '/projects/' },
  { label: 'Contact', to: '/contact/' },
];

export default function Footer() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="page-shell">
        <div className="footer-main">
          <div className="footer-intro">
            <Link className="brand-lockup" to="/" aria-label={`${siteConfig.brand} home`}>
              <span className="brand-mark">PK</span>
              <span className="brand-name">
                {siteConfig.brand}<span className="brand-period">.</span>
              </span>
            </Link>
            <p>{siteConfig.role}</p>
          </div>
          <nav className="footer-column" aria-label="Footer navigation">
            <h2>Explore</h2>
            {footerLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="footer-column footer-connect">
            <h2>Get in touch</h2>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`}>{siteConfig.phone}</a>
            <SocialLinks className="footer-socials" size={16} ariaLabel="Footer social profiles" />
          </div>
        </div>
        <div className="footer-bottom">
          <p>{'\u00A9'} {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Designed and developed by {siteConfig.name}.</p>
          <a className="back-top" href="#top">
            <span>Back to top</span>
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
