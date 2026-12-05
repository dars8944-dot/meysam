import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { MONTHLY_CHART_DATA } from '../data/initialData';
import { Exam } from '../types';
import { downloadCsv, formatPersianNumber, toPersianDigits } from '../utils/persian';

export const DashboardPage: React.FC = () => {
  const {
    exams,
    teachers,
    students,
    activities,
    globalSearch,
    navigate,
    addExam,
    showToast,
  } = useApp();

  const [detailExam, setDetailExam] = useState<Exam | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formSubject, setFormSubject] = useState('ریاضی');
  const [formGrade, setFormGrade] = useState('دوازدهم');
  const [formTeacher, setFormTeacher] = useState('استاد محمد کریمی');
  const [formDuration, setFormDuration] = useState('45');

  const activeExamsCount = exams.filter((e) => e.status === 'فعال').length;
  const totalStudentsDisplay = 1234 + students.length;
  const totalTeachersDisplay = 42 + teachers.length;
  const totalExamsDisplay = 309 + exams.length;

  const q = globalSearch.trim();
  const visibleExams = exams
    .filter(
      (e) =>
        !q ||
        e.title.includes(q) ||
        e.teacher.includes(q) ||
        e.subject.includes(q)
    )
    .slice(0, 6);

  const handleDownloadReport = () => {
    downloadCsv(
      'azmoonyar-dashboard-report.csv',
      ['عنوان آزمون', 'درس', 'پایه', 'دبیر', 'زمان برگزاری', 'شرکت‌کنندگان', 'وضعیت'],
      exams.map((e) => [
        e.title,
        e.subject,
        e.grade,
        e.teacher,
        e.date,
        e.participants,
        e.status,
      ])
    );
    showToast('فایل گزارش وضعیت آزمون‌ها با موفقیت دانلود شد.');
  };

  const handleQuickCreate = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!formTitle.trim()) {
      showToast('لطفاً عنوان آزمون را وارد کنید.', 'error');
      return;
    }
    addExam({
      title: formTitle.trim(),
      subject: formSubject,
      grade: formGrade,
      teacher: formTeacher,
      date: '۱۴۰۳/۰۸/۲۲ - ساعت ۰۹:۰۰',
      durationMinutes: Number(formDuration) || 45,
      participants: 0,
      status: 'فعال',
      negativeMarking: false,
      randomizeQuestions: true,
      questionIds: [1, 2, 3, 4],
    });
    setFormTitle('');
    setCreateOpen(false);
  };

  const getActivityIconWrap = (scheme: string) => {
    if (scheme === 'primary') return 'bg-primary-fixed text-primary';
    if (scheme === 'secondary') return 'bg-secondary-fixed text-secondary';
    if (scheme === 'tertiary') return 'bg-tertiary-fixed text-tertiary';
    return 'bg-surface-container-high text-primary';
  };

  const getStatusBadge = (status: Exam['status']) => {
    if (status === 'فعال') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm font-medium whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
          در حال برگزاری
        </span>
      );
    }
    if (status === 'پیش‌نویس' || status === 'زمان‌بندی شده') {
      return (
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-label-sm font-medium whitespace-nowrap">
          {status === 'پیش‌نویس' ? 'زمان‌بندی شده' : status}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm font-medium whitespace-nowrap">
        تکمیل شده
      </span>
    );
  };

  return (
    <DashboardLayout
      breadcrumbs={[{ label: 'نمای کلی مدیریت' }]}
      showSearch
      searchPlaceholder="جستجو در آزمون‌ها، کاربران..."
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">داشبورد مدیر اصلی</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            نمای کلی وضعیت آموزشی، آزمون‌های فعال و عملکرد دانش‌آموزان
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={handleDownloadReport}
            className="px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-label-lg hover:bg-surface-container-low transition-colors duration-200 flex items-center gap-2 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-lg">download</span>
            <span>خروجی گزارش</span>
          </button>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary transition-colors duration-200 flex items-center gap-2 shadow-sm whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-lg">add</span>
            <span>ایجاد آزمون جدید</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-on-surface-variant">کل دانش‌آموزان</span>
            <div className="w-10 h-10 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">group</span>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-headline-lg text-on-surface tabular-nums">
              {formatPersianNumber(totalStudentsDisplay)}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm tabular-nums">
              <span className="material-symbols-outlined text-xs">trending_up</span>
              +۱۲٪
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-on-surface-variant">کل دبیران</span>
            <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined">school</span>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-headline-lg text-on-surface tabular-nums">
              {formatPersianNumber(totalTeachersDisplay)}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm tabular-nums">
              +۳ جدید
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-on-surface-variant">کل آزمون‌ها</span>
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">quiz</span>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-headline-lg text-on-surface tabular-nums">
              {formatPersianNumber(totalExamsDisplay)}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-label-sm tabular-nums">
              +۱۸ این ماه
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <span className="text-label-lg text-on-surface-variant">آزمون‌های فعال</span>
            <div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-tertiary">
              <span className="material-symbols-outlined">play_circle</span>
            </div>
          </div>
          <div className="flex items-end justify-between">
            <span className="text-headline-lg text-on-surface tabular-nums">
              {formatPersianNumber(activeExamsCount + 10)}
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
              در حال برگزاری
            </span>
          </div>
        </div>
      </section>

      {/* Bento Grid: Chart (8 cols) + Recent Activities (4 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Performance Chart */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-title-lg text-on-surface">نمودار میانگین نمرات و مشارکت در آزمون‌ها</h2>
              <p className="text-body-sm text-on-surface-variant">
                روند ماهانه از مهر تا خرداد (سال تحصیلی ۱۴۰۳-۱۴۰۴)
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-primary-container" />
                <span className="text-label-md text-on-surface-variant">میانگین نمرات</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-secondary-container" />
                <span className="text-label-md text-on-surface-variant">نرخ مشارکت</span>
              </div>
            </div>
          </div>

          <div className="relative h-64 flex items-end justify-between gap-2 sm:gap-4 pt-6 pb-2 border-b border-outline-variant">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-2 pt-6">
              <div className="border-b border-dashed border-outline-variant/60 w-full" />
              <div className="border-b border-dashed border-outline-variant/60 w-full" />
              <div className="border-b border-dashed border-outline-variant/60 w-full" />
              <div className="border-b border-dashed border-outline-variant/60 w-full" />
            </div>
            {MONTHLY_CHART_DATA.map((item) => (
              <div
                key={item.month}
                className="relative z-10 flex-1 flex flex-col items-center gap-2 h-full justify-end group"
              >
                <div className="w-full max-w-10 flex items-end justify-center gap-1 h-full relative">
                  <div
                    className="w-3.5 bg-primary-container rounded-t-sm transition-all duration-300 group-hover:bg-primary"
                    style={{ height: `${item.average}%` }}
                    title={`میانگین: ${toPersianDigits(item.average)}٪`}
                  />
                  <div
                    className="w-3.5 bg-secondary-container rounded-t-sm transition-all duration-300 group-hover:bg-secondary"
                    style={{ height: `${item.participation}%` }}
                    title={`مشارکت: ${toPersianDigits(item.participation)}٪`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-4 text-center">
            {MONTHLY_CHART_DATA.map((item) => (
              <span key={item.month} className="flex-1 text-label-md text-on-surface-variant">
                {item.month}
              </span>
            ))}
          </div>
        </div>

        {/* Recent Activities Feed */}
        <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h2 className="text-title-lg text-on-surface">فعالیت‌های اخیر</h2>
            <button
              type="button"
              onClick={() => navigate('reports')}
              className="text-label-md text-primary hover:underline"
            >
              مشاهده همه
            </button>
          </div>
          <div className="flex flex-col gap-4">
            {activities.slice(0, 4).map((act, idx) => {
              const parts = act.message.split('{highlight}');
              return (
                <div
                  key={act.id}
                  className={`flex items-start gap-3 ${
                    idx < 3 ? 'pb-4 border-b border-outline-variant/60' : ''
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${getActivityIconWrap(
                      act.colorScheme
                    )}`}
                  >
                    <span className="material-symbols-outlined text-lg">{act.icon}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-body-sm text-on-surface">
                      {parts[0]}
                      <span className="font-semibold">{act.highlight}</span>
                      {parts[1] ?? ''}
                    </p>
                    <span className="text-label-sm text-on-surface-variant">{act.timeAgo}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick-Access Table of Active Exams */}
      <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-outline-variant">
          <div>
            <h2 className="text-title-lg text-on-surface">آزمون‌های فعال و پیش‌رو</h2>
            <p className="text-body-sm text-on-surface-variant">
              دسترسی سریع به وضعیت برگزاری و شرکت‌کنندگان
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('exams')}
            className="text-label-lg text-primary hover:underline flex items-center gap-1"
          >
            <span>مدیریت همه آزمون‌ها</span>
            <span className="material-symbols-outlined text-base">chevron_left</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="py-3.5 px-6 text-label-md text-on-surface-variant">نام آزمون</th>
                <th className="py-3.5 px-6 text-label-md text-on-surface-variant">دبیر مربوطه</th>
                <th className="py-3.5 px-6 text-label-md text-on-surface-variant">تاریخ و زمان</th>
                <th className="py-3.5 px-6 text-label-md text-on-surface-variant">شرکت‌کنندگان</th>
                <th className="py-3.5 px-6 text-label-md text-on-surface-variant">وضعیت</th>
                <th className="py-3.5 px-6 text-label-md text-on-surface-variant text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {visibleExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-4 px-6 text-body-md text-on-surface font-medium">{exam.title}</td>
                  <td className="py-4 px-6 text-body-md text-on-surface-variant">{exam.teacher}</td>
                  <td className="py-4 px-6 text-body-sm text-on-surface-variant tabular-nums">
                    {exam.date}
                  </td>
                  <td className="py-4 px-6 text-body-md text-on-surface tabular-nums">
                    {formatPersianNumber(exam.participants)} نفر
                  </td>
                  <td className="py-4 px-6">{getStatusBadge(exam.status)}</td>
                  <td className="py-4 px-6 text-left">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        aria-label="مشاهده جزئیات"
                        onClick={() => setDetailExam(exam)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">visibility</span>
                      </button>
                      <button
                        type="button"
                        aria-label="ورود به آزمون"
                        onClick={() => navigate('exam-take', { examId: exam.id })}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed/40 transition-colors"
                        title="پیش‌نمایش و شرکت در آزمون"
                      >
                        <span className="material-symbols-outlined text-lg">play_arrow</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {visibleExams.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-body-md text-on-surface-variant">
                    آزمونی مطابق عبارت جستجو یافت نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Exam Details Modal */}
      {detailExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">جزئیات آزمون</h3>
              <button
                type="button"
                onClick={() => setDetailExam(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="space-y-3 text-body-md">
              <p className="font-bold text-on-surface text-title-md">{detailExam.title}</p>
              <div className="grid grid-cols-2 gap-3 text-body-sm bg-surface-container-low p-4 rounded-xl">
                <div>
                  <span className="text-on-surface-variant">درس: </span>
                  <span className="font-semibold text-on-surface">{detailExam.subject}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant">پایه: </span>
                  <span className="font-semibold text-on-surface">{detailExam.grade}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant">دبیر طراح: </span>
                  <span className="font-semibold text-on-surface">{detailExam.teacher}</span>
                </div>
                <div>
                  <span className="text-on-surface-variant">مدت آزمون: </span>
                  <span className="font-semibold text-on-surface tabular-nums">
                    {toPersianDigits(detailExam.durationMinutes)} دقیقه
                  </span>
                </div>
                <div>
                  <span className="text-on-surface-variant">شرکت‌کنندگان: </span>
                  <span className="font-semibold text-on-surface tabular-nums">
                    {formatPersianNumber(detailExam.participants)} نفر
                  </span>
                </div>
                <div>
                  <span className="text-on-surface-variant">نمره منفی: </span>
                  <span className="font-semibold text-on-surface">
                    {detailExam.negativeMarking ? 'دارد (یک‌سوم)' : 'ندارد'}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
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
                <span className="material-symbols-outlined text-lg">play_circle</span>
                <span>شرکت / پیش‌نمایش آزمون</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Create Exam Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <form
            onSubmit={handleQuickCreate}
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">ایجاد آزمون جدید</h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">عنوان آزمون</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="مثلاً: آزمون جامع فصل اول حسابان"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-1.5">درس</label>
                  <select
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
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
                    value={formGrade}
                    onChange={(e) => setFormGrade(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                  >
                    <option value="دهم">دهم</option>
                    <option value="یازدهم">یازدهم</option>
                    <option value="دوازدهم">دوازدهم</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-1.5">دبیر طراح</label>
                  <input
                    type="text"
                    value={formTeacher}
                    onChange={(e) => setFormTeacher(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface-variant mb-1.5">مدت زمان (دقیقه)</label>
                  <input
                    type="number"
                    min={10}
                    max={180}
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-low text-label-lg"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary text-label-lg"
              >
                ثبت و انتشار آزمون
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
};
