import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import cors from "cors";

// Routes
import userRouter from "./backend/routes/userRoute";
import cropRouter from "./backend/routes/predictionRoute";
import chatRouter from "./backend/routes/chatRoute";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

async function startServer() {
  // Middleware
  app.use(express.json());
  app.use(cookieParser());
  app.use(morgan("dev"));
  app.use(cors({
    origin: true,
    credentials: true
  }));

  // Database Connection
  const MONGODB_URI = process.env.MONGODB_URI;
  
  if (MONGODB_URI) {
    try {
      await mongoose.connect(MONGODB_URI);
      console.log("Connected to MongoDB");
    } catch (err) {
      console.error("MongoDB Connection Error:", err);
    }
  }

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date() });
  });

  // Backend Routers
  app.use("/api/v1/users", userRouter);
  app.use("/api/v1/crops", cropRouter);
  app.use("/api/v1/ai", chatRouter);

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Error starting server:", err);
});
