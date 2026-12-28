import { motion } from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Code2,
  Database,
  Server,
  Layers
} from "lucide-react";

import "./Hero.css";


/* ================================
   LINKEDIN ICON
================================ */

const LinkedInIcon = ({ size = 21 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452z" />
    </svg>
  );
};


/* ================================
   HERO COMPONENT
================================ */

const Hero = () => {

  return (

    <section className="hero" id="home">

      <div className="container hero-container">

        {/* ==========================
            LEFT SIDE - CONTENT
        ========================== */}

        <motion.div
          className="hero-content"
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8
          }}
        >

          {/* Availability Badge */}

          <div className="availability-badge">

            <span className="status-dot"></span>

            Available for opportunities

          </div>


          {/* Main Heading */}

          <p className="hero-intro">

            HELLO, I'M

          </p>


          <h1 className="hero-name">

            Dinkal Varma<span>.</span>

          </h1>


          <h2 className="hero-role gradient-text">

            MERN Stack Developer

          </h2>


          {/* Description */}

          <p className="hero-description">

            I build modern, responsive and user-friendly
            web applications using MongoDB, Express.js,
            React.js and Node.js.

            I enjoy turning ideas into functional digital
            experiences.

          </p>


          {/* Main Buttons */}

          <div className="hero-buttons">

            <a
              href="#projects"
              className="hero-btn primary-btn"
            >

              View My Work

              <ArrowUpRight size={19} />

            </a>


           <a
                href="#contact"
                 className="hero-btn secondary-btn"
            >
            <Mail size={19} />
            Contact Me
            </a>
          </div>


          {/* ==========================
              SOCIAL LINKS
          ========================== */}

          <div className="hero-socials">

            {/* LinkedIn */}

            <a
              href="https://www.linkedin.com/in/dinkalvarma/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >

              <LinkedInIcon size={21} />

            </a>


            {/* Contact */}

            <a
              href="#contact"
              aria-label="Contact"
              title="Contact"
            >

              <Mail size={21} />

            </a>

          </div>

        </motion.div>


        {/* ==========================
            RIGHT SIDE - DEVELOPER VISUAL
        ========================== */}

        <motion.div
          className="hero-visual"
          initial={{
            opacity: 0,
            x: 40
          }}
          animate={{
            opacity: 1,
            x: 0
          }}
          transition={{
            duration: 0.9,
            delay: 0.2
          }}
        >

          {/* Background Glow */}

          <div className="hero-glow"></div>


          {/* Decorative Orbit */}

          <div className="hero-orbit orbit-one"></div>

          <div className="hero-orbit orbit-two"></div>


          {/* ==========================
              CODE EDITOR
          ========================== */}

          <div className="code-window">

            {/* Editor Header */}

            <div className="code-header">

              <div className="window-dots">

                <span></span>
                <span></span>
                <span></span>

              </div>


              <div className="code-file">

                <Code2 size={15} />

                developer.js

              </div>

            </div>


            {/* Editor Body */}

            <div className="code-body">

              <div className="code-line">

                <span className="line-number">01</span>

                <span>

                  <span className="code-purple">
                    const
                  </span>

                  {" developer = {"}

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">02</span>

                <span>

                  &nbsp;&nbsp;name:{" "}

                  <span className="code-green">
                    "Dinkal Varma"
                  </span>,

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">03</span>

                <span>

                  &nbsp;&nbsp;role:{" "}

                  <span className="code-green">
                    "MERN Developer"
                  </span>,

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">04</span>

                <span>

                  &nbsp;&nbsp;skills: [

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">05</span>

                <span className="code-blue">

                  &nbsp;&nbsp;&nbsp;&nbsp;"MongoDB", "Express",

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">06</span>

                <span className="code-blue">

                  &nbsp;&nbsp;&nbsp;&nbsp;"React", "Node.js"

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">07</span>

                <span>

                  &nbsp;&nbsp;],

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">08</span>

                <span>

                  &nbsp;&nbsp;passion:{" "}

                  <span className="code-green">
                    "Building solutions"
                  </span>

                </span>

              </div>


              <div className="code-line">

                <span className="line-number">09</span>

                <span>

                  {"};"}

                  <span className="code-cursor"></span>

                </span>

              </div>

            </div>


            {/* Editor Footer */}

            <div className="code-footer">

              <span>

                <span className="code-status-dot"></span>

                Ready to build

              </span>

              <span>

                JavaScript

              </span>

            </div>

          </div>


          {/* ==========================
              FLOATING TECHNOLOGY CARDS
          ========================== */}

          {/* React Card */}

          <motion.div
            className="floating-tech tech-react"
            animate={{
              y: [0, -10, 0]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >

            <Layers size={22} />

            <div>

              <strong>React.js</strong>

              <span>Frontend</span>

            </div>

          </motion.div>


          {/* Node.js Card */}

          <motion.div
            className="floating-tech tech-node"
            animate={{
              y: [0, 10, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >

            <Server size={22} />

            <div>

              <strong>Node.js</strong>

              <span>Backend</span>

            </div>

          </motion.div>


          {/* MongoDB Card */}

          <motion.div
            className="floating-tech tech-mongo"
            animate={{
              y: [0, -8, 0]
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >

            <Database size={22} />

            <div>

              <strong>MongoDB</strong>

              <span>Database</span>

            </div>

          </motion.div>


          {/* Visual Caption */}

          <div className="visual-caption">

            <span></span>

            Building with the MERN stack

          </div>

        </motion.div>

      </div>


      {/* ==========================
          SCROLL INDICATOR
      ========================== */}

      <a
        href="#about"
        className="hero-scroll"
        aria-label="Scroll to about section"
      >

        <span>

          SCROLL TO EXPLORE

        </span>

        <ArrowDown size={17} />

      </a>

    </section>

  );

};


export default Hero;