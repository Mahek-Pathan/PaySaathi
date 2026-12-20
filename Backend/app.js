import cors from "cors";
import express from "express";
import healthRouter from "./routes/health.js";

const app = express();
const frontendOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.use(cors({ origin: frontendOrigin }));
app.use("/api", healthRouter);

export default app;
