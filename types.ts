
export enum UserRole {
  STUDENT = 'STUDENT',
  FACULTY = 'FACULTY'
}

export enum DueStatus {
  PENDING = 'PENDING',
  CLEARED = 'CLEARED'
}

export interface User {
  id: string;
  username: string;
  email?: string;
  name: string;
  role: UserRole;
  rollNumber?: string;
  department?: string;
}

export interface DueRecord {
  _id?: string;
  id?: string;
  studentRollNumber: string;
  studentName: string;
  department: string;
  amount: number;
  reason: string;
  status: DueStatus;
  createdAt: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}
