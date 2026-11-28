import SectionHeading from "../components/SectionHeading";
import { skills } from "../data/skills";

function Skills() {
  return (
    <section className="container page-section">

      <SectionHeading
        number="03"
        label="EXPERTISE"
        title="Technical"
        highlight="Skills."
      />

      <p className="page-description">
        Technologies and tools I use to develop,
        experiment, and build software solutions.
      </p>

      <div className="skills-grid">

        {skills.map((skill) => (
          <div className="skill-group" key={skill.category}>

            <h3>{skill.category}</h3>

            <div className="skill-tags">
              {skill.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;