
import express from "express";
import devotionals from "../data/devotional.json" with { type: "json" };

const router = express.Router();

// Devocional do dia
router.get("/today", (req, res) => {
    const today = new Date();
    const day = today.toISOString().slice(5, 10); // formato MM-DD

    const devotional = devotionals.find((d) => d.day === day);

    if (!devotional) {
        const random = devotionals[Math.floor(Math.random() * devotionals.length)];
        return res.json(random);
    }

    res.json(devotional);
});

// 🔄 Novo endpoint para gerar devocional aleatório
router.get("/random", (req, res) => {
    const random = devotionals[Math.floor(Math.random() * devotionals.length)];
    res.json(random);
});

export default router;
