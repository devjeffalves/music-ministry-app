import express from "express";
import {
    getAllMusicians,
    getMusicianById,
    createMusician,
    updateMusician,
    deleteMusician
} from "../controllers/musiciansController.js";

const router = express.Router();

router.get("/", getAllMusicians);
router.get("/:id", getMusicianById);
router.post("/", createMusician);
router.put("/:id", updateMusician);
router.delete("/:id", deleteMusician);

export default router;
