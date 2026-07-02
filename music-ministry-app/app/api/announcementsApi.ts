import apiClient from './client';
import type { Announcement } from '../types';

export async function getAnnouncements(): Promise<Announcement[]> {
  const response = await apiClient.get('/announcements');
  return response.data as Announcement[];
}
