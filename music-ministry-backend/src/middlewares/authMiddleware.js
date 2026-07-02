import admin from "firebase-admin";

export const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Unauthorized: Missing token" });
    }

    const idToken = authHeader.split("Bearer ")[1];
    try {
        const decodedToken = await admin.auth().verifyIdToken(idToken);
        req.user = decodedToken; // contains uid, email
        next();
    } catch (error) {
        console.error("Error verifying Firebase token:", error);
        return res.status(401).json({ error: "Unauthorized: Invalid token" });
    }
};

// This middleware requires verifyToken to run first.
// We must fetch the user role from Firestore, or store it as Custom Claims.
// For now, let's fetch it from Firestore.
import { db } from "../config/firebase.js";

export const requireAdmin = async (req, res, next) => {
    try {
        const userDoc = await db.collection("users").doc(req.user.uid).get();
        if (!userDoc.exists || userDoc.data().role !== "admin") {
            return res.status(403).json({ error: "Forbidden: Admins only" });
        }
        next();
    } catch (error) {
        return res.status(500).json({ error: "Server error validating role" });
    }
};
