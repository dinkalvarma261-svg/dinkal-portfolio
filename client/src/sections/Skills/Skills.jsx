import { motion } from "framer-motion";

import {
  Code2,
  Server,
  Database,
  Wrench,
  Palette,
  FileCode2,
  Globe,
  Braces,
  Layers,
  Cpu,
  Network,
  Leaf,
  Table2,
  GitBranch,
  Terminal,
  Send,
  Monitor,
  Sparkles,
  Smartphone,
  Bot,
  BrainCircuit
} from "lucide-react";

import "./Skills.css";


/* ================================
   SKILLS DATA
================================ */

const skillCategories = [

  {
    id: "frontend",
    number: "01",
    title: "Frontend",
    description: "Building interactive and responsive interfaces.",
    icon: Monitor,
    color: "purple",

    skills: [
      { name: "HTML5", icon: Globe },
      { name: "CSS3", icon: Palette },
      { name: "JavaScript", icon: Braces },
      { name: "React.js", icon: Layers }
    ]
  },

  {
    id: "backend",
    number: "02",
    title: "Backend",
    description: "Creating server-side logic and APIs.",
    icon: Server,
    color: "blue",

    skills: [
      { name: "Node.js", icon: Cpu },
      { name: "Express.js", icon: Server },
      { name: "REST API", icon: Network }
    ]
  },

  {
    id: "database",
    number: "03",
    title: "Database",
    description: "Managing and integrating application data.",
    icon: Database,
    color: "green",

    skills: [
      { name: "MongoDB", icon: Leaf },
      { name: "Mongoose", icon: Database },
      { name: "MySQL", icon: Table2 }
    ]
  },

  {
    id: "tools",
    number: "04",
    title: "Tools & Workflow",
    description: "Tools I use during development and testing.",
    icon: Wrench,
    color: "orange",

    skills: [
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Code2 },
      { name: "Postman", icon: Send },
      { name: "VS Code", icon: Terminal }
    ]
  },

  {
    id: "design",
    number: "05",
    title: "UI & Libraries",
    description: "Creating smooth and adaptive user experiences.",
    icon: Palette,
    color: "pink",

    skills: [
      { name: "Framer Motion", icon: Sparkles },
      { name: "Responsive Design", icon: Smartphone },
      { name: "JSX", icon: FileCode2 }
    ]
  },


  /* ================================
     NEW AI TOOLS BOX
  ================================ */

  {
    id: "ai-tools",
    number: "06",
    title: "AI Tools",
    description: "AI tools I use for coding, debugging and learning.",
    icon: Bot,
    color: "cyan",

    skills: [
      {
        name: "OpenAI Codex",
        icon: Code2
      },
      {
        name: "Claude",
        icon: BrainCircuit
      },
      {
        name: "Cursor",
        icon: Terminal
      },
      {
        name: "GitHub Copilot",
        icon: Bot
      },
      {
        name: "Perplexity",
        icon: Globe
      }
    ]
  }

];


/* ================================
   ANIMATION VARIANTS
================================ */

const containerVariants = {

  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12
    }
  }

};


const cardVariants = {

  hidden: {
    opacity: 0,
    y: 30
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }

};


/* ================================
   SKILLS COMPONENT
================================ */

const Skills = () => {

  return (

    <section
      className="skills section"
      id="skills"
    >

      <div className="container">

        {/* SECTION HEADING */}

        <div className="section-heading">

          <span className="section-tag">
            02. MY SKILLS
          </span>

          <h2 className="section-title">

            My Technical

            <span className="gradient-text">
              {" "}Arsenal.
            </span>

          </h2>

          <p className="section-description">

            Technologies and tools I use to turn
            ideas into functional digital experiences.

          </p>

        </div>


        {/* SKILLS GRID */}

        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1
          }}
        >

          {skillCategories.map((category) => {

            const CategoryIcon = category.icon;

            return (

              <motion.article
                className={`skill-card glass-card ${category.color}`}
                key={category.id}
                variants={cardVariants}
              >

                {/* CARD HEADER */}

                <div className="skill-card-header">

                  <div className="skill-category-icon">

                    <CategoryIcon size={25} />

                  </div>

                  <span className="skill-number">
                    /{category.number}
                  </span>

                </div>


                {/* TITLE */}

                <h3>{category.title}</h3>

                <p>{category.description}</p>


                {/* SKILL ITEMS */}

                <div className="skill-items">

                  {category.skills.map((skill) => {

                    const SkillIcon = skill.icon;

                    return (

                      <div
                        className="skill-item"
                        key={skill.name}
                      >

                        <SkillIcon size={17} />

                        <span>{skill.name}</span>

                      </div>

                    );

                  })}

                </div>

              </motion.article>

            );

          })}

        </motion.div>


        {/* BOTTOM NOTE */}

        <div className="skills-footer">

          <span className="skills-footer-dot"></span>

          Always learning. Always building.

        </div>

      </div>

    </section>

  );

};


export default Skills;