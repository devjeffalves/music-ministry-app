
// import { db } from "../config/firebase.js";

// const collection = db.collection("musicians");

// export const getAllMusicians = async (req, res) => {
//     try {
//         const snapshot = await collection.get();
//         const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
//         res.json(data);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// export const createMusician = async (req, res) => {
//     try {
//         const docRef = await db.collection("musicians").add(req.body); // gera ID
//         res.status(201).json({ id: docRef.id, message: "Músico criado" });

//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// export const updateMusician = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await collection.doc(id).update(req.body);
//         res.json({ id, message: "Músico atualizado com sucesso" });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// export const deleteMusician = async (req, res) => {
//     try {
//         const { id } = req.params;
//         await collection.doc(id).delete();
//         res.json({ message: "Músico removido com sucesso" });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };

// src/controllers/musiciansController.js
import { db } from "../config/firebase.js";

// GET todos os músicos
export const getAllMusicians = async (req, res) => {
    try {
        const snapshot = await db.collection("musicians").get();
        const musicians = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        res.status(200).json(musicians);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// GET músico por ID
export const getMusicianById = async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection("musicians").doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Músico não encontrado" });
        }

        res.status(200).json({ id: doc.id, ...doc.data() });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// POST criar músico
export const createMusician = async (req, res) => {
    try {
        const newMusician = req.body;

        // Checagem básica de campos obrigatórios (opcional)
        if (!newMusician.name || !newMusician.instrument) {
            return res.status(400).json({ error: "Nome e instrumento são obrigatórios" });
        }

        const docRef = await db.collection("musicians").add(newMusician);

        res.status(201).json({ id: docRef.id, message: "Músico criado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// PUT atualizar músico
export const updateMusician = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;

        const docRef = db.collection("musicians").doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Músico não encontrado" });
        }

        await docRef.update(updatedData);
        res.status(200).json({ message: "Músico atualizado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE músico
export const deleteMusician = async (req, res) => {
    try {
        const { id } = req.params;
        const docRef = db.collection("musicians").doc(id);
        const doc = await docRef.get();

        if (!doc.exists) {
            return res.status(404).json({ error: "Músico não encontrado" });
        }

        await docRef.delete();
        res.status(200).json({ message: "Músico deletado com sucesso" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
