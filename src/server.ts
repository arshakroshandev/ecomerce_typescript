import dotenv from "dotenv";
import app from "./app";
import { connectDb } from "./config/db";
import { connectRedis } from "./config/redis";

dotenv.config();

const PORT = process.env.PORT || 3000;
const startServer = async () => {
  try {
    await connectDb();
    await connectRedis();
    const server = app.listen(PORT, () =>
      console.log("Server Running on Port", PORT),
    );

    process.on("SIGTERM", () => {
      console.log("SIGTERM recieved, shutting down gracefully");
      server.close(() => {
        console.log("Server closed");
        process.exit(0);
      });
    });

    process.on("SIGINT", () => {
      console.log("SIGINT recieved, shutting down gracefully");
      server.close(() => {
        console.log("Server closed");
        process.exit(0);
      });
    });
  } catch (error) {
    console.log("Failed to start server", error);
    process.exit(1);
  }
};

startServer();
