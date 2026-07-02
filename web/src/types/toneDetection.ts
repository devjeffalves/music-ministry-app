export interface ToneDetection {
    id?: string;
    note: string;
    frequency: number;
    centsOff?: number; // ✅ torna opcional
    timestamp?: string; // ✅ também opcional
    fileUrl?: string;
}