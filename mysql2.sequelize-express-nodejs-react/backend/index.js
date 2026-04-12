import express from "express";
import cors from "cors";
import session from "express-session";
import dontenv from "dotenv";
import { db } from "./config/database.js";
dontenv.config();
const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SECRET_SESSION,
    resave: true,
    saveUninitialized: true,
    cookie: {
      secure: "auto",
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    },
  })
);
const PORT = process.env.PORT || 3000;
const startServer = async () => {
  try {
    await db.authenticate();
    //console.info("Database connected successfully.");
    // Sync models to the database WITHOUT dropping tables.Use { force: true } to drop and recreate tables.
    if (process.env.NODE_ENV === "development") {
      await db.sync({ force: true }); // only in development, don't use in production
    }

    //console.info("Database synchronized successfully.");
    app.listen(PORT, () => {
      //console.info(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    throw error.message;
    //console.info("Database connection failed:", error);
  }
};

startServer();
