export interface Event {
  id: number;
  date: Date;
  title: string;
  description: string;
}

const today = new Date();
export const initialEvents: Event[] = [
  {
    id: 1,
    date: new Date(today.getFullYear(), today.getMonth(), 8),
    title: 'Career Fair',
    description: 'Main Quad, 10 AM - 4 PM. Bring your resume!',
  },
  {
    id: 2,
    date: new Date(today.getFullYear(), today.getMonth(), 15),
    title: 'Mid-term Exams Start',
    description: 'Good luck on your exams!',
  },
  {
    id: 3,
    date: new Date(today.getFullYear(), today.getMonth(), 15),
    title: 'CS 101 Study Group',
    description: 'Library Room 3A at 6 PM.',
  },
  {
    id: 4,
    date: new Date(today.getFullYear(), today.getMonth(), 22),
    title: 'Spring Concert',
    description: 'Featuring local bands. Student Union, 8 PM.',
  },
];
