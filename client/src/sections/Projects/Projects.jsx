import { motion } from "framer-motion";

import {
  FileText,
  ArrowUpRight,
  Code2,
  Layers,
  Sparkles,
  LayoutTemplate,
  Smartphone,
} from "lucide-react";

import "./Projects.css";


/* ================================
   PROJECTS DATA
================================ */

const projects = [
  {
    id: "resumify",

    number: "01",

    title: "Resumify",

    subtitle: "Online Resume Builder",

    category: "Featured Project",

    icon: FileText,

    description:
      "A resume-building web application designed to help users create professional resumes through customizable templates and a guided interface.",

    features: [
      {
        name: "Customizable Templates",
        icon: LayoutTemplate
      },
      {
        name: "Responsive Interface",
        icon: Smartphone
      },
      {
        name: "Resume Creation",
        icon: FileText
      }
    ],

    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ],

    github: "",

    live: ""
  }
];


/* ================================
   ANIMATION VARIANTS
================================ */

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};


const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};


/* ================================
   PROJECTS COMPONENT
================================ */

const Projects = () => {
  return (

    <section
      className="projects section"
      id="projects"
    >

      <div className="container">

        {/* SECTION HEADING */}

        <div className="section-heading">

          <span className="section-tag">
            04. MY WORK
          </span>

          <h2 className="section-title">

            Things I've

            <span className="gradient-text">
              {" "}Built.
            </span>

          </h2>

          <p className="section-description">

            Exploring ideas, solving problems and
            building meaningful digital experiences.

          </p>

        </div>


        {/* PROJECT GRID */}

        <motion.div
          className="projects-grid"

          variants={containerVariants}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.1
          }}
        >

          {projects.map((project) => {

            const ProjectIcon = project.icon;

            return (

              <motion.article
                className="project-card glass-card"

                key={project.id}

                variants={cardVariants}
              >

                {/* PROJECT VISUAL */}

                <div className="project-visual">

                  <div className="project-visual-glow"></div>

                  <span className="project-number">
                    /{project.number}
                  </span>

                  <div className="project-visual-content">

                    <motion.div
                      className="project-main-icon"

                      whileHover={{
                        rotate: 8,
                        scale: 1.1
                      }}
                    >

                      <ProjectIcon size={45} />

                    </motion.div>

                    <h3>
                      {project.title}
                    </h3>

                    <p>
                      {project.subtitle}
                    </p>

                  </div>

                  <div className="project-floating-icon">

                    <Code2 size={23} />

                  </div>

                  <div className="project-floating-icon">

                    <Layers size={23} />

                  </div>

                  <div className="project-floating-icon">

                    <Sparkles size={23} />

                  </div>

                </div>


                {/* PROJECT CONTENT */}

                <div className="project-content">

                  <div className="project-category">

                    <span></span>

                    {project.category}

                  </div>

                  <h3 className="project-title">

                    {project.title}

                    <span className="gradient-text">
                      {" "}— {project.subtitle}
                    </span>

                  </h3>


                  <p className="project-description">

                    {project.description}

                  </p>


                  {/* FEATURES */}

                  <div className="project-features">

                    {project.features.map((feature) => {

                      const FeatureIcon = feature.icon;

                      return (

                        <div
                          className="project-feature"

                          key={feature.name}
                        >

                          <FeatureIcon size={17} />

                          <span>
                            {feature.name}
                          </span>

                        </div>

                      );

                    })}

                  </div>


                  {/* TECHNOLOGIES */}

                  <div className="project-technologies">

                    {project.technologies.map((technology) => (

                      <span
                        className="project-tech"

                        key={technology}
                      >

                        {technology}

                      </span>

                    ))}

                  </div>


                  {/* PROJECT LINKS */}

                  {(project.github || project.live) && (

                    <div className="project-links">

                      {project.github && (

                        <a
                          href={project.github}

                          target="_blank"

                          rel="noopener noreferrer"

                          className="project-link"
                        >

                          <Code2 size={18} />

                          Source Code

                        </a>

                      )}

                      {project.live && (

                        <a
                          href={project.live}

                          target="_blank"

                          rel="noopener noreferrer"

                          className="project-link primary-link"
                        >

                          Live Demo

                          <ArrowUpRight size={18} />

                        </a>

                      )}

                    </div>

                  )}

                </div>

              </motion.article>

            );

          })}

        </motion.div>


        {/* BOTTOM NOTE */}

        <div className="projects-footer">

          <Sparkles size={18} />

          More projects in the making.

        </div>

      </div>

    </section>

  );
};


export default Projects;