import apiClient from "../services/apiClient";
import { ToneDetection } from "../types/toneDetection";

// Salvar detecção
export const saveToneDetection = async (detection: ToneDetection) => {
    try {
        const response = await apiClient.post("/api/tone-detections", detection);
        return response.data as { id: string; message: string };
    } catch (error) {
        console.error("Erro ao salvar detecção:", error);
        throw error;
    }
};

// Buscar detecções
export const getToneDetections = async (): Promise<ToneDetection[]> => {
    try {
        const response = await apiClient.get("/api/tone-detections");
        return response.data;
    } catch (error) {
        console.error("Erro ao buscar detecções:", error);
        return [];
    }
};
