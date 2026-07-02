import express from "express";
import { getUser, createUserProfile } from "../controllers/usersController.js";

const router = express.Router();

router.get("/:uid", getUser);
router.post("/", createUserProfile);

export default router;
