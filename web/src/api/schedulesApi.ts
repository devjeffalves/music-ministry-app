import apiClient from "../services/apiClient";
import { Schedule } from "../types/schedule";

export const getSchedules = async (): Promise<Schedule[]> => {
    const response = await apiClient.get("/schedules");
    return response.data as Schedule[];
};

export const createSchedule = async (data: Schedule): Promise<Schedule> => {
    const response = await apiClient.post("/schedules", data);
    return response.data as Schedule;
};

export const updateSchedule = async (schedule: Schedule): Promise<Schedule> => {
    const response = await apiClient.put(`/schedules/${schedule.id}`, schedule);
    return response.data as Schedule;
};

export const deleteSchedule = async (id: string): Promise<void> => {
    await apiClient.delete(`/schedules/${id}`);
};
