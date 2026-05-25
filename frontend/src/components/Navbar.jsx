import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import '../styles/Navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/projects', 'Projects'],
    ['/contact', 'Contact']
  ];

  return (
    <header className="navbar glass">
      <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
        <span>&lt;/&gt;</span> MyPortfolio
      </NavLink>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <FiX /> : <FiMenu />}
      </button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
        <NavLink className="admin-pill" to="/admin/login" onClick={() => setOpen(false)}>
          Admin
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
