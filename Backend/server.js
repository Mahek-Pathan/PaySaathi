import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import seedLessons from "./seedLessons.js";

dotenv.config();

const port = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    await seedLessons();
    app.listen(port, () => {
      console.log(`PaySaathi backend listening on port ${port}`);
    });
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
};

startServer();