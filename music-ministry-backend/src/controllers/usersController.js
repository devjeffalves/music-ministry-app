import { db } from "../config/firebase.js";

const collection = db.collection("users");

export const getUser = async (req, res) => {
    try {
        const { uid } = req.params;
        const doc = await collection.doc(uid).get();
        if (!doc.exists) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json({ uid: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createUserProfile = async (req, res) => {
    try {
        const { uid, email } = req.body;
        // Check if it's the first user in the collection
        const snapshot = await collection.limit(1).get();
        const role = snapshot.empty ? "admin" : "member";

        const newUser = {
            email,
            role,
            createdAt: new Date().toISOString()
        };

        await collection.doc(uid).set(newUser);
        res.status(201).json({ uid, ...newUser });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const snapshot = await collection.get();
        const users = snapshot.docs.map(doc => ({ uid: doc.id, ...doc.data() }));
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateUserRole = async (req, res) => {
    try {
        const { uid } = req.params;
        const { role } = req.body;
        
        if (!["admin", "member"].includes(role)) {
            return res.status(400).json({ error: "Invalid role" });
        }

        await collection.doc(uid).update({ role });
        res.json({ message: "Role updated successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
