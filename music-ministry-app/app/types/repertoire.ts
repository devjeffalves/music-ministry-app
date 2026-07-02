import type { Music } from './music';

export interface Repertoire {
  id?: string;
  title: string;
  artist?: string;
  key?: string;
  bpm?: string | number;
  url?: string;
  name?: string;
  description?: string;
  music?: Music[];
  createdAt?: string;
}
