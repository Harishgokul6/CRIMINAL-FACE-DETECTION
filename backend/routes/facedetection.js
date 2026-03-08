import express from "express";
import { detectFace } from "../utils/preprocessing.js";

const router = express.Router();

// Simple GET route for testing
router.get("/", (req, res) => {
  res.json({ success: true, message: "Face API is working" });
});

// Actual POST route for detection
router.post("/detect", async (req, res) => {
  try {
    const { image } = req.body;
    const faces = await detectFace(image);
    res.json({ success: true, faces });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

export default router;
