import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { Subject } from '../types';
import { formatPersianNumber } from '../utils/persian';

export const SubjectsPage: React.FC = () => {
  const { subjects, addSubject, updateSubject, deleteSubject, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<Subject | null>(null);

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [grade, setGrade] = useState('دهم');
  const [status, setStatus] = useState<'فعال' | 'غیرفعال'>('فعال');

  const openCreateModal = () => {
    setEditingSubject(null);
    setName('');
    setCode('');
    setGrade('دهم');
    setStatus('فعال');
    setModalOpen(true);
  };

  const openEditModal = (sub: Subject) => {
    setEditingSubject(sub);
    setName(sub.name);
    setCode(sub.code);
    setGrade(sub.grade);
    setStatus(sub.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim()) {
      showToast('لطفاً نام درس و کد درس را وارد کنید.', 'error');
      return;
    }
    if (editingSubject) {
      updateSubject({
        ...editingSubject,
        name: name.trim(),
        code: code.trim().toUpperCase(),
        grade,
        status,
      });
    } else {
      addSubject({
        name: name.trim(),
        code: code.trim().toUpperCase(),
        grade,
        teachersCount: 3,
        questionsCount: 250,
        status,
      });
    }
    setModalOpen(false);
  };

  const filtered = subjects.filter((s) => {
    const q = search.trim().toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q);
    const matchGrade = gradeFilter === 'all' || s.grade === gradeFilter;
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchSearch && matchGrade && matchStatus;
  });

  const totalQuestions = subjects.reduce((sum, s) => sum + s.questionsCount, 0);
  const totalTeachers = subjects.reduce((sum, s) => sum + s.teachersCount, 0);

  return (
    <DashboardLayout breadcrumbs={[{ label: 'مدیریت دروس' }]}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">مدیریت دروس</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            تعریف، ویرایش و سازمان‌دهی دروس آموزشی و اتصال به بانک سوالات
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary hover:bg-primary px-4 py-2.5 rounded-lg text-label-lg shadow-sm transition-all duration-200 active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-on-primary">add</span>
          <span>افزودن درس جدید</span>
        </button>
      </div>

      {/* Bento Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-md text-on-surface-variant">کل دروس تعریف‌شده</p>
            <p className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(subjects.length)} درس
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">menu_book</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-md text-on-surface-variant">مجموع سوالات در بانک</p>
            <p className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(totalQuestions)} سوال
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined">quiz</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-md text-on-surface-variant">دبیران فعال دروس</p>
            <p className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(totalTeachers)} دبیر
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
            <span className="material-symbols-outlined">group</span>
          </div>
        </div>
      </section>

      {/* Filter & Search Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 relative">
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو بر اساس نام درس یا کد درس..."
              className="w-full h-10 pr-10 pl-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            >
              <option value="all">همه پایه‌های تحصیلی</option>
              <option value="دهم">پایه دهم</option>
              <option value="یازدهم">پایه یازدهم</option>
              <option value="دوازدهم">پایه دوازدهم</option>
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="فعال">فعال</option>
              <option value="غیرفعال">غیرفعال</option>
            </select>
          </div>
        </div>
      </section>

      {/* Subjects Data Table */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant font-semibold">کد درس</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant font-semibold">نام درس</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant font-semibold">پایه تحصیلی</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant font-semibold">تعداد دبیران</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant font-semibold">تعداد سوالات در بانک</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant font-semibold">وضعیت</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant font-semibold text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filtered.map((sub) => (
                <tr key={sub.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="py-4 px-4 text-body-md text-on-surface-variant tabular-nums" dir="ltr">
                    <span className="inline-block text-right">{sub.code}</span>
                  </td>
                  <td className="py-4 px-4 text-title-md text-on-surface font-semibold">{sub.name}</td>
                  <td className="py-4 px-4 text-body-md text-on-surface">{sub.grade}</td>
                  <td className="py-4 px-4 text-body-md text-on-surface tabular-nums">
                    {formatPersianNumber(sub.teachersCount)} نفر
                  </td>
                  <td className="py-4 px-4 text-body-md text-on-surface tabular-nums">
                    {formatPersianNumber(sub.questionsCount)} سوال
                  </td>
                  <td className="py-4 px-4">
                    {sub.status === 'فعال' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-primary-fixed text-on-primary-fixed-variant">
                        فعال
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm bg-surface-container-high text-on-surface-variant">
                        غیرفعال
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(sub)}
                        aria-label={`ویرایش ${sub.name}`}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-fixed transition-colors"
                      >
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSubject(sub.id)}
                        aria-label={`حذف ${sub.name}`}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container transition-colors"
                      >
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 px-4 text-center">
            <span className="material-symbols-outlined text-on-surface-variant mb-2">search_off</span>
            <p className="text-title-md text-on-surface">درسی با این مشخصات یافت نشد</p>
            <p className="text-body-sm text-on-surface-variant mt-1">
              فیلترها یا عبارت جستجو را تغییر دهید.
            </p>
          </div>
        )}

        <div className="px-4 py-3 bg-surface-container-low border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-body-sm text-on-surface-variant tabular-nums">
            نمایش {formatPersianNumber(filtered.length)} از {formatPersianNumber(subjects.length)} درس
          </p>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled
              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-label-md text-on-surface-variant opacity-50 cursor-not-allowed"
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
              className="px-3 py-1.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-label-md text-on-surface-variant opacity-50 cursor-not-allowed"
            >
              بعدی
            </button>
          </div>
        </div>
      </section>

      {/* Add / Edit Subject Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-sm">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant">
              <h3 className="text-title-lg text-on-surface">
                {editingSubject ? 'ویرایش درس' : 'افزودن درس جدید'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div>
                <label className="block text-label-md text-on-surface mb-1.5">نام درس</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: حسابان"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-label-md text-on-surface mb-1.5">کد درس</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="CALC-110"
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface text-right"
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-1.5">پایه تحصیلی</label>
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
              </div>
              <div>
                <label className="block text-label-md text-on-surface mb-1.5">وضعیت</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'فعال' | 'غیرفعال')}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="فعال">فعال</option>
                  <option value="غیرفعال">غیرفعال</option>
                </select>
              </div>
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-label-lg text-on-surface hover:bg-surface-container-low"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary"
                >
                  {editingSubject ? 'ذخیره تغییرات' : 'ثبت درس'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
