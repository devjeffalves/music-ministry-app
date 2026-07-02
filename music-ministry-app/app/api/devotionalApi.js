import { Platform } from "react-native";
import { API_LOCAL_IP } from "@env"; // Vamos usar .env daqui a pouco

export const getApiUrl = () => {
    const PORT = 3000;
    const ENDPOINT = "/api/devotional/today";

    if (__DEV__) {
        if (Platform.OS === "android") {
            return `http://10.0.2.2:${PORT}${ENDPOINT}`;
        } else if (Platform.OS === "ios") {
            return `http://localhost:${PORT}${ENDPOINT}`;
        }
        // Dispositivo físico
        return `http://${API_LOCAL_IP}:${PORT}${ENDPOINT}`;
    }

    // Produção
    return "https://seuservicodenuvem.com/api/devotional/today";
};

export const fetchDevotional = async () => {
    const API_URL = getApiUrl();
    const response = await fetch(API_URL);

    if (!response.ok) throw new Error("Erro ao buscar devocional");
    return response.json();
};
