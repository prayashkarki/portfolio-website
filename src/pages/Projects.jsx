import { useState } from 'react';
import PageIntro from '../components/PageIntro';
import ProjectCard from '../components/ProjectCard';
import SEO from '../components/SEO';
import { projectFilters, projects } from '../data/projects';

export default function Projects({ embedded = false, headingLevel, isPageStart = false }) {
  const PageElement = embedded ? 'section' : 'main';
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      {!embedded && (
        <SEO
          title="Projects | Prayash Karki Web Developer Portfolio"
          description="Explore web development, education, and database project concepts from Prayash Karki, a BCSIT student in Nepal."
          path="/projects"
        />
      )}
      <PageElement
        id={embedded ? 'projects-section' : undefined}
        className={`page-shell inner-page${embedded ? ' portfolio-section' : ''}${isPageStart ? ' page-flow-start' : ''}`}
      >
        <PageIntro
          title="Projects"
          description="Web and database project concepts."
          headingLevel={headingLevel ?? (embedded ? 2 : 1)}
        />
        <section className="projects-section">
          <div className="project-filters" role="group" aria-label="Filter projects">
            {projectFilters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={`filter-button${activeFilter === filter ? ' active' : ''}`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <p className="empty-state">No projects in this category yet.</p>
          )}
        </section>
      </PageElement>
    </>
  );
}
