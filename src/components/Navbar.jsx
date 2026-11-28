import { NavLink, Link } from "react-router-dom";

function Navbar() {
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Skills", path: "/skills" },
    { name: "Achievements", path: "/achievements" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="navbar">
      <nav className="container nav-content">

        <Link to="/" className="logo">
          rjf<span>.</span>
        </Link>

        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

      </nav>
    </header>
  );
}

export default Navbar;