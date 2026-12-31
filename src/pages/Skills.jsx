import { useState } from 'react';
import PageIntro from '../components/PageIntro';
import RevealOnScroll from '../components/RevealOnScroll';
import SEO from '../components/SEO';
import SkillCard from '../components/SkillCard';
import { services, skills } from '../data/skills';

export default function Skills({ embedded = false, headingLevel, isPageStart = false }) {
  const PageElement = embedded ? 'section' : 'main';
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...new Set(skills.map((skill) => skill.category))];
  const visibleSkills = activeCategory === 'All'
    ? skills
    : skills.filter((skill) => skill.category === activeCategory);

  return (
    <>
      {!embedded && (
        <SEO
          title="Skills & Services | Prayash Karki, React and Frontend Developer"
          description="Explore Prayash Karki’s React, frontend, PHP, and database toolkit, along with the web services he provides."
          path="/skills"
        />
      )}
      <PageElement
        id={embedded ? 'skills-section' : undefined}
        className={`page-shell inner-page${embedded ? ' portfolio-section' : ''}${isPageStart ? ' page-flow-start' : ''}`}
      >
        <PageIntro
          title="Skills and services"
          description="Technologies I use and web services I provide."
          headingLevel={headingLevel ?? (embedded ? 2 : 1)}
        />
        <section className="skills-section">
          <div className="section-heading">
            <span className="eyebrow">Technologies</span>
            <h2>
              My current <span className="gradient-text">toolkit.</span>
            </h2>
            <p className="section-lead">
              I use some of these technologies in my academic work and personal projects, while
              continuing to learn others. This toolkit reflects what I’m practicing and exploring
              as I grow my development skills.
            </p>
          </div>
          <div className="project-filters skill-filters" role="group" aria-label="Filter skills by category">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`filter-button${activeCategory === category ? ' active' : ''}`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="skills-grid">
            {visibleSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </section>

        <section id="services" className="services-section">
          <div className="section-heading">
            <span className="eyebrow">Ways I can help</span>
            <h2>
              Services I <span className="gradient-text">provide.</span>
            </h2>
            <p className="section-lead">
              I provide practical web development and database services across the areas below. I
              focus on clear, responsive solutions shaped around each project’s needs.
            </p>
          </div>
          <div className="services-grid">
            {services.map(({ title, description, icon: Icon }, index) => (
              <RevealOnScroll
                as="article"
                className="service-card surface-card"
                key={title}
                delay={index * 40}
              >
                <span className="service-icon">
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      </PageElement>
    </>
  );
}
