import { GraduationCap, MapPin } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import SEO from '../components/SEO';
import { education } from '../data/education';

export default function Education({ embedded = false, headingLevel, isPageStart = false }) {
  const PageElement = embedded ? 'section' : 'main';

  return (
    <>
      {!embedded && (
        <SEO
          title="Education | Prayash Karki"
          description="Academic background and areas of study for Prayash Karki, a BCSIT student at Pokhara University."
          path="/education"
        />
      )}
      <PageElement
        id={embedded ? 'education-section' : undefined}
        className={`page-shell inner-page${embedded ? ' portfolio-section' : ''}${isPageStart ? ' page-flow-start' : ''}`}
      >
        <PageIntro
          title="Education"
          description="My academic journey from school through BCSIT at Pokhara University."
          headingLevel={headingLevel ?? (embedded ? 2 : 1)}
        />
        <section className="education-timeline" aria-label="Education timeline">
          <div className="timeline-rail" aria-hidden="true" />
          {education.map((item) => (
            <article className="education-card surface-card" key={item.qualification}>
              <div className="education-icon"><GraduationCap size={24} /></div>
              <div className="education-card-head">
                <span className="eyebrow">
                  {item.status === 'Currently studying' ? 'Current studies' : 'Previous studies'}
                </span>
                <span className={`study-badge${item.status === 'Completed' ? ' completed' : ''}`}>
                  {item.status}
                </span>
              </div>
              <h2>{item.qualification}</h2>
              <h3>{item.institution}</h3>
              {item.academicYear && (
                <p className="muted-copy">Academic year: {item.academicYear}</p>
              )}
              <p className="education-location">
                <MapPin size={15} /> {item.location}
              </p>
            </article>
          ))}
        </section>
      </PageElement>
    </>
  );
}
