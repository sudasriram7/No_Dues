
import { User, DueRecord, UserRole, DueStatus } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'faculty',
    email: 'sarah.wilson@institution.edu',
    name: 'Dr.Wilson',
    role: UserRole.FACULTY,
    department: 'Library'
  },
  {
    id: 'f2',
    username: 'faculty_sports',
    email: 'sports.admin@institution.edu',
    name: 'Coach Carter',
    role: UserRole.FACULTY,
    department: 'Sports'
  },
  {
    id: 'f3',
    username: 'faculty_scholarship',
    email: 'scholarship.admin@institution.edu',
    name: 'Mrs. Davis',
    role: UserRole.FACULTY,
    department: 'Scholarship Section'
  },
  {
    id: 'f4',
    username: 'faculty_hostel',
    email: 'hostel.warden@institution.edu',
    name: 'Mr. Thompson',
    role: UserRole.FACULTY,
    department: 'Hostel'
  },
  {
    id: 'f5',
    username: 'faculty_accounts',
    email: 'accounts.admin@institution.edu',
    name: 'Mrs. Roberts',
    role: UserRole.FACULTY,
    department: 'Accounts'
  },
  {
    id: '2',
    username: 'student1',
    email: 'john.doe@gmail.com',
    name: 'John Doe',
    role: UserRole.STUDENT,
    rollNumber: 'CS2021001',
    department: 'Computer Science'
  },
  {
    id: '3',
    username: 'student2',
    email: 'jane.smith@gmail.com',
    name: 'Jane Smith',
    role: UserRole.STUDENT,
    rollNumber: 'ME2021045',
    department: 'Mechanical Engineering'
  },
];

export const INITIAL_DUES: DueRecord[] = [
  {
    id: 'd1',
    studentRollNumber: 'CS2021001',
    studentName: 'John Doe',
    department: 'Library',
    amount: 250,
    reason: 'Overdue Books (Introduction to Algorithms)',
    status: DueStatus.PENDING,
    createdAt: '2024-03-01T10:00:00Z'
  },
  {
    id: 'd2',
    studentRollNumber: 'CS2021001',
    studentName: 'John Doe',
    department: 'Sports',
    amount: 1500,
    reason: 'Damaged Basketball Kit',
    status: DueStatus.PENDING,
    createdAt: '2024-03-05T14:30:00Z'
  },

  {
    id: 'd4',
    studentRollNumber: 'ME2021045',
    studentName: 'Jane Smith',
    department: 'Hostel',
    amount: 1200,
    reason: 'Electricity Arrears',
    status: DueStatus.CLEARED,
    createdAt: '2024-01-15T16:45:00Z'
  }
];

export const DEPARTMENTS = [
  'Library',
  'Sports',

  'Hostel',
  'Academic Cell',
  'Placement Cell',
  'Scholarship Section',
  'Accounts'
];
