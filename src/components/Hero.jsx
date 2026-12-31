import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { downloadResume } from '../utils/downloadResume';
const rolePhrases = siteConfig.role.split('|').map((phrase) => phrase.trim());

export default function Hero({ embedded = false, isPageStart = false }) {
  const [photoLoaded, setPhotoLoaded] = useState(true);
  const [visibleRoleCount, setVisibleRoleCount] = useState(0);

  useEffect(() => {
    const firstPhraseTimer = window.setTimeout(() => setVisibleRoleCount(1), 1000);
    const secondPhraseTimer = window.setTimeout(() => setVisibleRoleCount(2), 3000);

    return () => {
      window.clearTimeout(firstPhraseTimer);
      window.clearTimeout(secondPhraseTimer);
    };
  }, []);

  return (
    <section
      id="home-section"
      className={`hero-section page-shell${embedded ? ' portfolio-section' : ''}${isPageStart ? ' page-flow-start' : ''}`}
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <p className="hero-greeting">Hi, I’m</p>
        <h1 id="hero-title">{siteConfig.name}</h1>
        <p className="hero-role">
          <span className="sr-only">{siteConfig.role}</span>
          {visibleRoleCount > 0 && (
            <span key="web-developer" className="hero-role-phrase" aria-hidden="true">
              {rolePhrases[0]}
            </span>
          )}
          {visibleRoleCount > 1 && (
            <>
              <span className="hero-role-separator" aria-hidden="true">|</span>
              <span key="bcsit-student" className="hero-role-phrase" aria-hidden="true">
                {rolePhrases[1]}
              </span>
            </>
          )}
        </p>
        <p className="hero-description">{siteConfig.introduction}</p>
        <div className="hero-actions">
            <Link className="button" to="/projects/">
              View projects <ArrowRight size={17} />
            </Link>
          <Link className="button button-quiet" to="/contact/">Contact me</Link>
        </div>
        <button className="cv-text-button" type="button" onClick={downloadResume}>
          <ArrowDownToLine size={15} /> Download CV
        </button>
      </div>

      <div className="hero-visual">
        <div className="portrait-frame">
          <span className="portrait-fallback" aria-hidden="true">PK</span>
          {photoLoaded && (
            <picture>
              <source
                type="image/webp"
                srcSet="/images/profile-360.webp 360w, /images/profile-720.webp 720w"
                sizes="(max-width: 700px) 260px, 355px"
              />
              <img
                src="/images/profile-360.jpg"
                srcSet="/images/profile-360.jpg 360w, /images/profile.jpeg 720w"
                sizes="(max-width: 700px) 260px, 355px"
                alt={`Portrait of ${siteConfig.name}`}
                width="720"
                height="1280"
                fetchpriority="high"
                decoding="async"
                onError={() => setPhotoLoaded(false)}
              />
            </picture>
          )}
        </div>
      </div>
    </section>
  );
}
