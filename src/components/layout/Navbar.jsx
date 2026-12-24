import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="glass-navbar">
      <div className="nav-links">
        <Link to="/" className="nav-pill">
          <span>Home</span>
          {/* <span className="pill-icon">⌂</span> */}
        </Link>

        <Link to="/about" className="nav-pill">
          <span>About</span>
          {/* <span className="pill-icon">↗</span> */}
        </Link>

        <Link to="/services" className="nav-pill">
          <span>Services</span>
          {/* <span className="pill-icon">✦</span> */}
        </Link>

        <Link to="/contact" className="nav-pill">
          <span>Contact</span>
          {/* <span className="pill-icon">✉</span> */}
        </Link>
      </div>

      <div className="nav-auth">
        <Link to="/login" className="nav-pill login-pill">
          <span>Login</span>
          {/* <span className="pill-icon">➜</span> */}
        </Link>

        <Link to="/signup" className="nav-pill signup-pill">
          <span>Sign Up</span>
          {/* <span className="pill-icon">♟</span> */}
        </Link>

        <Link to="/admin/login" className="nav-pill">
          <span>Admin</span>
        </Link>
      </div>
    </nav>
  );
}
