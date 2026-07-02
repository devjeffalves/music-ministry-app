import express from "express";
import {
    getAllMusics,
    getMusicById,
    createMusic,
    updateMusic,
    deleteMusic
} from "../controllers/MusicsController.js";

const router = express.Router();

router.get("/", getAllMusics);
router.get("/:id", getMusicById);
router.post("/", createMusic);
router.put("/:id", updateMusic);
router.delete("/:id", deleteMusic);

export default router;
