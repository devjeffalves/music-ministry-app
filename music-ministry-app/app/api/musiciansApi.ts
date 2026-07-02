import apiClient from './client';
import type { Musician } from '../types';

export async function getMusicians(): Promise<Musician[]> {
  const response = await apiClient.get('/musicians');
  return response.data as Musician[];
}

export async function createMusician(data: Musician): Promise<Musician> {
  const response = await apiClient.post('/musicians', data);
  return response.data as Musician;
}

export async function updateMusician(id: string, data: Partial<Musician>): Promise<void> {
  await apiClient.put(`/musicians/${id}`, data);
}

export async function deleteMusician(id: string): Promise<void> {
  await apiClient.delete(`/musicians/${id}`);
}
