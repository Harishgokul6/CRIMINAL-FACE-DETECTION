// backend/server.js
import express from "express";
import cors from "cors";
import { ENV } from "./config/env.js";

// Import routes
import faceDetectionRoutes from "./routes/facedetection.js";
import datasetRoutes from "./routes/dataset.js";

const app = express();

// Middleware
app.use(cors());          // Allow requests from frontend
app.use(express.json());  // Parse JSON bodies

// Routes
app.use("/api/face", faceDetectionRoutes);
app.use("/api/dataset", datasetRoutes);

// Start server
app.listen(ENV.PORT, () => {
  console.log(`Server running on port ${ENV.PORT}`);
});

