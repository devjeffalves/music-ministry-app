import { db } from "../config/firebase.js";

const collection = db.collection("tone-detections");

// Buscar todas as detecções
export const getAllToneDetections = async (req, res) => {
    try {
        const snapshot = await collection.get();
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Criar nova detecção
// export const createToneDetection = async (req, res) => {
//     try {
//         const { note, frequency, centsOff, timestamp } = req.body;

//         if (!note || !frequency || centsOff === undefined || !timestamp) {
//             return res.status(400).json({ message: "Dados incompletos" });
//         }

//         const docRef = await collection.add({ note, frequency, centsOff, timestamp });
//         res.status(201).json({ id: docRef.id, message: "Detecção salva com sucesso" });
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// };
export const createToneDetection = async (req, res) => {
    try {
        console.log("📥 BODY RECEBIDO NO BACKEND:", req.body); // <== ADICIONE ISTO

        const { note, frequency, centsOff, timestamp } = req.body;

        if (!note || !frequency || centsOff === undefined || !timestamp) {
            return res.status(400).json({ message: "Dados incompletos" });
        }

        const docRef = await collection.add({ note, frequency, centsOff, timestamp });
        console.log("✅ Documento salvo com ID:", docRef.id); // <== E ISTO

        res.status(201).json({ id: docRef.id, message: "Detecção salva com sucesso" });
    } catch (error) {
        console.error("❌ Erro ao salvar detecção:", error);
        res.status(500).json({ error: error.message });
    }
};