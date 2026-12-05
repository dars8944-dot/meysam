import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_CLASSES,
  INITIAL_EXAMS,
  INITIAL_GRADES,
  INITIAL_QUESTIONS,
  INITIAL_RESULTS,
  INITIAL_SETTINGS,
  INITIAL_STUDENTS,
  INITIAL_SUBJECTS,
  INITIAL_TEACHERS,
} from '../data/initialData';
import {
  ActivityItem,
  AppSettings,
  ClassRoom,
  Exam,
  ExamResult,
  GradeLevel,
  Question,
  RouteId,
  Student,
  Subject,
  Teacher,
  UserRole,
} from '../types';

interface ToastState {
  message: string;
  type: 'info' | 'success' | 'error';
  visible: boolean;
}

interface AppContextValue {
  route: RouteId;
  navigate: (to: RouteId, options?: { teacherId?: number; examId?: number; studentId?: number }) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentUserName: string;
  setCurrentUserName: (name: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;

  exams: Exam[];
  addExam: (exam: Omit<Exam, 'id'>) => void;
  updateExam: (exam: Exam) => void;
  deleteExam: (id: number) => void;

  questions: Question[];
  addQuestion: (question: Omit<Question, 'id'>) => void;
  updateQuestion: (question: Question) => void;
  deleteQuestion: (id: number) => void;

  teachers: Teacher[];
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (teacher: Teacher) => void;
  deleteTeacher: (id: number) => void;
  selectedTeacherId: number;
  setSelectedTeacherId: (id: number) => void;

  students: Student[];
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (student: Student) => void;
  deleteStudent: (id: number) => void;
  selectedStudentId: number | null;
  setSelectedStudentId: (id: number | null) => void;

  classes: ClassRoom[];
  addClassRoom: (cls: Omit<ClassRoom, 'id'>) => void;
  updateClassRoom: (cls: ClassRoom) => void;
  deleteClassRoom: (id: number) => void;

  grades: GradeLevel[];
  addGrade: (grade: Omit<GradeLevel, 'id'>) => void;
  updateGrade: (grade: GradeLevel) => void;
  deleteGrade: (id: number) => void;

  subjects: Subject[];
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  updateSubject: (subject: Subject) => void;
  deleteSubject: (id: number) => void;

  results: ExamResult[];
  submitExamAttempt: (examId: number, answers: Record<number, string>, questionList: Question[]) => ExamResult;

  selectedExamId: number;
  setSelectedExamId: (id: number) => void;

  activities: ActivityItem[];
  settings: AppSettings;
  updateSettings: (next: AppSettings) => void;

  toast: ToastState;
  showToast: (message: string, type?: 'info' | 'success' | 'error') => void;
  globalSearch: string;
  setGlobalSearch: (q: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'azmoonyar_state_v1';

const VALID_ROUTES: RouteId[] = [
  'landing',
  'features',
  'guide',
  'login',
  'dashboard',
  'exams',
  'exam-take',
  'questions',
  'reports',
  'teachers',
  'add-teacher',
  'edit-teacher',
  'students',
  'add-student',
  'classes',
  'grades',
  'subjects',
  'settings',
];

function parseHashRoute(): RouteId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as RouteId;
  return VALID_ROUTES.includes(hash) ? hash : 'landing';
}

interface StoredState {
  exams: Exam[];
  questions: Question[];
  teachers: Teacher[];
  students: Student[];
  classes: ClassRoom[];
  grades: GradeLevel[];
  subjects: Subject[];
  results: ExamResult[];
  activities: ActivityItem[];
  settings: AppSettings;
  role: UserRole;
  currentUserName: string;
  darkMode: boolean;
}

function loadStoredState(): Partial<StoredState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<StoredState>;
  } catch {
    return {};
  }
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = loadStoredState();

  const [route, setRoute] = useState<RouteId>(() => parseHashRoute());

  const [role, setRole] = useState<UserRole>(initial.role ?? 'admin');
  const [currentUserName, setCurrentUserName] = useState<string>(initial.currentUserName ?? 'دکتر علی رضایی');
  const [darkMode, setDarkMode] = useState<boolean>(initial.darkMode ?? false);

  const [exams, setExams] = useState<Exam[]>(initial.exams ?? INITIAL_EXAMS);
  const [questions, setQuestions] = useState<Question[]>(initial.questions ?? INITIAL_QUESTIONS);
  const [teachers, setTeachers] = useState<Teacher[]>(initial.teachers ?? INITIAL_TEACHERS);
  const [students, setStudents] = useState<Student[]>(initial.students ?? INITIAL_STUDENTS);
  const [classes, setClasses] = useState<ClassRoom[]>(initial.classes ?? INITIAL_CLASSES);
  const [grades, setGrades] = useState<GradeLevel[]>(initial.grades ?? INITIAL_GRADES);
  const [subjects, setSubjects] = useState<Subject[]>(initial.subjects ?? INITIAL_SUBJECTS);
  const [results, setResults] = useState<ExamResult[]>(initial.results ?? INITIAL_RESULTS);
  const [activities, setActivities] = useState<ActivityItem[]>(initial.activities ?? INITIAL_ACTIVITIES);
  const [settings, setSettings] = useState<AppSettings>(initial.settings ?? INITIAL_SETTINGS);

  const [selectedTeacherId, setSelectedTeacherId] = useState<number>(1);
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [selectedExamId, setSelectedExamId] = useState<number>(1);
  const [globalSearch, setGlobalSearch] = useState<string>('');

  const [toast, setToast] = useState<ToastState>({ message: '', type: 'info', visible: false });
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    try {
      const payload: StoredState = {
        exams,
        questions,
        teachers,
        students,
        classes,
        grades,
        subjects,
        results,
        activities,
        settings,
        role,
        currentUserName,
        darkMode,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
  }, [exams, questions, teachers, students, classes, grades, subjects, results, activities, settings, role, currentUserName, darkMode]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.classList.toggle('light', !darkMode);
  }, [darkMode]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const showToast = (message: string, type: 'info' | 'success' | 'error' = 'success') => {
    setToast({ message, type, visible: true });
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  };

  const pushActivity = (icon: string, colorScheme: ActivityItem['colorScheme'], message: string, highlight: string) => {
    setActivities((prev) => [
      { id: Date.now(), icon, colorScheme, message, highlight, timeAgo: 'هم‌اکنون' },
      ...prev.slice(0, 7),
    ]);
  };

  const navigate = (to: RouteId, options?: { teacherId?: number; examId?: number; studentId?: number }) => {
    if (options?.teacherId !== undefined) setSelectedTeacherId(options.teacherId);
    if (options?.examId !== undefined) setSelectedExamId(options.examId);
    if (options?.studentId !== undefined) setSelectedStudentId(options.studentId);
    setRoute(to);
    window.location.hash = `#/${to}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addExam = (exam: Omit<Exam, 'id'>) => {
    const nextId = Math.max(0, ...exams.map((e) => e.id)) + 1;
    setExams((prev) => [{ ...exam, id: nextId }, ...prev]);
    pushActivity('quiz', 'primary', 'آزمون {highlight} ایجاد و در سامانه ثبت شد.', exam.title);
    showToast(`آزمون «${exam.title}» با موفقیت ایجاد شد.`);
  };

  const updateExam = (exam: Exam) => {
    setExams((prev) => prev.map((e) => (e.id === exam.id ? exam : e)));
    showToast(`آزمون «${exam.title}» به‌روزرسانی شد.`);
  };

  const deleteExam = (id: number) => {
    const found = exams.find((e) => e.id === id);
    setExams((prev) => prev.filter((e) => e.id !== id));
    if (found) showToast(`آزمون «${found.title}» حذف شد.`, 'info');
  };

  const addQuestion = (question: Omit<Question, 'id'>) => {
    const nextId = Math.max(0, ...questions.map((q) => q.id)) + 1;
    setQuestions((prev) => [{ ...question, id: nextId }, ...prev]);
    pushActivity('library_books', 'tertiary', 'سؤال جدید به بانک {highlight} اضافه شد.', question.subject);
    showToast('سؤال جدید با موفقیت به بانک سؤالات اضافه شد.');
  };

  const updateQuestion = (question: Question) => {
    setQuestions((prev) => prev.map((q) => (q.id === question.id ? question : q)));
    showToast('سؤال با موفقیت ویرایش شد.');
  };

  const deleteQuestion = (id: number) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
    showToast('سؤال با موفقیت حذف شد.', 'info');
  };

  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    const nextId = Math.max(0, ...teachers.map((t) => t.id)) + 1;
    setTeachers((prev) => [{ ...teacher, id: nextId }, ...prev]);
    pushActivity('person_add', 'secondary', 'دبیر جدید {highlight} در سامانه ثبت شد.', `${teacher.titlePrefix} ${teacher.firstName} ${teacher.lastName}`);
    showToast(`اطلاعات ${teacher.titlePrefix} ${teacher.firstName} ${teacher.lastName} با موفقیت ذخیره شد.`);
  };

  const updateTeacher = (teacher: Teacher) => {
    setTeachers((prev) => prev.map((t) => (t.id === teacher.id ? teacher : t)));
    showToast(`اطلاعات ${teacher.titlePrefix} ${teacher.firstName} ${teacher.lastName} با موفقیت به‌روزرسانی شد.`);
  };

  const deleteTeacher = (id: number) => {
    const found = teachers.find((t) => t.id === id);
    setTeachers((prev) => prev.filter((t) => t.id !== id));
    if (found) showToast(`دبیر «${found.firstName} ${found.lastName}» حذف شد.`, 'info');
  };

  const addStudent = (student: Omit<Student, 'id'>) => {
    const nextId = Math.max(0, ...students.map((s) => s.id)) + 1;
    setStudents((prev) => [{ ...student, id: nextId }, ...prev]);
    pushActivity('person_add', 'secondary', 'دانش‌آموز جدید {highlight} ثبت‌نام شد.', `${student.firstName} ${student.lastName}`);
    showToast(`دانش‌آموز «${student.firstName} ${student.lastName}» با موفقیت ثبت شد.`);
  };

  const updateStudent = (student: Student) => {
    setStudents((prev) => prev.map((s) => (s.id === student.id ? student : s)));
    showToast(`اطلاعات «${student.firstName} ${student.lastName}» به‌روزرسانی شد.`);
  };

  const deleteStudent = (id: number) => {
    const found = students.find((s) => s.id === id);
    setStudents((prev) => prev.filter((s) => s.id !== id));
    if (found) showToast(`دانش‌آموز «${found.firstName} ${found.lastName}» حذف شد.`, 'info');
  };

  const addClassRoom = (cls: Omit<ClassRoom, 'id'>) => {
    const nextId = Math.max(0, ...classes.map((c) => c.id)) + 1;
    setClasses((prev) => [{ ...cls, id: nextId }, ...prev]);
    showToast(`کلاس «${cls.name}» با موفقیت ثبت شد.`);
  };

  const updateClassRoom = (cls: ClassRoom) => {
    setClasses((prev) => prev.map((c) => (c.id === cls.id ? cls : c)));
    showToast(`کلاس «${cls.name}» ویرایش شد.`);
  };

  const deleteClassRoom = (id: number) => {
    const found = classes.find((c) => c.id === id);
    setClasses((prev) => prev.filter((c) => c.id !== id));
    if (found) showToast(`کلاس «${found.name}» حذف شد.`, 'info');
  };

  const addGrade = (grade: Omit<GradeLevel, 'id'>) => {
    const nextId = Math.max(0, ...grades.map((g) => g.id)) + 1;
    setGrades((prev) => [{ ...grade, id: nextId }, ...prev]);
    showToast(`پایه «${grade.name}» با موفقیت ذخیره شد.`);
  };

  const updateGrade = (grade: GradeLevel) => {
    setGrades((prev) => prev.map((g) => (g.id === grade.id ? grade : g)));
    showToast(`پایه «${grade.name}» به‌روزرسانی شد.`);
  };

  const deleteGrade = (id: number) => {
    const found = grades.find((g) => g.id === id);
    setGrades((prev) => prev.filter((g) => g.id !== id));
    if (found) showToast(`پایه «${found.name}» حذف شد.`, 'info');
  };

  const addSubject = (subject: Omit<Subject, 'id'>) => {
    const nextId = Math.max(0, ...subjects.map((s) => s.id)) + 1;
    setSubjects((prev) => [{ ...subject, id: nextId }, ...prev]);
    showToast(`درس «${subject.name}» با موفقیت ثبت شد.`);
  };

  const updateSubject = (subject: Subject) => {
    setSubjects((prev) => prev.map((s) => (s.id === subject.id ? subject : s)));
    showToast(`درس «${subject.name}» به‌روزرسانی شد.`);
  };

  const deleteSubject = (id: number) => {
    const found = subjects.find((s) => s.id === id);
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    if (found) showToast(`درس «${found.name}» حذف شد.`, 'info');
  };

  const submitExamAttempt = (examId: number, answers: Record<number, string>, questionList: Question[]): ExamResult => {
    const exam = exams.find((e) => e.id === examId);
    let correctCount = 0;
    let wrongCount = 0;
    let blankCount = 0;

    questionList.forEach((q) => {
      const given = (answers[q.id] ?? '').trim();
      if (!given) {
        blankCount++;
      } else if (given === q.correctAnswer.trim()) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const total = questionList.length || 1;
    const rawRatio = exam?.negativeMarking
      ? Math.max(0, (correctCount - wrongCount / 3) / total)
      : correctCount / total;
    const scoreOutOf20 = Number((rawRatio * 20).toFixed(2));
    const percentile = Math.min(99, Math.max(45, Math.round(rawRatio * 100)));

    const newResult: ExamResult = {
      id: Date.now(),
      examId,
      examTitle: exam?.title ?? 'آزمون آنلاین',
      subject: exam?.subject ?? 'عمومی',
      studentName: currentUserName,
      scoreOutOf20,
      correctCount,
      wrongCount,
      blankCount,
      totalQuestions: total,
      rank: scoreOutOf20 >= 18 ? 1 : scoreOutOf20 >= 15 ? 3 : 8,
      percentile,
      date: '۱۴۰۳/۰۸/۱۵',
    };

    setResults((prev) => [newResult, ...prev]);
    setExams((prev) =>
      prev.map((e) => (e.id === examId ? { ...e, participants: e.participants + 1 } : e))
    );
    pushActivity('analytics', 'surface', 'کارنامه آزمون {highlight} با تصحیح خودکار صادر شد.', newResult.examTitle);
    showToast('پاسخ‌نامه با موفقیت ثبت و تصحیح شد.');
    return newResult;
  };

  const updateSettings = (next: AppSettings) => {
    setSettings(next);
    showToast('تنظیمات سامانه با موفقیت ذخیره شد.');
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setExams(INITIAL_EXAMS);
    setQuestions(INITIAL_QUESTIONS);
    setTeachers(INITIAL_TEACHERS);
    setStudents(INITIAL_STUDENTS);
    setClasses(INITIAL_CLASSES);
    setGrades(INITIAL_GRADES);
    setSubjects(INITIAL_SUBJECTS);
    setResults(INITIAL_RESULTS);
    setActivities(INITIAL_ACTIVITIES);
    setSettings(INITIAL_SETTINGS);
    showToast('اطلاعات نمونه به حالت اولیه بازگردانی شد.');
  };

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        role,
        setRole,
        currentUserName,
        setCurrentUserName,
        darkMode,
        toggleDarkMode,
        exams,
        addExam,
        updateExam,
        deleteExam,
        questions,
        addQuestion,
        updateQuestion,
        deleteQuestion,
        teachers,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        selectedTeacherId,
        setSelectedTeacherId,
        students,
        addStudent,
        updateStudent,
        deleteStudent,
        selectedStudentId,
        setSelectedStudentId,
        classes,
        addClassRoom,
        updateClassRoom,
        deleteClassRoom,
        grades,
        addGrade,
        updateGrade,
        deleteGrade,
        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        results,
        submitExamAttempt,
        selectedExamId,
        setSelectedExamId,
        activities,
        settings,
        updateSettings,
        toast,
        showToast,
        globalSearch,
        setGlobalSearch,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
