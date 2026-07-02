import apiClient from './client';
import type { Repertoire } from '../types';

export async function getRepertoire(): Promise<Repertoire[]> {
  const response = await apiClient.get('/repertoire');
  return response.data as Repertoire[];
}

export async function createRepertoire(data: Repertoire): Promise<Repertoire> {
  const response = await apiClient.post('/repertoire', data);
  return response.data as Repertoire;
}

export async function updateRepertoire(data: Repertoire): Promise<void> {
  if (!data.id) {
    throw new Error('Repertoire id is required');
  }

  await apiClient.put(`/repertoire/${data.id}`, data);
}

export async function deleteRepertoire(id: string): Promise<void> {
  await apiClient.delete(`/repertoire/${id}`);
}
