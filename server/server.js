const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

const contactRoutes = require("./routes/contactRoutes");


/* ================================
   ENVIRONMENT CONFIG
================================ */

dotenv.config();


/* ================================
   EXPRESS APP
================================ */

const app = express();


/* ================================
   MIDDLEWARE
================================ */

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
  })
);

app.use(express.json({ limit: "20kb" }));


/* ================================
   ROOT ROUTE
================================ */

app.get("/", (req, res) => {

  res.status(200).json({

    success: true,

    message: "Portfolio API is running 🚀"

  });

});


/* ================================
   API ROUTES
================================ */

app.use("/api/contact", contactRoutes);


/* ================================
   NOT FOUND ROUTE
================================ */

app.use((req, res) => {

  res.status(404).json({

    success: false,

    message: "Route not found"

  });

});


/* ================================
   START SERVER
================================ */

const PORT = process.env.PORT || 5000;

const startServer = async () => {

  try {

    await connectDB();

    app.listen(PORT, () => {

      console.log(
        `Server running on http://localhost:${PORT}`
      );

    });

  } catch (error) {

    console.error(
      `Server Error: ${error.message}`
    );

    process.exit(1);

  }
};

startServer();