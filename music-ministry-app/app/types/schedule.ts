import type { Musician } from './musician';
import type { Repertoire } from './repertoire';

export interface Schedule {
  id?: string;
  date: string;
  time: string;
  title: string;
  location?: string;
  ministry?: string;
  musicians?: Musician[];
  song?: string;
  repertoire?: Repertoire[];
  notes?: string;
}
