import { db } from "../config/firebase.js";

const collection = db.collection("repertoire");

export const getAllRepertoires = async (req, res) => {
    try {
        const snapshot = await collection.get();
        const data = snapshot.docs.map(doc => {
            const docData = doc.data();
            delete docData.id;
            return { id: doc.id, ...docData };
        });
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createRepertoire = async (req, res) => {
    try {
        const newRepertoire = { ...req.body };
        delete newRepertoire.id;
        const docRef = await collection.add(newRepertoire);
        res.json({ id: docRef.id, ...newRepertoire });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateRepertoire = async (req, res) => {
    try {
        const { id } = req.params;
        await collection.doc(id).update(req.body);
        res.json({ id, message: "Repertório atualizado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteRepertoire = async (req, res) => {
    try {
        const { id } = req.params;
        await collection.doc(id).delete();
        res.json({ message: "Repertório removido com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
