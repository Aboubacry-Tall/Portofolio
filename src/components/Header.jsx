import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "../css/Header.css";

export default function Header() {
  const [activeSection, setActiveSection] = useState("intro");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { darkMode, toggleTheme } = useTheme();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Handle active section when clicking on links
  const handleLinkClick = (sectionId) => {
    setActiveSection(sectionId);
    closeMobileMenu();
  };

  // Handle T link click - scroll to intro section and add #intro to URL
  const handleTLinkClick = (e) => {
    e.preventDefault();
    setActiveSection("intro");
    closeMobileMenu();
    
    // If we're on the home page, scroll to intro section and update URL
    if (location.pathname === "/") {
      const introSection = document.getElementById("intro");
      if (introSection) {
        introSection.scrollIntoView({ 
          behavior: "smooth",
          block: "start"
        });
      }
      // Update URL to include #intro
      window.history.pushState(null, '', '/#intro');
    } else {
      // If we're on another page, navigate to home with #intro
      navigate('/#intro');
    }
  };

  // Handle body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }

    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [mobileMenuOpen]);

  // Track scroll position with IntersectionObserver
  useEffect(() => {
    // Only track sections if we're on the home page
    if (location.pathname === "/") {
      const sections = document.querySelectorAll("main section");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { threshold: 0.6 } // 60% visible = active
      );

      sections.forEach((sec) => observer.observe(sec));

      return () => observer.disconnect();
    } else {
      // Reset active section when not on home page
      setActiveSection("");
    }
  }, [location.pathname]);

  // Reset active section when navigating to contact page
  useEffect(() => {
    if (location.pathname === "/contact") {
      setActiveSection("");
    }
  }, [location.pathname]);

  return (
    <header className="header">
      {/* Mobile hamburger menu */}
      <button 
        className={`mobile-menu-toggle ${mobileMenuOpen ? 'active' : ''}`}
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Navbar */}
      <nav className={`navbar ${mobileMenuOpen ? 'active' : ''}`}>
        <a
          href="#intro"
          className={`normal ${location.pathname === "/" && activeSection === "intro" ? "active" : ""}`}
          onClick={handleTLinkClick}
        >
          T
        </a>
        <a
          href="#projects"
          className={`rotate ${location.pathname === "/" && activeSection === "projects" ? "active" : ""}`}
          onClick={() => handleLinkClick("projects")}
        >
          Projects
        </a>
        <a
          href="#aboutme"
          className={`rotate ${location.pathname === "/" && activeSection === "aboutme" ? "active" : ""}`}
          onClick={() => handleLinkClick("aboutme")}
        >
          About Me
        </a>
        <Link
          to="/contact"
          className={`rotate ${location.pathname === "/contact" ? "active" : ""}`}
          onClick={() => handleLinkClick("contact")}
        >
          Contact
        </Link>
      </nav>

      {/* Dark/Light toggle */}
      <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
        {darkMode ? <Sun size={24} /> : <Moon size={24} />}
      </button>
    </header>
  );
}
