import RevealOnScroll from './RevealOnScroll';

export default function ProjectCard({ project }) {
  return (
    <RevealOnScroll as="article" className="project-card surface-card">
      <div className="project-image-wrap">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          width="720"
          height="420"
        />
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-content">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <div className="tech-tags" role="list" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <span role="listitem" key={technology}>{technology}</span>
          ))}
        </div>
      </div>
    </RevealOnScroll>
  );
}
