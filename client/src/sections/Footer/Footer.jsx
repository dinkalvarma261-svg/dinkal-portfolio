import {  } from "framer-motion";

import {
  Heart,
  Code2
} from "lucide-react";

import "./Footer.css";


const footerLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" }
];


const Footer = () => {

  const currentYear = new Date().getFullYear();



  return (

    <footer className="footer">

      <div className="container">

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <a
              href="#home"
              className="footer-logo"
            >

              <span className="footer-logo-icon">
                <Code2 size={24} />
              </span>

              <span>
                Dinkal<span className="gradient-text">.</span>
              </span>

            </a>

            <p>
              MERN Stack Developer passionate about building
              modern, responsive and meaningful web experiences.
            </p>

          </div>


          {/* NAVIGATION */}

          <div className="footer-navigation">

            <h4>Quick Links</h4>

            <div className="footer-links">

              {footerLinks.map((link) => (

                <a
                  key={link.name}
                  href={link.href}
                >

                  {link.name}

                </a>

              ))}

            </div>

          </div>


        
        </div>


        {/* BOTTOM */}

        <div className="footer-bottom">

          <p>
            © {currentYear} Dinkal Varma.
            All rights reserved.
          </p>

          <p className="footer-credit">

            Built with

            <Heart
              size={15}
              className="footer-heart"
              aria-label="love"
            />

            using MERN Stack.

          </p>

        </div>

      </div>

    </footer>

  );
};


export default Footer;