export interface Musician {
    id?: string;
    name: string;
    instrument: string;
    contact?: string;
    email?: string;
    birthDate?: string;
    unavailableDates?: string[]; // agora é um array
    userId?: string;
}
