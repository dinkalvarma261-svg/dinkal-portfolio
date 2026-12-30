
const Contact = require("../models/Contact");
const { Resend } = require("resend");

/* ================================
   CREATE CONTACT MESSAGE
================================ */

const createContact = async (req, res) => {
  try {
    const {
      name,
      email,
      subject,
      message
    } = req.body || {};

    /* ================================
       EMPTY FIELD VALIDATION
    ================================ */

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields."
      });
    }

    /* ================================
       CLEAN DATA
    ================================ */

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    /* ================================
       EMAIL VALIDATION
    ================================ */

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    /* ================================
       MESSAGE VALIDATION
    ================================ */

    if (cleanMessage.length < 10) {
      return res.status(400).json({
        success: false,
        message: "Message must contain at least 10 characters."
      });
    }

    /* ================================
       SAVE TO MONGODB
    ================================ */

    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage
    });

    console.log(
      "Contact saved to MongoDB:",
      contact._id
    );

    /* ================================
       SEND EMAIL USING RESEND
    ================================ */

    try {
      if (!process.env.RESEND_API_KEY) {
        throw new Error("RESEND_API_KEY is missing in Render.");
      }

      if (!process.env.EMAIL_TO) {
        throw new Error("EMAIL_TO is missing in Render.");
      }

      const resend = new Resend(
        process.env.RESEND_API_KEY
      );

      const { data, error } = await resend.emails.send({
        from: "Portfolio Contact <onboarding@resend.dev>",

        to: [process.env.EMAIL_TO],

        replyTo: cleanEmail,

        subject: `Portfolio Contact: ${cleanSubject}`,

        text: `
You have received a new message
from your portfolio website.

Name: ${cleanName}

Email: ${cleanEmail}

Subject: ${cleanSubject}

Message:

${cleanMessage}

--------------------------------

To contact the sender,
simply reply to this email.
        `
      });

      if (error) {
        console.error("Resend API Error:", error);
        throw new Error(error.message);
      }

      console.log(
        "Resend email sent successfully!"
      );

      console.log(
        "Resend Email ID:",
        data.id
      );

      /* ================================
         SUCCESS RESPONSE
      ================================ */

      return res.status(201).json({
        success: true,
        message: "Your message has been received successfully."
      });

    } catch (mailError) {
      /* ================================
         EMAIL ERROR
         DATABASE ALREADY SAVED
      ================================ */

      console.error(
        "Email sending failed:",
        mailError.message
      );

      return res.status(201).json({
        success: true,
        message: "Your message was saved, but email notification could not be sent."
      });
    }

  } catch (error) {
    console.error(
      "Contact Error:",
      error.message
    );

    /* ================================
       MONGOOSE VALIDATION ERROR
    ================================ */

    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors)
          .map((item) => item.message)
          .join(", ")
      });
    }

    /* ================================
       SERVER ERROR
    ================================ */

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later."
    });
  }
};

/* ================================
   EXPORT CONTROLLER
================================ */

module.exports = {
  createContact
};
