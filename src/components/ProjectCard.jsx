import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <article className="project-card">

      <span className="project-number">
        {String(project.id).padStart(2, "0")}
      </span>

      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <div className="project-tags">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-links">
        {project.github && (
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        )}

        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer">
            Live Demo ↗
          </a>
        )}
      </div>

    </article>
  );
}

export default ProjectCard;