

import { Music } from "./music";
import { Song } from "./song";

export interface Repertoire {
    id?: string;
    title: string;
    name?: string;
    description?: string;
    music: Music[];
    song: Song[];
    createdAt?: string;
}
