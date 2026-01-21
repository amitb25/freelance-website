import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesDropdown(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: 'Home' },
    {
      path: '/services',
      label: 'Services',
      dropdown: [
        { path: '/services', label: 'All Services' },
        { path: '/mobile-apps', label: 'Mobile Apps' },
        { path: '/ecommerce', label: 'eCommerce' },
      ]
    },
    { path: '/skills', label: 'Tech Stack' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar-inner">
          <Link to="/" className="navbar-logo">
            <span className="logo-text">
              <span className="logo-blue">Blue</span>
              <span className="logo-matrix">matrix</span>
              <span className="logo-solutions">solutions</span>
            </span>
          </Link>

          <ul className={`navbar-links ${isOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
              <li
                key={link.path}
                className={`navbar-item ${link.dropdown ? 'has-dropdown' : ''}`}
                onMouseEnter={() => link.dropdown && setServicesDropdown(true)}
                onMouseLeave={() => link.dropdown && setServicesDropdown(false)}
              >
                {link.dropdown ? (
                  <>
                    <button
                      className={`navbar-link dropdown-trigger ${isActive(link.path) ? 'active' : ''}`}
                      onClick={() => setServicesDropdown(!servicesDropdown)}
                    >
                      {link.label}
                      <ChevronDown size={16} className={servicesDropdown ? 'rotate' : ''} />
                    </button>
                    <ul className={`dropdown-menu ${servicesDropdown ? 'show' : ''}`}>
                      {link.dropdown.map((item) => (
                        <li key={item.path}>
                          <Link
                            to={item.path}
                            className={`dropdown-link ${isActive(item.path) ? 'active' : ''}`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    to={link.path}
                    className={`navbar-link ${isActive(link.path) ? 'active' : ''}`}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <Link to="/contact" className="btn btn-primary btn-sm">
              Get a Free Quote
            </Link>
            <button
              className="navbar-toggle"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
