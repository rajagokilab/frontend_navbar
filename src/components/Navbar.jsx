import React, { useState, useEffect, useRef } from "react";

function Navbar() {
  const [activeLink, setActiveLink] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({});
  const navRef = useRef(null);

  const links = [
    { name: "Home", id: "home" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Contact", id: "contact" },
  ];

  const handleLinkClick = (id) => {
    setActiveLink(id);
    setMenuOpen(false);
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  // Scroll observer for active link
  useEffect(() => {
    const sections = links.map((link) => document.getElementById(link.id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveLink(entry.target.id);
        });
      },
      { threshold: 0.6 }
    );
    sections.forEach((section) => section && observer.observe(section));
    return () =>
      sections.forEach((section) => section && observer.unobserve(section));
  }, []);

  // Update underline position
  useEffect(() => {
    const navItems = navRef.current.querySelectorAll(".nav-item");
    const activeElement = Array.from(navItems).find(
      (el) => el.dataset.id === activeLink
    );
    if (activeElement) {
      setUnderlineStyle({
        width: `${activeElement.offsetWidth}px`,
        left: `${activeElement.offsetLeft}px`,
      });
    }
  }, [activeLink, menuOpen]);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="brand">MySite</div>

        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`} ref={navRef}>
          {links.map((link) => (
            <li
              key={link.id}
              className={`nav-item ${activeLink === link.id ? "active" : ""}`}
              data-id={link.id}
              onClick={() => handleLinkClick(link.id)}
            >
              {link.name}
            </li>
          ))}
          <span className="underline" style={underlineStyle}></span>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
