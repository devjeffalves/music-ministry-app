import apiClient from "../services/apiClient";
import { Music } from "../types/music";

export async function getMusics() {
    const response = await apiClient.get("/musics");
    return response.data;
}

export async function createMusic(data: Music) {
    const response = await apiClient.post("/musics", data);
    return response.data;
}

export async function updateMusic(id: string, data: Partial<Music>) {
    const response = await apiClient.put(`/musics/${id}`, data);
    return response.data;
}

export async function deleteMusic(id: string) {
    const response = await apiClient.delete(`/musics/${id}`);
    return response.data;
}
