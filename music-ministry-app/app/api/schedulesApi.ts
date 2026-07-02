import apiClient from './client';
import type { Schedule } from '../types';

export async function getSchedules(): Promise<Schedule[]> {
  const response = await apiClient.get('/schedules');
  return response.data as Schedule[];
}

export async function createSchedule(data: Schedule): Promise<Schedule> {
  const response = await apiClient.post('/schedules', data);
  return response.data as Schedule;
}

export async function updateSchedule(data: Schedule): Promise<void> {
  if (!data.id) {
    throw new Error('Schedule id is required');
  }

  await apiClient.put(`/schedules/${data.id}`, data);
}

export async function deleteSchedule(id: string): Promise<void> {
  await apiClient.delete(`/schedules/${id}`);
}
