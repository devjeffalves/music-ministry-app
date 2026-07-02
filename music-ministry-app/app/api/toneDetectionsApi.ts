import apiClient from './client';
import type { ToneDetection } from '../types';

export async function getToneDetections(): Promise<ToneDetection[]> {
  const response = await apiClient.get('/api/tone-detections');
  return response.data as ToneDetection[];
}

export async function saveToneDetection(data: ToneDetection): Promise<{ id: string; message: string }> {
  const response = await apiClient.post('/api/tone-detections', data);
  return response.data as { id: string; message: string };
}
