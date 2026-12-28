import { useState } from "react";
import { motion } from "framer-motion";

import {
  Send,
  User,
  Mail,
  MessageSquare,
  FileText,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  LoaderCircle
} from "lucide-react";

import "./Contact.css";


/* ================================
   LINKEDIN ICON
================================ */

const LinkedInIcon = ({ size = 22 }) => (

  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >

    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.476-.9 1.637-1.852 3.37-1.852 3.601 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />

  </svg>
);


/* ================================
   INITIAL FORM
================================ */

const initialForm = {

  name: "",

  email: "",

  subject: "",

  message: ""

};


/* ================================
   JOB ROLES
================================ */

const roles = [

  "MERN Stack Developer",

  "Full Stack Developer",

  "React.js Developer",

  "Node.js Developer"

];


/* ================================
   API URL
================================ */

const API_URL = import.meta.env.VITE_API_URL;


/* ================================
   CONTACT COMPONENT
================================ */

const Contact = () => {

  const [formData, setFormData] = useState(initialForm);

  const [status, setStatus] = useState("idle");

  const [feedback, setFeedback] = useState("");


  /* ================================
     HANDLE INPUT CHANGE
  ================================ */

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({

      ...previous,

      [name]: value

    }));

    if (
      status === "error" ||
      status === "success"
    ) {

      setStatus("idle");

      setFeedback("");

    }

  };


  /* ================================
     HANDLE FORM SUBMIT
  ================================ */

  const handleSubmit = async (event) => {

    event.preventDefault();


    /* PREVENT DUPLICATE REQUEST */

    if (status === "loading") return;


    const {
      name,
      email,
      subject,
      message
    } = formData;


    const cleanName = name.trim();

    const cleanEmail = email.trim();

    const cleanSubject = subject.trim();

    const cleanMessage = message.trim();


    const fail = (text) => {

      setStatus("error");

      setFeedback(text);

    };


    /* ================================
       EMPTY FIELD VALIDATION
    ================================ */

    if (
      !cleanName ||
      !cleanEmail ||
      !cleanSubject ||
      !cleanMessage
    ) {

      fail("Please fill in all fields.");

      return;

    }


    /* ================================
       EMAIL VALIDATION
    ================================ */

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(cleanEmail)) {

      fail("Please enter a valid email address.");

      return;

    }


    /* ================================
       MESSAGE LENGTH VALIDATION
    ================================ */

    if (cleanMessage.length < 10) {

      fail("Message must contain at least 10 characters.");

      return;

    }


    /* ================================
       API CONFIGURATION CHECK
    ================================ */

    if (!API_URL) {

      fail(
        "Contact service is not configured yet. Please connect with me on LinkedIn."
      );

      return;

    }


    /* ================================
       START LOADING
    ================================ */

    setStatus("loading");

    setFeedback("");


    try {

      /* ================================
         SEND REQUEST TO BACKEND
      ================================ */

      const response = await fetch(

        `${API_URL}/api/contact`,

        {

          method: "POST",

          headers: {

            "Content-Type": "application/json"

          },

          body: JSON.stringify({

            name: cleanName,

            email: cleanEmail,

            subject: cleanSubject,

            message: cleanMessage

          })

        }

      );


      /* ================================
         CONVERT RESPONSE INTO JSON
      ================================ */

      const data = await response.json();


      /* ================================
         CHECK SERVER RESPONSE
      ================================ */

      if (!response.ok || !data.success) {

        throw new Error(

          data.message ||
          "Unable to send your message."

        );

      }


      /* ================================
         SUCCESS
      ================================ */

      setStatus("success");

      setFeedback(
        data.message ||
        "Your message has been received successfully. Thank you for reaching out!"
      );


      /* RESET FORM */

      setFormData(initialForm);

    } catch (error) {

      /* ================================
         ERROR HANDLING
      ================================ */

      console.error(

        "Contact API Error:",

        error

      );

      setStatus("error");

      setFeedback(

        error instanceof TypeError

          ? "Unable to connect to the server. Please try again or connect with me on LinkedIn."

          : error.message ||
            "Something went wrong. Please try again."

      );

    }

  };


  /* ================================
     CONTACT UI
  ================================ */

  return (

    <section

      className="contact-section"

      id="contact"

    >

      <div className="container">


        {/* ================================
            SECTION HEADER
        ================================ */}

        <motion.div

          className="section-header contact-header"

          initial={{ opacity: 0, y: 25 }}

          whileInView={{ opacity: 1, y: 0 }}

          viewport={{ once: true, amount: 0.2 }}

          transition={{ duration: 0.6 }}

        >

          <span className="section-tag">

            06. Contact

          </span>


          <h2 className="section-title">

            Let’s Build Something{" "}

            <span className="gradient-text">

              Together.

            </span>

          </h2>


          <p className="section-description">

            I’m actively looking for full-time opportunities in

            MERN Stack, Full Stack, React.js and Node.js

            development. Let’s connect and build meaningful

            digital experiences.

          </p>

        </motion.div>


        {/* ================================
            CONTACT GRID
        ================================ */}

        <div className="contact-grid">


          {/* ================================
              LEFT SIDE
          ================================ */}

          <motion.div

            className="contact-info"

            initial={{ opacity: 0, x: -30 }}

            whileInView={{ opacity: 1, x: 0 }}

            viewport={{ once: true, amount: 0.2 }}

            transition={{ duration: 0.6 }}

          >

            <div className="contact-info-card glass-card">


              {/* AVAILABILITY */}

              <div className="contact-availability">

                <span className="contact-status-dot" />

                Open to full-time opportunities

              </div>


              {/* HEADING */}

              <h3>

                Looking for a developer?

                <span className="gradient-text">

                  {" "}Let's connect.

                </span>

              </h3>


              {/* DESCRIPTION */}

              <p>

                I’m an MCA graduate with MERN Stack internship

                experience, seeking full-time opportunities

                where I can contribute, learn and grow as a

                web developer.

              </p>


              {/* ROLE TAGS */}

              <div className="contact-role-tags">

                {roles.map((role) => (

                  <span key={role}>

                    {role}

                  </span>

                ))}

              </div>


              {/* LINKEDIN */}

              <a

                href="https://www.linkedin.com/in/dinkalvarma/"

                target="_blank"

                rel="noopener noreferrer"

                className="contact-link-card"

              >

                <div className="contact-link-icon">

                  <LinkedInIcon />

                </div>


                <div className="contact-link-text">

                  <span>

                    LinkedIn

                  </span>

                  <strong>

                    Let’s connect

                  </strong>

                </div>


                <ArrowUpRight

                  size={20}

                  className="contact-link-arrow"

                />

              </a>


              {/* CONTACT FORM INFO */}

              <div className="contact-message-info">

                <div className="contact-link-icon message-icon">

                  <MessageSquare size={22} />

                </div>


                <div className="contact-link-text">

                  <span>

                    Send a message

                  </span>

                  <strong>

                    Use the contact form

                  </strong>

                </div>

              </div>

            </div>


            {/* DECORATION */}

           
          </motion.div>


          {/* ================================
              RIGHT SIDE - CONTACT FORM
          ================================ */}

          <motion.div

            className="contact-form-card glass-card"

            initial={{ opacity: 0, x: 30 }}

            whileInView={{ opacity: 1, x: 0 }}

            viewport={{ once: true, amount: 0.2 }}

            transition={{ duration: 0.6 }}

          >


            {/* FORM HEADING */}

            <div className="contact-form-heading">

              <div className="contact-form-heading-icon">

                <Send size={23} />

              </div>


              <div>

                <h3>

                  Send me a message

                </h3>


                <p>

                  Have a job opportunity or want to connect?

                  I'd love to hear from you.

                </p>

              </div>

            </div>


            {/* ================================
                FORM
            ================================ */}

            <form

              className="contact-form"

              onSubmit={handleSubmit}

              noValidate

            >


              {/* ================================
                  NAME
              ================================ */}

              <div className="form-group">

                <label htmlFor="contact-name">

                  Your Name

                </label>


                <div className="input-wrapper">

                  <User size={19} />

                  <input

                    type="text"

                    id="contact-name"

                    name="name"

                    placeholder="John Doe"

                    value={formData.name}

                    onChange={handleChange}

                    maxLength={80}

                    autoComplete="name"

                    required

                  />

                </div>

              </div>


              {/* ================================
                  EMAIL
              ================================ */}

              <div className="form-group">

                <label htmlFor="contact-email">

                  Email Address

                </label>


                <div className="input-wrapper">

                  <Mail size={19} />

                  <input

                    type="email"

                    id="contact-email"

                    name="email"

                    placeholder="john@example.com"

                    value={formData.email}

                    onChange={handleChange}

                    maxLength={120}

                    autoComplete="email"

                    required

                  />

                </div>

              </div>


              {/* ================================
                  SUBJECT
              ================================ */}

              <div className="form-group">

                <label htmlFor="contact-subject">

                  Subject

                </label>


                <div className="input-wrapper">

                  <FileText size={19} />

                  <input

                    type="text"

                    id="contact-subject"

                    name="subject"

                    placeholder="Job opportunity / Project"

                    value={formData.subject}

                    onChange={handleChange}

                    maxLength={120}

                    required

                  />

                </div>

              </div>


              {/* ================================
                  MESSAGE
              ================================ */}

              <div className="form-group">

                <label htmlFor="contact-message">

                  Your Message

                </label>


                <div className="input-wrapper textarea-wrapper">

                  <MessageSquare size={19} />

                  <textarea

                    id="contact-message"

                    name="message"

                    placeholder="Tell me about your opportunity..."

                    rows={5}

                    value={formData.message}

                    onChange={handleChange}

                    maxLength={1000}

                    required

                  />

                </div>


                {/* MESSAGE COUNTER */}

                <span className="message-counter">

                  {formData.message.length}/1000

                </span>

              </div>


              {/* ================================
                  SUCCESS / ERROR FEEDBACK
              ================================ */}

              {feedback && (

                <div

                  className={`form-feedback ${status}`}

                  role={status === "error" ? "alert" : "status"}

                  aria-live="polite"

                >

                  {status === "success" ? (

                    <CheckCircle2 size={19} />

                  ) : (

                    <AlertCircle size={19} />

                  )}


                  <span>

                    {feedback}

                  </span>

                </div>

              )}


              {/* ================================
                  SUBMIT BUTTON
              ================================ */}

              <button

                type="submit"

                className="contact-submit-btn"

                disabled={status === "loading"}

              >

                {status === "loading" ? (

                  <>

                    <LoaderCircle

                      size={20}

                      className="contact-spinner"

                    />

                    Sending...

                  </>

                ) : (

                  <>

                    Send Message

                    <Send size={19} />

                  </>

                )}

              </button>

            </form>

          </motion.div>

        </div>

      </div>

    </section>

  );

};


/* ================================
   EXPORT
================================ */

export default Contact;