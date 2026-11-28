function SectionHeading({ number, label, title, highlight }) {
  return (
    <div className="page-heading">
      <p className="section-label">
        {number} / {label}
      </p>

      <h1>
        {title} <span>{highlight}</span>
      </h1>
    </div>
  );
}

export default SectionHeading;