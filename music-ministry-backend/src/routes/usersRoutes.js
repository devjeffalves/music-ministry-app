import express from "express";
import { getUser, createUserProfile, getAllUsers, updateUserRole } from "../controllers/usersController.js";
import { verifyToken, requireAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", verifyToken, requireAdmin, getAllUsers);
router.get("/:uid", getUser); // public/logged user fetch
router.post("/", createUserProfile); // public logic (first user)
router.put("/:uid/role", verifyToken, requireAdmin, updateUserRole);

export default router;
