export type RouteId =
  | 'landing'
  | 'features'
  | 'guide'
  | 'login'
  | 'dashboard'
  | 'exams'
  | 'exam-take'
  | 'questions'
  | 'reports'
  | 'teachers'
  | 'add-teacher'
  | 'edit-teacher'
  | 'students'
  | 'add-student'
  | 'classes'
  | 'grades'
  | 'subjects'
  | 'settings';

export type UserRole = 'admin' | 'teacher' | 'student';

export type ExamStatus = 'فعال' | 'پیش‌نویس' | 'پایان‌یافته' | 'زمان‌بندی شده';

export interface Exam {
  id: number;
  title: string;
  subject: string;
  grade: string;
  teacher: string;
  date: string;
  durationMinutes: number;
  participants: number;
  status: ExamStatus;
  negativeMarking?: boolean;
  randomizeQuestions?: boolean;
  questionIds?: number[];
}

export type QuestionType = 'تستی چهارگزینه‌ای' | 'جای خالی' | 'صحیح و غلط';
export type DifficultyLevel = 'آسان' | 'متوسط' | 'سخت';

export interface Question {
  id: number;
  text: string;
  subject: string;
  grade: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface Teacher {
  id: number;
  firstName: string;
  lastName: string;
  titlePrefix: string;
  nationalId: string;
  personnelCode: string;
  mobile: string;
  email: string;
  subject: string;
  grades: string[];
  assignedClasses: string[];
  activeClassesCount: number;
  activeExamsCount: number;
  studentsCount: number;
  status: 'فعال' | 'غیرفعال';
  lastLogin: string;
}

export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  nationalId: string;
  studentCode: string;
  mobile: string;
  email: string;
  grade: string;
  classroom: string;
  averageScore: number;
  status: 'فعال' | 'نیاز به بررسی' | 'غیرفعال';
}

export interface ClassRoom {
  id: number;
  name: string;
  grade: string;
  advisorTeacher: string;
  studentsCount: number;
  capacity: number;
  status: 'فعال' | 'غیرفعال';
}

export interface GradeLevel {
  id: number;
  numberLabel: string;
  name: string;
  level: 'متوسطه دوم' | 'متوسطه اول' | 'ابتدایی';
  classesCount: number;
  studentsCount: number;
  status: 'فعال' | 'غیرفعال';
}

export interface Subject {
  id: number;
  code: string;
  name: string;
  grade: string;
  teachersCount: number;
  questionsCount: number;
  status: 'فعال' | 'غیرفعال';
}

export interface ExamResult {
  id: number;
  examId: number;
  examTitle: string;
  subject: string;
  studentName: string;
  scoreOutOf20: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  rank: number;
  percentile: number;
  date: string;
}

export interface ActivityItem {
  id: number;
  icon: string;
  colorScheme: 'primary' | 'secondary' | 'surface' | 'tertiary';
  message: string;
  highlight: string;
  timeAgo: string;
}

export interface AppSettings {
  schoolName: string;
  academicYear: string;
  defaultDuration: number;
  autoSaveIntervalSec: number;
  preventCopyPaste: boolean;
  trackTabSwitches: boolean;
  negativeMarkingDefault: boolean;
  twoFactorRequired: boolean;
}
