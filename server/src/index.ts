// server/src/index.ts
import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

import "./config/firebase.js";
import userRoutes from "./routes/userRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import battleRoutes from "./routes/battleRoutes.js";
import moduleRoutes from "./routes/moduleRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Routes
app.use("/api/user", userRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/battle", battleRoutes);
app.use("/api/modules", moduleRoutes);

// Endpoint Health Check
app.get("/api/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "success",
    message: "Server Edungeon berjalan dengan baik",
    timestamp: new Date().toISOString(),
  });
});

app.listen(Number(PORT), "0.0.0.0", () => {
  console.log(`[SERVER] Running on http://localhost:${PORT} and http://0.0.0.0:${PORT}`);
});
