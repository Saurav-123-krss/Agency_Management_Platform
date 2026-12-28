import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [showLoginMenu, setShowLoginMenu] = useState(false);

  const closeMenu = () => {
    setShowLoginMenu(false);
  };

  return (
    <nav className="glass-navbar">
      <div className="nav-links">
        <Link to="/" className="nav-pill">
          <span>Home</span>
        </Link>

        <Link to="/about" className="nav-pill">
          <span>About</span>
        </Link>

        <Link to="/services" className="nav-pill">
          <span>Services</span>
        </Link>

        <Link to="/contact" className="nav-pill">
          <span>Contact</span>
        </Link>
      </div>

      <div className="nav-auth">
        {/* Login Dropdown */}
        <div className="login-dropdown">
          <button
            type="button"
            onClick={() => setShowLoginMenu(!showLoginMenu)}
            className="nav-pill login-pill"
            aria-expanded={showLoginMenu}
          >
            <span>Login</span>
            <span className="dropdown-arrow">{showLoginMenu ? "▲" : "▼"}</span>
          </button>

          {showLoginMenu && (
            <div className="login-menu">
              <Link
                to="/admin/login"
                className="login-menu-item"
                onClick={closeMenu}
              >
                Admin Login
              </Link>

              <Link
                to="/employee/login"
                className="login-menu-item"
                onClick={closeMenu}
              >
                Employee Login
              </Link>

              <Link
                to="/client/login"
                className="login-menu-item"
                onClick={closeMenu}
              >
                Client Login
              </Link>
            </div>
          )}

          <Link
            to="/client/register"
            className="px-4 py-1 text-white text-lg"
            onClick={closeMenu}
          >
            Register as Client
          </Link>
        </div>
      </div>
    </nav>
  );
}
