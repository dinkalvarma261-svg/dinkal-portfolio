import { motion } from "framer-motion";

import {
  Code2,
  Database,
  Server,
  Layers,
  ArrowUpRight
} from "lucide-react";

import "./About.css";


const About = () => {

  return (

    <section className="about section" id="about">

      <div className="container">

        {/* SECTION HEADER */}

        <div className="section-heading">

          <span className="section-tag">

            01. ABOUT ME

          </span>

          <h2 className="section-title">

            More Than Just

            <span className="gradient-text">
              {" "}Code.
            </span>

          </h2>

          <p className="section-description">

            A little introduction about who I am,
            what I do, and what drives me.

          </p>

        </div>


        <div className="about-grid">

          {/* LEFT SIDE */}

          <motion.div
            className="about-content glass-card"

            initial={{ opacity: 0, y: 30 }}

            whileInView={{ opacity: 1, y: 0 }}

            viewport={{ once: true, amount: 0.2 }}

            transition={{ duration: 0.6 }}
          >

            <div className="about-icon">

              <Code2 size={25} />

            </div>

            <h3>

              Turning Ideas Into

              <span className="gradient-text">
                {" "}Digital Experiences.
              </span>

            </h3>

            <p>

              I'm an MCA graduate and a MERN Stack
              Developer with internship experience in
              building web applications.

              I enjoy working across both frontend and
              backend, creating responsive interfaces
              and connecting them with APIs and databases.

            </p>

            <p>

              My development interests include React.js,
              Node.js, Express.js and MongoDB.

              I'm continuously improving my skills by
              building practical projects and exploring
              modern web development.

            </p>


            {/* SMALL TAGS */}

            <div className="about-tags">

              <span>Full Stack Development</span>

              <span>Responsive Design</span>

              <span>REST APIs</span>

              <span>Problem Solving</span>

            </div>


            <a
              href="#contact"
              className="about-link"
            >

              Let's Connect

              <ArrowUpRight size={17} />

            </a>

          </motion.div>


          {/* RIGHT SIDE */}

          <div className="about-cards">

            {/* FRONTEND */}

            <motion.div
              className="about-card glass-card"

              initial={{ opacity: 0, x: 25 }}

              whileInView={{ opacity: 1, x: 0 }}

              viewport={{ once: true }}

              transition={{ duration: 0.5 }}
            >

              <div className="about-card-icon purple-icon">

                <Layers size={24} />

              </div>

              <div>

                <h3>Frontend Development</h3>

                <p>

                  Responsive interfaces with React.js,
                  JavaScript, HTML and CSS.

                </p>

              </div>

            </motion.div>


            {/* BACKEND */}

            <motion.div
              className="about-card glass-card"

              initial={{ opacity: 0, x: 25 }}

              whileInView={{ opacity: 1, x: 0 }}

              viewport={{ once: true }}

              transition={{
                duration: 0.5,
                delay: 0.1
              }}
            >

              <div className="about-card-icon blue-icon">

                <Server size={24} />

              </div>

              <div>

                <h3>Backend Development</h3>

                <p>

                  Server-side development and REST APIs
                  with Node.js and Express.js.

                </p>

              </div>

            </motion.div>


            {/* DATABASE */}

            <motion.div
              className="about-card glass-card"

              initial={{ opacity: 0, x: 25 }}

              whileInView={{ opacity: 1, x: 0 }}

              viewport={{ once: true }}

              transition={{
                duration: 0.5,
                delay: 0.2
              }}
            >

              <div className="about-card-icon green-icon">

                <Database size={24} />

              </div>

              <div>

                <h3>Database Integration</h3>

                <p>

                  Working with MongoDB, Mongoose
                  and MySQL.

                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </section>

  );

};


export default About;