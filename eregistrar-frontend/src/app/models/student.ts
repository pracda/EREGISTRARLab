export interface Student {
  studentId?: number;
  studentNumber: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  cgpa?: number | null;
  enrollmentDate: string;   // yyyy-MM-dd
  international: boolean;    // isInternational (Yes/No in the UI)
}
