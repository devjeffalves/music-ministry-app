
// src/controllers/AnnouncementiansController.js
import { db } from "../config/firebase.js";

// GET todos os músicos
export const getAllAnnouncements = async (req, res) => {
    try {
        const snapshot = await db.collection("Announcements").get();
        const Announcements = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        res.status(200).json(Announcements);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET músico por ID
export const getAnnouncementById = async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection("Announcements").doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Aviso não encontrado" });
        }

        res.status(200).json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST criar música
export const createAnnouncement = async (req, res) => {
    try {
        const newAnnouncement = req.body;



        const docRef = await db.collection("Announcements").add(newAnnouncement);

        res.status(201).json({ id: docRef.id, message: "Aviso criado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUT atualizar música
export const updateAnnouncement = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const docRef = db.collection("Announcements").doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Música não encontrada" });
        }

        await docRef.update(updatedData);
        res.status(200).json({ message: "Música atualizada com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE música
export const deleteAnnouncement = async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection("Announcements").doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Música não encontrada" });
        }

        await docRef.delete();
        res.status(200).json({ message: "Música deletada com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
