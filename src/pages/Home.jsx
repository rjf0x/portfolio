import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero container" id="home">

        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="greeting">HELLO, WORLD. I'M</p>

          <h1 className="hero-name">
            RAMCEZ JAMES FAT<span>.</span>
          </h1>

          <h2 className="hero-title">
            Software Developer &
            <span> Technology Enthusiast.</span>
          </h2>

          <p className="hero-description">
            I turn ideas into practical digital solutions.
            Passionate about software development, problem-solving,
            and building technology that makes a difference.
          </p>

          <div className="hero-buttons">
            <Link to="/projects" className="btn btn-primary">
              Explore My Work ↗
            </Link>

            <Link to="/contact" className="btn btn-outline">
              Get In Touch
            </Link>
          </div>

          <div className="hero-footer">
            <span>BASED IN PHILIPPINES</span>
            <span>DEVELOPMENT / TECHNOLOGY / INNOVATION</span>
          </div>

        </div>

      </section>

      {/* FEATURED PROJECTS */}
      <section className="container section">

        <p className="section-label">01 / SELECTED WORK</p>

        <div className="section-title-row">
          <h2>Featured <span>Projects.</span></h2>

          <Link to="/projects" className="text-link">
            View All Projects ↗
          </Link>
        </div>

        <div className="projects-grid">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </section>
    </>
  );
}

export default Home;