import SectionHeading from "../components/SectionHeading";

function About() {
  return (
    <section className="container page-section">

      <SectionHeading
        number="01"
        label="ABOUT ME"
        title="Building solutions through"
        highlight="technology."
      />

      <div className="about-content">

        <p>
          I'm an Information Technology student and aspiring
          software developer interested in creating useful
          applications and solving real-world problems through
          technology.
        </p>

        <p>
          My interests include software development, system
          architecture, cybersecurity, and exploring how
          technology can improve everyday processes.
        </p>

        <p>
          I enjoy learning through experimentation and building
          projects that challenge me to understand how systems
          work from the ground up.
        </p>

      </div>

    </section>
  );
}

export default About;