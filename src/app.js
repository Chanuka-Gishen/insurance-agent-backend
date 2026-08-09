import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Insurance Tracker API is running",
  });
});

app.use("/api/auth", authRouter);

export default app;
