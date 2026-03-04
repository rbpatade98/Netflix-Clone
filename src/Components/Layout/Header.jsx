import { NavLink } from "react-router-dom";
import "./Header.css";

export const Header = () => {
  return (
    <header className="header">
      <div className="logo">NETFLIX </div>

      <nav>
        <ul className="nav-links">
          <li>
            <NavLink to="/" className="nav-item">
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/movie" className="nav-item">
              Movie
            </NavLink>
          </li>

          <li>
            <NavLink to="/about" className="nav-item">
              About
            </NavLink>
          </li>

          <li>
            <NavLink to="/contact" className="nav-item">
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
};