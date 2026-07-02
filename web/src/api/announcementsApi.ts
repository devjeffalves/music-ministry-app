import apiClient from "../services/apiClient";
import { Announcement } from "../types/announcement";

export async function getAnnouncements() {
    const response = await apiClient.get("/annoucements");
    return response.data;
}

export async function createAnnouncement(data: Announcement) {
    const response = await apiClient.post("/announcements", data);
    return response.data;
}

export async function updateAnnouncement(id: string, data: Partial<Announcement>) {
    const response = await apiClient.put(`/announcements/${id}`, data);
    return response.data;
}

export async function deleteAnnouncement(id: string) {
    const response = await apiClient.delete(`/announcements/${id}`);
    return response.data;
}
