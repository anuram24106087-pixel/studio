export interface Event {
  id: number;
  date: Date;
  title: string;
  description: string;
}

const today = new Date();
export const initialEvents: Event[] = [];
