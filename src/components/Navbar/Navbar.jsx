import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="logo">
        <NavLink to="/" className="logo-link">
          Cars Classic Autotrader
        </NavLink>
      </div>

      <nav>
        <ul className="nav-links">

          <li>
            <NavLink to="/cars">Cars</NavLink>
          </li>

          <li>
            <NavLink to="/about">About Us</NavLink>
          </li>

          <li>
            <NavLink to="/services">Services</NavLink>
          </li>

          <li>
            <NavLink to="/contact">Contacts</NavLink>
          </li>

        </ul>
      </nav>

      <div className="phone">
        +1 (248) 375-1238
      </div>

    </header>
  );
}

export default Navbar;