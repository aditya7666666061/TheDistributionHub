import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";
import dotenv from "dotenv";

dotenv.config();

const DEFAULT_PORT = Number(process.env.PORT) || 5000;

const startListening = (port, attempt = 0) => {
  try {
    const server = app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

    server.on("error", (error) => {
      if (error.code === "EADDRINUSE" && attempt < 5) {
        const nextPort = port + 1;
        console.warn(`Port ${port} is already in use, trying ${nextPort}...`);
        return startListening(nextPort, attempt + 1);
      }

      if (error.code === "EADDRINUSE") {
        console.error(`Port ${port} is already in use. Use a different PORT in .env or stop the process using it.`);
      } else {
        console.error("Server failed to start:", error);
      }
      process.exit(1);
    });
  } catch (error) {
    if (error.code === "EADDRINUSE" && attempt < 5) {
      const nextPort = port + 1;
      console.warn(`Port ${port} is already in use, trying ${nextPort}...`);
      return startListening(nextPort, attempt + 1);
    }

    console.error("Server failed to start:", error);
    process.exit(1);
  }
};

const startServer = async () => {
  try {
    await connectDB();
    console.log("Database connected successfully.");
  } catch (error) {
    console.error("Database connection failed:", error);
  }

  startListening(DEFAULT_PORT);
};

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Rejection:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

startServer();