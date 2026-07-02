// scripts/ngrok-start.js
import ngrok from "@ngrok/ngrok";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

(async function () {
    try {
        console.log("🚀 Iniciando servidor local na porta:", PORT);

        // Inicia o túnel Ngrok
        const listener = await ngrok.forward({
            addr: PORT,
            authtoken_from_env: true, // usa o token salvo no config local
        });

        console.log("🌍 Seu túnel está ativo!");
        console.log(`🔗 URL pública: ${listener.url()}`);
        console.log("Pressione Ctrl+C para encerrar o túnel.");
    } catch (error) {
        console.error("❌ Erro ao iniciar túnel Ngrok:", error);
    }
})();
