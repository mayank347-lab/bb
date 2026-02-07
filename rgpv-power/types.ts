
export interface Subject {
  code: string;
  name: string;
}

export type Semester = '1st' | '2nd' | '3rd' | '4th';

export type NotesData = Record<Semester, Subject[]>;
