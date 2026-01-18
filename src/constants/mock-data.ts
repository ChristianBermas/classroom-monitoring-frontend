import { Subject } from '@/types';

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    code: 'CS101',
    name: 'Introduction to Computer Science',
    department: 'CS',
    description:
      'An introductory course covering basic programming concepts, algorithms, and problem-solving techniques.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: 'ENG205',
    name: 'Technical Writing',
    department: 'English',
    description:
      'Focuses on writing clear and effective technical documents, including reports, manuals, and professional correspondence.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: 'MATH310',
    name: 'Applied Statistics',
    department: 'Math',
    description:
      'Covers statistical methods and data analysis techniques commonly used in research, business, and engineering.',
    createdAt: new Date().toISOString(),
  },
];
