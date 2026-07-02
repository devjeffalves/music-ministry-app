import express from "express";
import {
    getAllRepertoires,
    createRepertoire,
    updateRepertoire,
    deleteRepertoire,
} from "../controllers/repertoiresController.js";

const router = express.Router();

router.get("/", getAllRepertoires);
router.post("/", createRepertoire);
router.put("/:id", updateRepertoire);
router.delete("/:id", deleteRepertoire);

export default router;
