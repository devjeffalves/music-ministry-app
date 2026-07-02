import { db } from "../config/firebase.js";

const collection = db.collection("schedules");

export const getAllSchedules = async (req, res) => {
    try {
        const snapshot = await collection.get();
        const data = snapshot.docs.map(doc => {
            const docData = doc.data();
            delete docData.id; // Garante que o ID do documento prevaleça
            return { id: doc.id, ...docData };
        });
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const createSchedule = async (req, res) => {
    try {
        const newSchedule = { ...req.body };
        delete newSchedule.id; // Garante que o ID vazio não seja salvo e não sobrescreva
        const docRef = await collection.add(newSchedule);
        res.json({ id: docRef.id, ...newSchedule });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const updateSchedule = async (req, res) => {
    try {
        const { id } = req.params;
        await collection.doc(id).update(req.body);
        res.json({ id, message: "Repertório atualizado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const deleteSchedule = async (req, res) => {
    try {
        const { id } = req.params;
        await collection.doc(id).delete();
        res.json({ message: "Repertório removido com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
