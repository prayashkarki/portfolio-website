import { ArrowRight, BookOpen, Compass, Lightbulb, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import SEO from '../components/SEO';
import { siteConfig } from '../data/siteConfig';

const interests = [
  'Responsive web experiences',
  'Programming fundamentals',
  'Database management',
  'Accessible interface design',
];

export default function About({ embedded = false, headingLevel, isPageStart = false }) {
  const PageElement = embedded ? 'section' : 'main';

  return (
    <>
      {!embedded && (
        <SEO
          title="About Prayash Karki | BCSIT Student at Pokhara University"
          description="Learn about Prayash Karki, a BCSIT student at Pokhara University interested in programming, responsive web development, and databases."
          path="/about"
        />
      )}
      <PageElement
        id={embedded ? 'about-section' : undefined}
        className={`page-shell inner-page${embedded ? ' portfolio-section' : ''}${isPageStart ? ' page-flow-start' : ''}`}
      >
        <PageIntro
          title="About me"
          description="A curious student learning to turn ideas into useful things for the web."
          headingLevel={headingLevel ?? (embedded ? 2 : 1)}
        />
        <section className="about-layout">
          <div className="about-profile surface-card">
            <div className="portrait-frame about-portrait">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/profile-360.webp 360w, /images/profile-720.webp 720w"
                  sizes="(max-width: 700px) 220px, 220px"
                />
                <img
                  src="/images/profile-360.jpg"
                  srcSet="/images/profile-360.jpg 360w, /images/profile.jpeg 720w"
                  sizes="(max-width: 700px) 220px, 220px"
                  alt={`Portrait of ${siteConfig.name}`}
                  width="720"
                  height="1280"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <span className="eyebrow">Student · Web enthusiast</span>
            <h2>Hi, I&apos;m {siteConfig.name}.</h2>
            <p className="muted-copy">
              <MapPin size={15} /> {siteConfig.location}
            </p>
          </div>
          <div className="about-story">
            <span className="eyebrow">My story</span>
            <h2>
              Curiosity, code, and a <span className="gradient-text">long-term vision.</span>
            </h2>
            <p>
              I am a BCSIT student at Pokhara University with a passion for web development,
              programming, and database management. I enjoy building responsive websites and
              practical software solutions.
            </p>
            <p>
              I aspire to pursue a career in web development, where I can expand my skills,
              contribute to meaningful digital products, and grow through hands-on experience.
            </p>
            <p>
              I enjoy applying my academic knowledge to real-world projects. I value thoughtful
              design, strong technical foundations, and continuous learning.
            </p>
            <Link className="text-link" to="/contact/">
              Let&apos;s connect <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <section className="about-cards" aria-label="Education and career direction">
          <article className="info-card surface-card">
            <span className="fact-icon">
              <BookOpen size={20} />
            </span>
            <span className="eyebrow">Education</span>
            <h2>{siteConfig.degree}</h2>
            <p>Student at {siteConfig.university}. No graduation date or academic distinctions have been supplied.</p>
          </article>
          <article className="info-card surface-card">
            <span className="fact-icon">
              <Compass size={20} />
            </span>
            <span className="eyebrow">Career direction</span>
            <h2>Growing into the field</h2>
            <p>{siteConfig.objectives}</p>
          </article>
          <article className="info-card surface-card">
            <span className="fact-icon">
              <Lightbulb size={20} />
            </span>
            <span className="eyebrow">Technical interests</span>
            <h2>Areas I enjoy</h2>
            <ul className="interest-list">
              {interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </article>
        </section>
      </PageElement>
    </>
  );
}
