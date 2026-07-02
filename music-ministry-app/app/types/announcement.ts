export interface Announcement {
  id?: string;
  title: string;
  date: string;
  time: string;
  address: string;
  notes?: string;
  importance?: 'Importante' | 'importante' | 'normal' | 'informativo';
  createdAt?: string;
}
