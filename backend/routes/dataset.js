import express from "express";
import { loadDataset } from "../utils/loadDataset.js";

const router = express.Router();

router.get("/", (req, res) => {
  const dataset = loadDataset();
  res.json({ success: true, dataset });
});

export default router;
