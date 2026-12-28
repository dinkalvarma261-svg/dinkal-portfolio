import { useEffect, useState } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import ThemeToggle from "./ThemeToggle/ThemeToggle";
import "./Navbar.css";


/* ================================
   NAVIGATION LINKS
================================ */

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];


const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  const [activeLink, setActiveLink] = useState(
    window.location.hash || "#home"
  );


  /* ================================
     CLOSE MOBILE MENU
  ================================ */

  const handleNavClick = (href) => {
    setActiveLink(href);
    setMenuOpen(false);
  };


  /* ================================
     ACTIVE LINK ON SCROLL
  ================================ */

  useEffect(() => {

    const updateActiveSection = () => {

      const scrollPosition = window.scrollY + 180;

      let currentSection = "#home";

      navLinks.forEach((link) => {

        const section = document.getElementById(
          link.href.substring(1)
        );

        if (
          section &&
          section.offsetTop <= scrollPosition
        ) {
          currentSection = link.href;
        }

      });

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10;

      if (nearBottom) {
        currentSection = "#contact";
      }

      setActiveLink(currentSection);
    };

    updateActiveSection();

    window.addEventListener(
      "scroll",
      updateActiveSection,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      updateActiveSection
    );

    return () => {

      window.removeEventListener(
        "scroll",
        updateActiveSection
      );

      window.removeEventListener(
        "resize",
        updateActiveSection
      );

    };

  }, []);


  /* ================================
     CLOSE MENU WITH ESCAPE
  ================================ */

  useEffect(() => {

    const handleKeyDown = (event) => {

      if (event.key === "Escape") {
        setMenuOpen(false);
      }

    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };

  }, []);


  return (

    <header className="navbar">

      <div className="navbar-container container">

        {/* LOGO */}

        <a
          href="#home"
          className="nav-logo"
          aria-label="Go to home"
          onClick={() => handleNavClick("#home")}
        >
          <Code2 size={28} />

          <span>
            DV<span className="logo-dot">.</span>
          </span>
        </a>


        {/* DESKTOP NAVIGATION */}

        <nav
          className="nav-links"
          aria-label="Main navigation"
        >

          {navLinks.map((link) => (

            <a
              key={link.href}
              href={link.href}
              className={
                activeLink === link.href
                  ? "nav-link active"
                  : "nav-link"
              }
              aria-current={
                activeLink === link.href
                  ? "location"
                  : undefined
              }
              onClick={() =>
                handleNavClick(link.href)
              }
            >

              {link.name}

            </a>

          ))}

        </nav>


        {/* RIGHT SIDE */}

        <div className="nav-actions">

          <ThemeToggle />

          <button
            type="button"
            className="menu-toggle"
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >

            {menuOpen
              ? <X size={26} />
              : <Menu size={26} />
            }

          </button>

        </div>

      </div>


      {/* MOBILE NAVIGATION */}

      <AnimatePresence>

        {menuOpen && (

          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{
              opacity: 0,
              y: -10
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              y: -10
            }}
            transition={{
              duration: 0.25
            }}
          >

            {navLinks.map((link) => (

              <a
                key={link.href}
                href={link.href}
                className={
                  activeLink === link.href
                    ? "mobile-nav-link active"
                    : "mobile-nav-link"
                }
                aria-current={
                  activeLink === link.href
                    ? "location"
                    : undefined
                }
                onClick={() =>
                  handleNavClick(link.href)
                }
              >

                {link.name}

              </a>

            ))}

          </motion.nav>

        )}

      </AnimatePresence>

    </header>

  );

};

export default Navbar;