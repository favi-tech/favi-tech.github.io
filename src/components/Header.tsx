import { NavLink } from 'react-router-dom';

const activeClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'active-link' : undefined;

function Header() {
  return (
    <header className="header-bar">
      <div className="brand">FaviTech</div>
      <nav className="nav-links">
        <NavLink to="/" className={activeClass}>
          Home
        </NavLink>
        <NavLink to="/about" className={activeClass}>
          About
        </NavLink>
        <NavLink to="/services" className={activeClass}>
          Services
        </NavLink>
        <NavLink to="/contact" className={activeClass}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
