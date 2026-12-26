
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="navbar-logo">BlogSpace.</h2>

      <div className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/create">Create Blog</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
