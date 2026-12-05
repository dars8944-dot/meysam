import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { Exam, ExamStatus } from '../types';
import { formatPersianNumber, toPersianDigits } from '../utils/persian';

export const ExamsPage: React.FC = () => {
  const { exams, addExam, updateExam, deleteExam, navigate, showToast } = useApp();

  const [statusFilter, setStatusFilter] = useState<string>('همه');
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('همه');
  const [gradeFilter, setGradeFilter] = useState('همه');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [detailExam, setDetailExam] = useState<Exam | null>(null);

  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('ریاضی');
  const [grade, setGrade] = useState('دوازدهم');
  const [teacher, setTeacher] = useState('استاد محمد کریمی');
  const [date, setDate] = useState('۱۴۰۳/۰۸/۲۰ - ساعت ۰۹:۰۰');
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [status, setStatus] = useState<ExamStatus>('فعال');
  const [negativeMarking, setNegativeMarking] = useState(false);
  const [randomizeQuestions, setRandomizeQuestions] = useState(true);

  const openCreateModal = () => {
    setEditingExam(null);
    setTitle('');
    setSubject('ریاضی');
    setGrade('دوازدهم');
    setTeacher('استاد محمد کریمی');
    setDate('۱۴۰۳/۰۸/۲۰ - ساعت ۰۹:۰۰');
    setDurationMinutes(45);
    setStatus('فعال');
    setNegativeMarking(false);
    setRandomizeQuestions(true);
    setModalOpen(true);
  };

  const openEditModal = (exam: Exam) => {
    setEditingExam(exam);
    setTitle(exam.title);
    setSubject(exam.subject);
    setGrade(exam.grade);
    setTeacher(exam.teacher);
    setDate(exam.date);
    setDurationMinutes(exam.durationMinutes);
    setStatus(exam.status);
    setNegativeMarking(Boolean(exam.negativeMarking));
    setRandomizeQuestions(Boolean(exam.randomizeQuestions));
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('لطفاً عنوان آزمون را وارد کنید.', 'error');
      return;
    }
    if (editingExam) {
      updateExam({
        ...editingExam,
        title: title.trim(),
        subject,
        grade,
        teacher,
        date,
        durationMinutes,
        status,
        negativeMarking,
        randomizeQuestions,
      });
    } else {
      addExam({
        title: title.trim(),
        subject,
        grade,
        teacher,
        date,
        durationMinutes,
        participants: 0,
        status,
        negativeMarking,
        randomizeQuestions,
        questionIds: [1, 2, 3, 4],
      });
    }
    setModalOpen(false);
  };

  const filteredExams = exams.filter((exam) => {
    const matchStatus = statusFilter === 'همه' || exam.status === statusFilter;
    const matchSubject = subjectFilter === 'همه' || exam.subject === subjectFilter;
    const matchGrade = gradeFilter === 'همه' || exam.grade === gradeFilter;
    const matchSearch =
      !search.trim() ||
      exam.title.includes(search.trim()) ||
      exam.teacher.includes(search.trim());
    return matchStatus && matchSubject && matchGrade && matchSearch;
  });

  const activeCount = exams.filter((e) => e.status === 'فعال').length;
  const draftCount = exams.filter((e) => e.status === 'پیش‌نویس' || e.status === 'زمان‌بندی شده').length;
  const doneCount = exams.filter((e) => e.status === 'پایان‌یافته').length;

  const getStatusBadge = (st: ExamStatus) => {
    if (st === 'فعال') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-primary-fixed text-primary font-semibold whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          فعال
        </span>
      );
    }
    if (st === 'پیش‌نویس' || st === 'زمان‌بندی شده') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-tertiary-fixed text-tertiary font-semibold whitespace-nowrap">
          {st}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-surface-container-high text-on-surface-variant font-semibold whitespace-nowrap">
        پایان‌یافته
      </span>
    );
  };

  return (
    <DashboardLayout breadcrumbs={[{ label: 'مدیریت آزمون‌ها' }]}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">مدیریت آزمون‌ها</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            ایجاد، زمان‌بندی، پایش وضعیت و مدیریت تمامی آزمون‌های آموزشی
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-label-lg px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-xl">add</span>
          <span>ایجاد آزمون جدید</span>
        </button>
      </div>

      {/* 4 Stat Cards */}
      <section aria-label="آمار کلی آزمون‌ها" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-lg text-on-surface-variant">کل آزمون‌ها</p>
            <p className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(122 + exams.length)}
            </p>
            <p className="text-label-sm text-primary mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span>+۱۲٪ نسبت به ماه گذشته</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">quiz</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-lg text-on-surface-variant">در حال برگزاری</p>
            <p className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(10 + activeCount)}
            </p>
            <p className="text-label-sm text-on-surface-variant mt-1">۴۸۶ دانش‌آموز آنلاین</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">play_circle</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-lg text-on-surface-variant">زمان‌بندی شده</p>
            <p className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(22 + draftCount)}
            </p>
            <p className="text-label-sm text-on-surface-variant mt-1">۶ آزمون در هفته جاری</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">event_upcoming</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-lg text-on-surface-variant">تکمیل شده</p>
            <p className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(90 + doneCount)}
            </p>
            <p className="text-label-sm text-on-surface-variant mt-1">میانگین نمره کل: ۱۶.۸</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-container-high text-on-primary-fixed-variant flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-2xl">task_alt</span>
          </div>
        </div>
      </section>

      {/* Filters & Table Card */}
      <section className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 shadow-sm overflow-hidden">
        <div className="p-4 md:p-5 border-b border-outline-variant/60 space-y-4">
          {/* Status Tabs */}
          <div aria-label="فیلتر وضعیت آزمون" className="flex flex-wrap items-center gap-2 border-b border-outline-variant/40 pb-3" role="tablist">
            {['همه', 'فعال', 'پیش‌نویس', 'پایان‌یافته'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-4 py-1.5 rounded-full text-label-lg transition-colors whitespace-nowrap ${
                  statusFilter === tab
                    ? 'bg-primary-container text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search & Select Filters */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl pointer-events-none">
                search
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجو در عنوان آزمون یا نام دبیر طراح..."
                className="w-full h-10 pr-10 pl-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-all"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
              >
                <option value="همه">همه دروس</option>
                <option value="ریاضی">ریاضی</option>
                <option value="فیزیک">فیزیک</option>
                <option value="شیمی">شیمی</option>
                <option value="ادبیات فارسی">ادبیات فارسی</option>
                <option value="زبان انگلیسی">زبان انگلیسی</option>
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
              >
                <option value="همه">همه پایه‌ها</option>
                <option value="دهم">دهم</option>
                <option value="یازدهم">یازدهم</option>
                <option value="دوازدهم">دوازدهم</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/60 text-on-surface-variant text-label-md">
                <th className="py-3.5 px-4 font-semibold">عنوان آزمون</th>
                <th className="py-3.5 px-4 font-semibold">درس و پایه</th>
                <th className="py-3.5 px-4 font-semibold">دبیر طراح</th>
                <th className="py-3.5 px-4 font-semibold">تاریخ و زمان</th>
                <th className="py-3.5 px-4 font-semibold">تعداد شرکت‌کنندگان</th>
                <th className="py-3.5 px-4 font-semibold">وضعیت</th>
                <th className="py-3.5 px-4 font-semibold text-center">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40 text-body-md">
              {filteredExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="py-3.5 px-4 font-medium text-on-surface">{exam.title}</td>
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    {exam.subject} - پایه {exam.grade}
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">{exam.teacher}</td>
                  <td className="py-3.5 px-4 text-on-surface-variant tabular-nums">{exam.date}</td>
                  <td className="py-3.5 px-4 text-on-surface tabular-nums font-medium">
                    {formatPersianNumber(exam.participants)} نفر
                  </td>
                  <td className="py-3.5 px-4">{getStatusBadge(exam.status)}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => navigate('exam-take', { examId: exam.id })}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-fixed/40 transition-colors"
                        title="شرکت / پیش‌نمایش آزمون"
                      >
                        <span className="material-symbols-outlined text-xl">play_circle</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setDetailExam(exam)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-fixed/40 transition-colors"
                        title="مشاهده جزئیات"
                      >
                        <span className="material-symbols-outlined text-xl">visibility</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(exam)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed/40 transition-colors"
                        title="ویرایش"
                      >
                        <span className="material-symbols-outlined text-xl">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteExam(exam.id)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
                        title="حذف"
                      >
                        <span className="material-symbols-outlined text-xl">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredExams.length === 0 && (
          <div className="py-12 px-4 text-center">
            <span className="material-symbols-outlined text-4xl text-outline mb-2">search_off</span>
            <p className="text-title-md text-on-surface">آزمونی با این مشخصات یافت نشد</p>
            <p className="text-body-sm text-on-surface-variant mt-1">
              فیلترها را تغییر دهید یا عبارت جستجو را بازبینی کنید.
            </p>
          </div>
        )}

        {/* Pagination Footer */}
        <div className="px-4 py-3.5 border-t border-outline-variant/60 bg-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-body-sm text-on-surface-variant tabular-nums">
            نمایش {formatPersianNumber(filteredExams.length)} از {formatPersianNumber(exams.length)} آزمون
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled
              className="px-3 py-1.5 rounded-lg border border-outline-variant text-on-surface-variant text-label-md disabled:opacity-50"
            >
              قبلی
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary text-label-md tabular-nums"
            >
              ۱
            </button>
            <button
              type="button"
              disabled
              className="px-3 py-1.5 rounded-lg border border-outline-variant text-on-surface-variant text-label-md disabled:opacity-50"
            >
              بعدی
            </button>
          </div>
        </div>
      </section>

      {/* Details Modal */}
      {detailExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">مشخصات آزمون</h3>
              <button
                type="button"
                onClick={() => setDetailExam(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-3">
              <p className="text-title-md text-on-surface">{detailExam.title}</p>
              <div className="grid grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-xl text-body-sm">
                <div>
                  <span className="text-on-surface-variant">درس و پایه: </span>
                  <span className="font-semibold text-on-surface">
                    {detailExam.subject} ({detailExam.grade})
                  </span>
                </div>
                <div>
                  <span className="text-on-surface-variant">دبیر طراح: </span>
                  <span className="font-semibold text-on-surface">{detailExam.teacher}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant">زمان برگزاری: </span>
                  <span className="font-semibold text-on-surface tabular-nums">{detailExam.date}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant">مدت آزمون: </span>
                  <span className="font-semibold text-on-surface tabular-nums">
                    {toPersianDigits(detailExam.durationMinutes)} دقیقه
                  </span>
                </div>
                <div>
                  <span className="text-on-surface-variant">نمره منفی: </span>
                  <span className="font-semibold text-on-surface">
                    {detailExam.negativeMarking ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>
                <div>
                  <span className="text-on-surface-variant">چیدمان تصادفی: </span>
                  <span className="font-semibold text-on-surface">
                    {detailExam.randomizeQuestions ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDetailExam(null)}
                className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-low text-label-lg"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = detailExam.id;
                  setDetailExam(null);
                  navigate('exam-take', { examId: id });
                }}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary text-label-lg flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-lg">play_arrow</span>
                <span>شرکت در آزمون</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">
                {editingExam ? 'ویرایش مشخصات آزمون' : 'ایجاد آزمون جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-label-md text-on-surface-variant mb-1.5">عنوان آزمون</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="مثلاً: آزمون میان‌ترم هندسه تحلیلی"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">درس</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="ریاضی">ریاضی</option>
                  <option value="فیزیک">فیزیک</option>
                  <option value="شیمی">شیمی</option>
                  <option value="ادبیات فارسی">ادبیات فارسی</option>
                  <option value="زبان انگلیسی">زبان انگلیسی</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">پایه تحصیلی</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="دهم">دهم</option>
                  <option value="یازدهم">یازدهم</option>
                  <option value="دوازدهم">دوازدهم</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">دبیر طراح</label>
                <input
                  type="text"
                  value={teacher}
                  onChange={(e) => setTeacher(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">مدت زمان (دقیقه)</label>
                <input
                  type="number"
                  min={5}
                  max={240}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">تاریخ و ساعت</label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">وضعیت</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ExamStatus)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="فعال">فعال</option>
                  <option value="پیش‌نویس">پیش‌نویس</option>
                  <option value="زمان‌بندی شده">زمان‌بندی شده</option>
                  <option value="پایان‌یافته">پایان‌یافته</option>
                </select>
              </div>
              <div className="md:col-span-2 flex flex-wrap gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-body-sm text-on-surface">
                  <input
                    type="checkbox"
                    checked={negativeMarking}
                    onChange={(e) => setNegativeMarking(e.target.checked)}
                    className="rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <span>اعمال نمره منفی (یک‌سوم)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-body-sm text-on-surface">
                  <input
                    type="checkbox"
                    checked={randomizeQuestions}
                    onChange={(e) => setRandomizeQuestions(e.target.checked)}
                    className="rounded border-outline-variant text-primary focus:ring-primary"
                  />
                  <span>چیدمان تصادفی سؤالات و گزینه‌ها</span>
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-outline-variant/60">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-low text-label-lg"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary text-label-lg"
              >
                {editingExam ? 'ذخیره تغییرات' : 'ایجاد آزمون'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
};
