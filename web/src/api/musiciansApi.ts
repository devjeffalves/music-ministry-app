import apiClient from "../services/apiClient";
import { Musician } from "../types/musician";

export async function getMusicians() {
    const response = await apiClient.get("/musicians");
    return response.data;
}

export async function createMusician(data: Musician) {
    const response = await apiClient.post("/musicians", data);
    return response.data;
}

export async function updateMusician(id: string, data: Partial<Musician>) {
    const response = await apiClient.put(`/musicians/${id}`, data);
    return response.data;
}

export async function deleteMusician(id: string) {
    const response = await apiClient.delete(`/musicians/${id}`);
    return response.data;
}
