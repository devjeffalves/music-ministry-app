import { Musician } from "./musician";
import { Repertoire } from "./repertoire";
import { Song } from "./song";

export interface Schedule {
    id: string;
    date: string; // formato ISO ou string de data
    time: string;
    title: string;
    location?: string;
    ministry?: string;
    musicians: Musician[];
    song: string;
    repertoire: Repertoire[];
    notes?: string;
}

