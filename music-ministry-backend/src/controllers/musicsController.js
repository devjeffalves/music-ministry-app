
// src/controllers/musiciansController.js
import { db } from "../config/firebase.js";

// GET todos os músicos
export const getAllMusics = async (req, res) => {
    try {
        const snapshot = await db.collection("musics").get();
        const musics = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        res.status(200).json(musics);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET músico por ID
export const getMusicById = async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection("musics").doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Músico não encontrado" });
        }

        res.status(200).json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST criar música
export const createMusic = async (req, res) => {
    try {
        const newMusic = req.body;



        const docRef = await db.collection("musics").add(newMusic);

        res.status(201).json({ id: docRef.id, message: "Músico criado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUT atualizar música
export const updateMusic = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const docRef = db.collection("musics").doc(id);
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
export const deleteMusic = async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection("musics").doc(id);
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
