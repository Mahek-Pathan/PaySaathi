import cors from "cors";
import express from "express";
import createLessonsRouter from "./routes/lessons.js";
import healthRouter from "./routes/health.js";

const createApp = ({ LessonModel } = {}) => {
  const app = express();
  const frontendOrigin =
    process.env.FRONTEND_ORIGIN || "http://localhost:5173";

  app.use(cors({ origin: frontendOrigin }));
  app.use("/api", healthRouter);
  app.use("/api/lessons", createLessonsRouter({ LessonModel }));

  return app;
};

export { createApp };

export default createApp();
