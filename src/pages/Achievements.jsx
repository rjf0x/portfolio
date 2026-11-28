import SectionHeading from "../components/SectionHeading";

function Achievements() {
  const achievements = [
    {
      category: "HACKATHON",
      title: "3rd Place — Byte Forward Hackathon",
      description:
        "Visayas Leg · E-Governance and Transparency.",
    },
    {
      category: "CTF",
      title: "Trend Micro University CTF",
      description: "Placed 55th in the competition.",
    },
  ];

  return (
    <section className="container page-section">

      <SectionHeading
        number="04"
        label="MILESTONES"
        title="Achievements &"
        highlight="Recognition."
      />

      <div className="achievement-list">

        {achievements.map((item) => (
          <article className="achievement-item" key={item.title}>

            <span className="achievement-year">
              {item.category}
            </span>

            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default Achievements;