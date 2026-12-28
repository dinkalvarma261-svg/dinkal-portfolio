const Contact = require("../models/Contact");

const nodemailer = require("nodemailer");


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

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

        message:
          "Message must contain at least 10 characters."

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
       SEND EMAIL NOTIFICATION
    ================================ */

    try {

      /* CHECK EMAIL CONFIGURATION */

      if (
        !process.env.EMAIL_USER ||
        !process.env.EMAIL_PASS ||
        !process.env.EMAIL_TO
      ) {

        throw new Error(
          "Email credentials are missing in .env"
        );

      }


      /* CREATE GMAIL TRANSPORTER */

      const transporter = nodemailer.createTransport({

        service: "gmail",

        auth: {

          user: process.env.EMAIL_USER,

          pass: process.env.EMAIL_PASS

        },

        connectionTimeout: 15000,

        greetingTimeout: 10000,

        socketTimeout: 20000

      });


      /* SEND EMAIL */

      const info = await transporter.sendMail({

        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,

        to: process.env.EMAIL_TO,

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
click the Reply button in Gmail.
        `

      });


      console.log(

        "Gmail notification sent successfully!"

      );

      console.log(

        "Email Message ID:",

        info.messageId

      );


      /* ================================
         SUCCESS RESPONSE
      ================================ */

      return res.status(201).json({

        success: true,

        message:
          "Your message has been received successfully."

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

        message:
          "Your message was saved, but email notification could not be sent."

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

      message:
        "Something went wrong. Please try again later."

    });

  }

};


/* ================================
   EXPORT CONTROLLER
================================ */

module.exports = {

  createContact

};