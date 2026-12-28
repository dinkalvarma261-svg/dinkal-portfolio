const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(

  {

    name: {

      type: String,

      required: [true, "Name is required"],

      trim: true,

      maxlength: [80, "Name cannot exceed 80 characters"]

    },

    email: {

      type: String,

      required: [true, "Email is required"],

      trim: true,

      lowercase: true,

      maxlength: [120, "Email cannot exceed 120 characters"],

      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email"
      ]

    },

    subject: {

      type: String,

      required: [true, "Subject is required"],

      trim: true,

      maxlength: [120, "Subject cannot exceed 120 characters"]

    },

    message: {

      type: String,

      required: [true, "Message is required"],

      trim: true,

      maxlength: [1000, "Message cannot exceed 1000 characters"]

    }

  },

  {

    timestamps: true

  }

);

const Contact = mongoose.model(
  "Contact",
  contactSchema
);

module.exports = Contact;