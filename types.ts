
export type UserRole = 'admin' | 'student';

export type AcademicYear = '1ère Année' | '2ème Année' | '3ème Année';

export type Track = 'ISITD' | 'IIN' | 'ICSD' | 'IIND';

export interface AbsenceRecord {
  id: string;
  date: string;
  hours: number;
  isJustified: boolean;
  reason?: string;
}

export interface Student {
  id: string;
  name: string;
  password: string;
  year: AcademicYear;
  track: Track;
  absences: AbsenceRecord[];
}

export interface AuthState {
  user: {
    name: string;
    role: UserRole;
    studentId?: string;
  } | null;
}
