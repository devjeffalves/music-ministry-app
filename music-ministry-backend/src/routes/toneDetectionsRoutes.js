import express from "express";
import { getAllToneDetections, createToneDetection } from "../controllers/toneDetectionsController.js";

const router = express.Router();

router.get("/", getAllToneDetections);
router.post("/", createToneDetection);

export default router;
