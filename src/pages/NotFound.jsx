import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="container page-section not-found">

      <p className="section-label">404 / PAGE NOT FOUND</p>

      <h1>Lost in <span>space.</span></h1>

      <p>
        The page you're looking for doesn't exist
        or may have been moved.
      </p>

      <Link to="/" className="btn btn-primary">
        Back to Home ↗
      </Link>

    </section>
  );
}

export default NotFound;