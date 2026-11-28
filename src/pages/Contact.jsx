import SectionHeading from "../components/SectionHeading";

function Contact() {
  return (
    <section className="container page-section contact-section">

      <SectionHeading
        number="05"
        label="GET IN TOUCH"
        title="Have an idea?"
        highlight="Let's build something."
      />

      <p className="page-description">
        I'm interested in exploring new ideas, collaborating
        on projects, and connecting with people who share
        a passion for technology.
      </p>

      <a
        href="mailto:your-email@example.com"
        className="btn btn-primary"
      >
        Send Me an Email ↗
      </a>

      <div className="social-links">
        <a href="https://github.com/YOUR_USERNAME"
           target="_blank" rel="noreferrer">
          GitHub ↗
        </a>

        <a href="https://linkedin.com/in/YOUR_USERNAME"
           target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
      </div>

    </section>
  );
}

export default Contact;