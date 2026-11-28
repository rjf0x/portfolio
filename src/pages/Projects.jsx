import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section className="container page-section">

      <SectionHeading
        number="02"
        label="PORTFOLIO"
        title="Selected"
        highlight="Projects."
      />

      <p className="page-description">
        A collection of applications, experiments, and
        software projects I've worked on.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

    </section>
  );
}

export default Projects;