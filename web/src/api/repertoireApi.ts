import apiClient from '../services/apiClient';
import { Repertoire } from '../types/repertoire';

export const getRepertoire = async (): Promise<Repertoire[]> => {
    const response = await apiClient.get('/repertoire');
    return response.data;
};

export const addMusic = async (music: Repertoire): Promise<Repertoire> => {
    const response = await apiClient.post('/repertoire', music);
    return response.data;
};

export const updateMusic = async (music: Repertoire): Promise<Repertoire> => {
    const response = await apiClient.put(`/repertoire/${music.id}`, music);
    return response.data;
};

export const deleteMusic = async (id: string): Promise<void> => {
    await apiClient.delete(`/repertoire/${id}`);
};
