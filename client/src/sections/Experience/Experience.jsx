import { motion } from "framer-motion";

import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Building2,
  CheckCircle2,
  Code2,
  Layers,
  Smartphone,
  ArrowRight,
  Monitor,
  Server,
  Database,
  Send,
  GitBranch,
  GitFork,
  Terminal
} from "lucide-react";

import "./Experience.css";


/* ================================
   EXPERIENCE DATA
================================ */

const experience = {
  role: "MERN Stack Developer Intern",
  company: "Lauruss Infoways Pvt. Ltd.",
  location: "Ahmedabad, India",
  duration: "December 2025 – June 2026",
  status: "Completed",

  description:
    "Completed a MERN Stack Developer internship with hands-on experience in full-stack web development and additional exposure to cross-platform mobile application development using Flutter, Node.js and Express.js.",

  primary: {
    title: "Primary Experience",
    subtitle: "MERN Stack Development",
    icon: Code2,

    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB"
    ]
  },

  additional: {
    title: "Additional Exposure",
    subtitle: "Cross-Platform Mobile Development",
    icon: Smartphone,

    skills: [
      "Flutter",
      "Android & iOS",
      "Node.js + Express.js",
      "Postman API Testing"
    ]
  },

  responsibilities: [
    "Worked on full-stack web application development using the MERN stack.",
    "Worked on cross-platform mobile application frontend development using Flutter.",
    "Worked with Node.js and Express.js for backend development.",
    "Worked on REST API development and integration.",
    "Tested and verified APIs using Postman."
  ],

  technologies: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Flutter",
    "Postman",
    "Git",
    "GitHub"
  ]
};


/* ================================
   DEVELOPMENT WORKFLOWS
================================ */

const workflows = [
  {
    id: "mern",
    number: "01",
    title: "MERN Development Workflow",
    description:
      "My web development workflow from the user interface to the backend API and database.",
    icon: Code2,
    color: "purple",

    steps: [
      {
        icon: Monitor,
        title: "Frontend UI",
        subtitle: "React.js",
        detail: "Components & User Interface"
      },
      {
        icon: Server,
        title: "Backend",
        subtitle: "Node.js + Express.js",
        detail: "Server & Application Logic"
      },
      {
        icon: GitFork,
        title: "REST APIs",
        subtitle: "Express.js",
        detail: "API Routes & Data Exchange"
      },
      {
        icon: Database,
        title: "Database",
        subtitle: "MongoDB",
        detail: "Data Storage"
      }
    ],

    testing: {
      icon: Send,
      title: "API Testing",
      description:
        "Postman is used to send requests and verify API responses."
    }
  },

  {
    id: "flutter",
    number: "02",
    title: "Flutter Development Workflow",
    description:
      "My additional exposure to mobile frontend development and backend API integration.",
    icon: Smartphone,
    color: "cyan",

    steps: [
      {
        icon: Smartphone,
        title: "Mobile Frontend",
        subtitle: "Flutter",
        detail: "Widgets & Mobile Interface"
      },
      {
        icon: Server,
        title: "Backend",
        subtitle: "Node.js + Express.js",
        detail: "Server & Application Logic"
      },
      {
        icon: GitFork,
        title: "REST APIs",
        subtitle: "Express.js",
        detail: "API Routes & Integration"
      },
      {
        icon: Layers,
        title: "Mobile Platforms",
        subtitle: "Android & iOS",
        detail: "Cross-Platform Targets"
      }
    ],

    testing: {
      icon: Send,
      title: "API Testing",
      description:
        "Postman is used to test backend endpoints and check responses."
    }
  }
];


/* ================================
   ANIMATION VARIANTS
================================ */

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.55,
      ease: "easeOut"
    }
  }
};

const stagger = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }
};


/* ================================
   WORKFLOW COMPONENT
================================ */

const WorkflowCard = ({ workflow }) => {
  const Icon = workflow.icon;
  const TestingIcon = workflow.testing.icon;

  return (
    <motion.div
      className={`workflow-card workflow-${workflow.color}`}
      variants={fadeUp}
    >

      {/* HEADER */}

      <div className="workflow-header">

        <div className="workflow-heading">

          <div className="workflow-main-icon">
            <Icon size={23} />
          </div>

          <div>
            <span className="workflow-number">
              WORKFLOW {workflow.number}
            </span>

            <h4>{workflow.title}</h4>
          </div>

        </div>

      </div>

      <p className="workflow-description">
        {workflow.description}
      </p>


      {/* WORKFLOW STEPS */}

      <div className="workflow-steps">

        {workflow.steps.map((step, index) => {

          const StepIcon = step.icon;

          return (
            <div
              className="workflow-step-wrapper"
              key={step.title}
            >

              <div className="workflow-step">

                <span className="workflow-step-number">
                  0{index + 1}
                </span>

                <div className="workflow-step-icon">
                  <StepIcon size={22} />
                </div>

                <h5>{step.title}</h5>

                <span className="workflow-step-tech">
                  {step.subtitle}
                </span>

                <p>{step.detail}</p>

              </div>

              {index !== workflow.steps.length - 1 && (
                <ArrowRight
                  className="workflow-arrow"
                  size={18}
                  aria-hidden="true"
                />
              )}

            </div>
          );

        })}

      </div>


      {/* API TESTING */}

      <div className="workflow-testing">

        <div className="workflow-testing-icon">
          <TestingIcon size={19} />
        </div>

        <div>
          <h5>{workflow.testing.title}</h5>

          <p>
            {workflow.testing.description}
          </p>
        </div>

      </div>

    </motion.div>
  );
};


/* ================================
   EXPERIENCE COMPONENT
================================ */

const Experience = () => {

  const PrimaryIcon = experience.primary.icon;
  const AdditionalIcon = experience.additional.icon;

  return (

    <section
      className="experience section"
      id="experience"
    >

      <div className="container">


        {/* SECTION HEADER */}

        <motion.div
          className="section-header experience-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >

          <span className="section-label">
            <span className="section-number">
              03.
            </span>

            EXPERIENCE
          </span>

          <h2 className="section-title">
            Learning Through{" "}
            <span className="gradient-text">
              Real-World Work.
            </span>
          </h2>

          <p className="section-description">
            My internship journey in full-stack web development,
            with additional exposure to mobile application
            development.
          </p>

        </motion.div>


        {/* EXPERIENCE TIMELINE */}

        <div className="experience-timeline">

          <div className="experience-timeline-icon">
            <BriefcaseBusiness size={23} />
          </div>


          {/* EXPERIENCE CARD */}

          <motion.div
            className="experience-card glass-card"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >


            {/* STATUS AND DATE */}

            <div className="experience-top">

              <span className="experience-status">
                <CheckCircle2 size={15} />
                {experience.status}
              </span>

              <span className="experience-date">
                <CalendarDays size={17} />
                {experience.duration}
              </span>

            </div>


            {/* ROLE */}

            <h3 className="experience-role">
              {experience.role}
            </h3>


            {/* COMPANY */}

            <div className="experience-company">

              <Building2 size={21} />

              <span>{experience.company}</span>

            </div>


            {/* META */}

            <div className="experience-meta">

              <span>
                <MapPin size={16} />
                {experience.location}
              </span>

              <span className="experience-meta-dot">
                •
              </span>

              <span>
                Internship
              </span>

            </div>


            {/* DESCRIPTION */}

            <p className="experience-description">
              {experience.description}
            </p>


            {/* EXPERIENCE AREAS */}

            <div className="experience-focus-grid">


              {/* PRIMARY EXPERIENCE */}

              <div className="experience-focus-card primary-focus">

                <div className="experience-focus-top">

                  <div className="experience-focus-icon">
                    <PrimaryIcon size={23} />
                  </div>

                  <span className="experience-focus-label">
                    PRIMARY EXPERIENCE
                  </span>

                </div>

                <h4>
                  {experience.primary.subtitle}
                </h4>

                <div className="experience-focus-skills">

                  {experience.primary.skills.map(
                    (skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    )
                  )}

                </div>

              </div>


              {/* ADDITIONAL EXPOSURE */}

              <div className="experience-focus-card additional-focus">

                <div className="experience-focus-top">

                  <div className="experience-focus-icon">
                    <AdditionalIcon size={23} />
                  </div>

                  <span className="experience-focus-label">
                    ADDITIONAL EXPOSURE
                  </span>

                </div>

                <h4>
                  {experience.additional.subtitle}
                </h4>

                <div className="experience-focus-skills">

                  {experience.additional.skills.map(
                    (skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    )
                  )}

                </div>

              </div>

            </div>


            {/* RESPONSIBILITIES */}

            <div className="experience-responsibilities">

              <h4>
                <Terminal size={19} />
                Technical Responsibilities
              </h4>

              <ul>

                {experience.responsibilities.map(
                  (responsibility) => (

                    <li key={responsibility}>

                      <CheckCircle2 size={17} />

                      <span>
                        {responsibility}
                      </span>

                    </li>

                  )
                )}

              </ul>

            </div>


            {/* TECHNOLOGIES */}

            <div className="experience-tech-section">

              <h4>
                <Code2 size={19} />
                Technologies & Tools
              </h4>

              <div className="experience-technologies">

                {experience.technologies.map(
                  (technology) => (

                    <span
                      className="experience-tech"
                      key={technology}
                    >
                      {technology}
                    </span>

                  )
                )}

              </div>

            </div>

          </motion.div>

        </div>


        {/* WORKFLOWS */}

        <motion.div
          className="experience-workflows"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
        >

          <motion.div
            className="experience-workflows-header"
            variants={fadeUp}
          >

            <span className="experience-workflow-label">
              <GitBranch size={17} />
              DEVELOPMENT PROCESS
            </span>

            <h3>
              How I <span>Work.</span>
            </h3>

            <p>
              A technical overview of the workflows I worked
              with during my internship.
            </p>

          </motion.div>


          {/* BOTH WORKFLOWS */}

          <div className="experience-workflow-grid">

            {workflows.map((workflow) => (

              <WorkflowCard
                key={workflow.id}
                workflow={workflow}
              />

            ))}

          </div>

        </motion.div>


        {/* FOOTER */}

        <motion.div
          className="experience-footer"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >

          <span></span>

          <p>
            Internship completed • Focused on MERN Stack Developer
            opportunities.
          </p>

        </motion.div>

      </div>

    </section>
  );
};

export default Experience;