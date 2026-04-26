import { useEffect, useState } from "react";
import "remixicon/fonts/remixicon.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#techstack" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`nav-shell fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "is-scrolled" : ""
      }`}
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="brand-lockup" onClick={() => setOpen(false)}>
          <span className="brand-mark">ST</span>
          <span className="brand-copy">
            <span>Shivam</span>
            <small>MERN Developer</small>
          </span>
        </a>

        <button
          type="button"
          className="nav-toggle md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <i className={open ? "ri-close-line" : "ri-menu-4-line"}></i>
        </button>

        <div className={`nav-panel ${open ? "is-open" : ""}`}>
          <ul className="nav-links">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="magnetic-button nav-cta"
            onClick={() => setOpen(false)}
          >
            <i className="ri-send-plane-line"></i>
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
