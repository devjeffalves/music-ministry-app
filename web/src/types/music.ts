
export interface Music {
    id?: string; // opcional, gerado pelo backend ou Firebase
    title: string;
    artist?: string;
    bpm?: string;
    key?: string;
    url?: string;
    createdAt?: string;
}
