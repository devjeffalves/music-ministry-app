
export interface Song {
    id: string; // opcional, gerado pelo backend ou Firebase
    title: string;
    artist?: string;
    key?: string;
    url?: string;
}
