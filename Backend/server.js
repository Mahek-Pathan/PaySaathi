import dotenv from "dotenv";
dotenv.config();

import session from "express-session";
import MongoStore from "connect-mongo";
import { createApp } from "./app.js";
import connectDB from "./config/db.js";
import seedLessons from "./seedLessons.js";

const port = process.env.PORT || 5000;
const isProduction = process.env.NODE_ENV === "production";

const startServer = async () => {
  try {
    if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
      throw new Error("SESSION_SECRET must be set to a random value of at least 32 characters.");
    }
    await connectDB();
    await seedLessons();

    const sessionMiddleware = session({
      name: "paysaathi.sid",
      secret: process.env.SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI,
        collectionName: "sessions",
        ttl: 60 * 60 * 24 * 7,
      }),
      cookie: {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        maxAge: 1000 * 60 * 60 * 24 * 7,
      },
    });

    const app = createApp({ sessionMiddleware });
    app.listen(port, () => console.log(`PaySaathi backend listening on port ${port}`));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
};

startServer();
