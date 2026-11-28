import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar({ isNight, setIsNight }) {
  const [click, setClick] = useState(false);
  const location = useLocation();

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          IMRAN LATIF
        </Link>

        <button
          type="button"
          className="menu-icon"
          onClick={handleClick}
          aria-expanded={click}
          aria-controls="mobile-navigation"
          aria-label={click ? "Close navigation menu" : "Open navigation menu"}
        >
          <i
            className={click ? "fas fa-times" : "fas fa-bars"}
            aria-hidden="true"
          />
        </button>

        <ul
          id="mobile-navigation"
          aria-label="Main navigation"
          className={click ? "nav-menu active" : "nav-menu"}
        >
          <li className="nav-item">
            <Link
              to="/"
              className="nav-links nav-link-pill"
              onClick={closeMobileMenu}
              aria-current={
                location.pathname === "/experience" ? undefined : "page"
              }
            >
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/experience"
              className="nav-links nav-link-pill"
              onClick={closeMobileMenu}
              aria-current={
                location.pathname === "/experience" ? "page" : undefined
              }
            >
              Experience
            </Link>
          </li>

          <li className="nav-item">
            <a
              href="https://github.com/imran1503"
              className="nav-links nav-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa fa-github" aria-hidden="true" />
              <span className="nav-social-label">GitHub</span>
            </a>
          </li>

          <li className="nav-item">
            <a
              href="https://www.linkedin.com/in/imranalatif1503/"
              className="nav-links nav-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa fa-linkedin-square" aria-hidden="true" />
              <span className="nav-social-label">LinkedIn</span>
            </a>
          </li>

          <li className="nav-item">
            <a
              href="https://artemis1503.itch.io/"
              className="nav-links nav-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fa-brands fa-itch-io" />
              <span className="nav-social-label">itch.io</span>
            </a>
          </li>

          <li className="nav-item">
            <button
              type="button"
              className="nav-theme-toggle"
              onClick={() => setIsNight((v) => !v)}
              aria-label={
                isNight ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              <i className={isNight ? "fas fa-sun" : "fas fa-moon"} />
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
