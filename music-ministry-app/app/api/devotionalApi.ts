import apiClient from './client';
import type { Devotional } from '../types';

export async function getTodayDevotional(): Promise<Devotional> {
  const response = await apiClient.get('/api/devotional/today');
  return response.data as Devotional;
}

export async function getRandomDevotional(): Promise<Devotional> {
  const response = await apiClient.get('/api/devotional/random');
  return response.data as Devotional;
}
