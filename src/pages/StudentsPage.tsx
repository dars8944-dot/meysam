import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { Student } from '../types';
import { formatPersianNumber, toPersianDigits } from '../utils/persian';

export const StudentsPage: React.FC = () => {
  const { students, updateStudent, deleteStudent, navigate, results } = useApp();

  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');

  const [reportStudent, setReportStudent] = useState<Student | null>(null);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editFirst, setEditFirst] = useState('');
  const [editLast, setEditLast] = useState('');
  const [editGrade, setEditGrade] = useState('دوازدهم');
  const [editClass, setEditClass] = useState('الف');
  const [editStatus, setEditStatus] = useState<Student['status']>('فعال');

  const openEditModal = (st: Student) => {
    setEditingStudent(st);
    setEditFirst(st.firstName);
    setEditLast(st.lastName);
    setEditGrade(st.grade);
    setEditClass(st.classroom);
    setEditStatus(st.status);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStudent) return;
    updateStudent({
      ...editingStudent,
      firstName: editFirst.trim(),
      lastName: editLast.trim(),
      grade: editGrade,
      classroom: editClass,
      status: editStatus,
    });
    setEditingStudent(null);
  };

  const filtered = students.filter((st) => {
    const fullName = `${st.firstName} ${st.lastName}`;
    const matchSearch =
      !search.trim() ||
      fullName.includes(search.trim()) ||
      st.nationalId.includes(search.trim()) ||
      st.studentCode.includes(search.trim());
    const matchGrade = gradeFilter === 'all' || st.grade === gradeFilter;
    const matchClass = classFilter === 'all' || st.classroom === classFilter;
    return matchSearch && matchGrade && matchClass;
  });

  const activeCount = students.filter((s) => s.status === 'فعال').length;
  const reviewCount = students.filter((s) => s.status === 'نیاز به بررسی').length;
  const avgScore =
    students.length > 0
      ? (students.reduce((sum, s) => sum + s.averageScore, 0) / students.length).toFixed(2)
      : '۰';

  const getStatusBadge = (st: Student['status']) => {
    if (st === 'فعال') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-primary-fixed text-on-primary-fixed-variant whitespace-nowrap">
          فعال
        </span>
      );
    }
    if (st === 'نیاز به بررسی') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-tertiary-fixed text-on-tertiary-fixed-variant whitespace-nowrap">
          نیاز به بررسی
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-error-container text-on-error-container whitespace-nowrap">
        غیرفعال
      </span>
    );
  };

  return (
    <DashboardLayout breadcrumbs={[{ label: 'مدیریت دانش‌آموزان' }]}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">مدیریت دانش‌آموزان</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            پایش وضعیت تحصیلی، مشاهده کارنامه‌ها و مدیریت پرونده دانش‌آموزان
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('add-student')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary transition-colors shadow-sm self-start sm:self-auto whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>افزودن دانش‌آموز</span>
        </button>
      </div>

      {/* Summary Bento KPIs */}
      <section aria-label="آمار کلی دانش‌آموزان" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-label-md text-on-surface-variant">کل دانش‌آموزان</span>
            <span className="text-headline-sm text-on-surface tabular-nums">
              {formatPersianNumber(242 + students.length)}
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">groups</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-label-md text-on-surface-variant">دانش‌آموزان فعال</span>
            <span className="text-headline-sm text-on-surface tabular-nums">
              {formatPersianNumber(230 + activeCount)}
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined">verified_user</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-label-md text-on-surface-variant">میانگین کل نمرات</span>
            <span className="text-headline-sm text-on-surface tabular-nums">
              {toPersianDigits(avgScore)}
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-surface-container text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">grade</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-label-md text-on-surface-variant">نیاز به بررسی</span>
            <span className="text-headline-sm text-tertiary tabular-nums">
              {formatPersianNumber(13 + reviewCount)}
            </span>
          </div>
          <div className="w-11 h-11 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
            <span className="material-symbols-outlined">pending_actions</span>
          </div>
        </div>
      </section>

      {/* Filter & Data Table Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 md:p-5 border-b border-outline-variant flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجوی نام یا کد ملی..."
              className="w-full h-10 pr-10 pl-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-label-md text-on-surface-variant" htmlFor="st-grade-filter">
                پایه:
              </label>
              <select
                id="st-grade-filter"
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-sm"
              >
                <option value="all">همه پایه‌ها</option>
                <option value="دهم">دهم</option>
                <option value="یازدهم">یازدهم</option>
                <option value="دوازدهم">دوازدهم</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-label-md text-on-surface-variant" htmlFor="st-class-filter">
                کلاس:
              </label>
              <select
                id="st-class-filter"
                value={classFilter}
                onChange={(e) => setClassFilter(e.target.value)}
                className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-sm"
              >
                <option value="all">همه کلاس‌ها</option>
                <option value="الف">الف</option>
                <option value="ب">ب</option>
                <option value="ج">ج</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant text-on-surface-variant text-label-md">
                <th className="py-3.5 px-4 font-semibold">نام و نام خانوادگی</th>
                <th className="py-3.5 px-4 font-semibold">کد ملی</th>
                <th className="py-3.5 px-4 font-semibold">پایه</th>
                <th className="py-3.5 px-4 font-semibold">کلاس</th>
                <th className="py-3.5 px-4 font-semibold">میانگین نمره</th>
                <th className="py-3.5 px-4 font-semibold">وضعیت</th>
                <th className="py-3.5 px-4 font-semibold text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-body-md">
              {filtered.map((st, idx) => (
                <tr key={st.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-title-md shrink-0 ${
                          idx % 3 === 0
                            ? 'bg-primary-fixed text-primary'
                            : idx % 3 === 1
                              ? 'bg-secondary-fixed text-secondary'
                              : 'bg-surface-container-high text-primary'
                        }`}
                      >
                        {st.firstName.charAt(0)}
                      </div>
                      <span className="font-medium text-on-surface">
                        {st.firstName} {st.lastName}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 tabular-nums text-on-surface-variant">{st.nationalId}</td>
                  <td className="py-3.5 px-4 text-on-surface">{st.grade}</td>
                  <td className="py-3.5 px-4 text-on-surface">{st.classroom}</td>
                  <td
                    className={`py-3.5 px-4 tabular-nums font-semibold ${
                      st.averageScore < 15 ? 'text-error' : 'text-primary'
                    }`}
                  >
                    {toPersianDigits(st.averageScore.toFixed(2))}
                  </td>
                  <td className="py-3.5 px-4">{getStatusBadge(st.status)}</td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setReportStudent(st)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                        title="مشاهده کارنامه"
                      >
                        <span className="material-symbols-outlined text-[19px]">description</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(st)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors"
                        title="ویرایش"
                      >
                        <span className="material-symbols-outlined text-[19px]">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteStudent(st.id)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container transition-colors"
                        title="حذف"
                      >
                        <span className="material-symbols-outlined text-[19px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 px-4 text-center flex flex-col items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[40px] text-on-surface-variant">
              person_search
            </span>
            <p className="text-title-md text-on-surface">دانش‌آموزی با این مشخصات یافت نشد</p>
            <p className="text-body-sm text-on-surface-variant">
              لطفاً عبارت جستجو یا فیلترهای انتخابی را تغییر دهید.
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="p-4 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4 bg-surface-container-lowest">
          <span className="text-body-sm text-on-surface-variant tabular-nums">
            نمایش ۱ تا {formatPersianNumber(filtered.length)} از {formatPersianNumber(students.length)}{' '}
            دانش‌آموز
          </span>
          <nav aria-label="صفحه‌بندی" className="flex items-center gap-1.5">
            <button
              type="button"
              disabled
              className="w-9 h-9 rounded-lg border border-outline-variant flex items-center justify-center text-on-surface-variant disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_right</span>
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded-lg bg-primary-container text-on-primary text-label-md flex items-center justify-center tabular-nums"
            >
              ۱
            </button>
            <button
              type="button"
              disabled
              className="w-9 h-9 rounded-lg border border-outline-variant flex items-center justify-center text-on-surface-variant disabled:opacity-40"
            >
              <span className="material-symbols-outlined text-[18px]">chevron_left</span>
            </button>
          </nav>
        </div>
      </section>

      {/* Student Report Card Modal */}
      {reportStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">
                کارنامه تحصیلی {reportStudent.firstName} {reportStudent.lastName}
              </h3>
              <button
                type="button"
                onClick={() => setReportStudent(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="bg-surface-container-low rounded-xl p-4 grid grid-cols-2 gap-3 text-body-sm">
              <div>
                <span className="text-on-surface-variant">شماره دانش‌آموزی: </span>
                <strong className="tabular-nums">{reportStudent.studentCode}</strong>
              </div>
              <div>
                <span className="text-on-surface-variant">پایه و کلاس: </span>
                <strong>
                  {reportStudent.grade} - کلاس {reportStudent.classroom}
                </strong>
              </div>
              <div>
                <span className="text-on-surface-variant">میانگین کل: </span>
                <strong className="text-primary tabular-nums">
                  {toPersianDigits(reportStudent.averageScore.toFixed(2))} از ۲۰
                </strong>
              </div>
              <div>
                <span className="text-on-surface-variant">وضعیت پرونده: </span>
                <strong>{reportStudent.status}</strong>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="text-label-lg text-on-surface">آخرین آزمون‌های ثبت‌شده</h4>
              {results
                .filter((r) => r.studentName.includes(reportStudent.lastName))
                .slice(0, 3)
                .map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between p-3 rounded-lg border border-outline-variant/60 text-body-sm"
                  >
                    <span>{r.examTitle}</span>
                    <span className="font-bold text-primary tabular-nums">
                      {toPersianDigits(r.scoreOutOf20)} / ۲۰
                    </span>
                  </div>
                ))}
              {results.filter((r) => r.studentName.includes(reportStudent.lastName)).length === 0 && (
                <p className="text-body-sm text-on-surface-variant">
                  آزمون جدیدی در این بازه ثبت نشده است؛ معدل تجمیعی بر اساس سوابق محاسبه شده است.
                </p>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReportStudent(null)}
                className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface text-label-lg"
              >
                بستن
              </button>
              <button
                type="button"
                onClick={() => {
                  setReportStudent(null);
                  navigate('reports');
                }}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg"
              >
                ورود به بخش کارنامه‌ها
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSaveEdit}
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">ویرایش اطلاعات دانش‌آموز</h3>
              <button
                type="button"
                onClick={() => setEditingStudent(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">نام</label>
                <input
                  type="text"
                  required
                  value={editFirst}
                  onChange={(e) => setEditFirst(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">نام خانوادگی</label>
                <input
                  type="text"
                  required
                  value={editLast}
                  onChange={(e) => setEditLast(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">پایه</label>
                <select
                  value={editGrade}
                  onChange={(e) => setEditGrade(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest"
                >
                  <option value="دهم">دهم</option>
                  <option value="یازدهم">یازدهم</option>
                  <option value="دوازدهم">دوازدهم</option>
                </select>
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1">کلاس</label>
                <select
                  value={editClass}
                  onChange={(e) => setEditClass(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest"
                >
                  <option value="الف">الف</option>
                  <option value="ب">ب</option>
                  <option value="ج">ج</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-label-md text-on-surface-variant mb-1">وضعیت</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value as Student['status'])}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest"
                >
                  <option value="فعال">فعال</option>
                  <option value="نیاز به بررسی">نیاز به بررسی</option>
                  <option value="غیرفعال">غیرفعال</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditingStudent(null)}
                className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface text-label-lg"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg"
              >
                ذخیره تغییرات
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
};
