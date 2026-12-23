import cors from "cors";
import express from "express";
import createLessonsRouter from "./routes/lessons.js";
import authRouter from "./routes/auth.js";
import profileRouter from "./routes/profile.js";
import transactionsRouter from "./routes/transactions.js";
import healthRouter from "./routes/health.js";

const createApp = ({ LessonModel, sessionMiddleware } = {}) => {
  const app = express();
  app.set("trust proxy", 1);
  const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

  app.use(cors({ origin: frontendOrigin, credentials: true }));
  app.use(express.json({ limit: "20kb" }));
  if (sessionMiddleware) app.use(sessionMiddleware);
  app.use("/api", healthRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/profile", profileRouter);
  app.use("/api/lessons", createLessonsRouter({ LessonModel }));
  app.use("/api/transactions", transactionsRouter);

  return app;
};

export { createApp };
export default createApp();
