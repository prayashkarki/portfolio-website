import { useEffect } from 'react';
import Hero from './Hero';
import SEO from './SEO';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Education from '../pages/Education';
import Projects from '../pages/Projects';
import Skills from '../pages/Skills';

const sections = [
  {
    id: 'home',
    Component: Hero,
    title: 'Prayash Karki | Web Developer Portfolio in Nepal',
    description:
      'Prayash Karki is a BCSIT student at Pokhara University and web developer in Nepal, interested in responsive websites, React, and database management.',
  },
  {
    id: 'about',
    Component: About,
    title: 'About Prayash Karki | BCSIT Student at Pokhara University',
    description:
      'Learn about Prayash Karki, a BCSIT student at Pokhara University interested in programming, responsive web development, and databases.',
  },
  {
    id: 'education',
    Component: Education,
    title: 'Education | Prayash Karki',
    description:
      'Academic background and areas of study for Prayash Karki, a BCSIT student at Pokhara University.',
  },
  {
    id: 'skills',
    Component: Skills,
    title: 'Skills & Services | Prayash Karki, React and Frontend Developer',
    description:
      'Explore Prayash Karki’s React, frontend, PHP, and database toolkit, along with the web services he provides.',
  },
  {
    id: 'projects',
    Component: Projects,
    title: 'Projects | Prayash Karki Web Developer Portfolio',
    description:
      'Explore web development, education, and database project concepts from Prayash Karki, a BCSIT student in Nepal.',
  },
  {
    id: 'contact',
    Component: Contact,
    title: 'Contact Prayash Karki | Web Developer in Nepal',
    description:
      'Contact Prayash Karki in Nepal about web development, internships, or collaboration opportunities.',
  },
];

export default function PortfolioFlow({ startPage }) {
  const startIndex = Math.max(0, sections.findIndex((section) => section.id === startPage));
  const currentSection = sections[startIndex];

  useEffect(() => {
    if (!window.matchMedia('(max-width: 700px)').matches) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(`${currentSection.id}-section`)?.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [currentSection.id]);

  return (
    <>
      <SEO
        title={currentSection.title}
        description={currentSection.description}
        path={currentSection.id === 'home' ? '/' : `/${currentSection.id}`}
      />
      <main className={`home-flow page-flow${startPage === 'home' ? ' home-page-flow' : ''}`}>
        {sections.map(({ id, Component }, index) => (
          <Component
            key={id}
            embedded
            headingLevel={index === startIndex ? 1 : 2}
            isPageStart={index === startIndex}
          />
        ))}
      </main>
    </>
  );
}
