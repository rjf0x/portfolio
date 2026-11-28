import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">

        <Link to="/" className="logo">
          rjf<span>.</span>
        </Link>

        <p>Building, learning, and creating through technology.</p>

        <span>© 2026 Ramcez James Fat. All rights reserved.</span>

      </div>
    </footer>
  );
}

export default Footer;