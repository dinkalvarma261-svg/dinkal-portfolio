import { motion } from "framer-motion";

import {
  GraduationCap,
  CalendarDays,
  BookOpen,
  Award,
  ArrowUpRight
} from "lucide-react";

import "./Education.css";


/* ================================
   EDUCATION DATA
================================ */

const educationData = [
  {
    id: "mca",
    number: "01",
    shortName: "MCA",

    degree: "Master of Computer Applications",

    university: "Saurashtra University",

    duration: "Completed March 2026",

    status: "Graduate",

    description:
      "Postgraduate education in computer applications, software development and modern computing concepts.",

    subjects: [
      "Software Development",
      "Web Technologies",
      "Database Management"
    ],

    color: "purple"
  },

  {
    id: "bca",
    number: "02",
    shortName: "BCA",

    degree: "Bachelor of Computer Applications",

    university:
      "Hemchandracharya North Gujarat University (HNGU)",

    duration: "Completed",

    status: "Graduate",

    description:
      "Built a foundational understanding of computer applications, programming and software development.",

    subjects: [
      "Programming Fundamentals",
      "Computer Applications",
      "Database Concepts"
    ],

    color: "cyan"
  }
];


/* ================================
   ANIMATION VARIANTS
================================ */

const containerVariants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};


const cardVariants = {
  hidden: {
    opacity: 0,
    x: -30
  },

  visible: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};


/* ================================
   EDUCATION COMPONENT
================================ */

const Education = () => {
  return (

    <section
      className="education section"
      id="education"
    >

      <div className="container">

        {/* SECTION HEADING */}

        <div className="section-heading">

          <span className="section-tag">
            05. MY EDUCATION
          </span>

          <h2 className="section-title">

            Academic

            <span className="gradient-text">
              {" "}Journey.
            </span>

          </h2>

          <p className="section-description">

            The educational foundation behind my
            passion for technology and software development.

          </p>

        </div>


        {/* EDUCATION TIMELINE */}

        <motion.div
          className="education-timeline"

          variants={containerVariants}

          initial="hidden"

          whileInView="visible"

          viewport={{
            once: true,
            amount: 0.1
          }}
        >

          {educationData.map((education) => (

            <motion.article
              className={
                `education-card glass-card ${education.color}`
              }

              key={education.id}

              variants={cardVariants}
            >

              {/* DEGREE ICON */}

              <div className="education-icon">

                <GraduationCap size={30} />

              </div>


              {/* CARD CONTENT */}

              <div className="education-content">

                {/* TOP ROW */}

                <div className="education-top">

                  <span className="education-number">

                    /{education.number} — {education.shortName}

                  </span>

                  <span className="education-status">

                    <Award size={15} />

                    {education.status}

                  </span>

                </div>


                {/* DEGREE */}

                <h3 className="education-degree">

                  {education.degree}

                </h3>


                {/* UNIVERSITY */}

                <div className="education-university">

                  <BookOpen size={19} />

                  <span>
                    {education.university}
                  </span>

                </div>


                {/* DURATION */}

                <div className="education-duration">

                  <CalendarDays size={16} />

                  <span>
                    {education.duration}
                  </span>

                </div>


                {/* DESCRIPTION */}

                <p className="education-description">

                  {education.description}

                </p>


                {/* SUBJECTS */}

                <div className="education-subjects">

                  {education.subjects.map((subject) => (

                    <span
                      className="education-subject"

                      key={subject}
                    >

                      <ArrowUpRight size={15} />

                      {subject}

                    </span>

                  ))}

                </div>

              </div>

            </motion.article>

          ))}

        </motion.div>


        {/* FOOTER */}

        <div className="education-footer">

          <span></span>

          Learning never stops.

        </div>

      </div>

    </section>

  );
};


export default Education;