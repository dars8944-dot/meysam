import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { ClassRoom } from '../types';
import { formatPersianNumber, toPersianDigits } from '../utils/persian';

export const ClassesPage: React.FC = () => {
  const { classes, addClassRoom, updateClassRoom, deleteClassRoom, students, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [viewClass, setViewClass] = useState<ClassRoom | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<ClassRoom | null>(null);

  const [name, setName] = useState('');
  const [grade, setGrade] = useState('دهم');
  const [capacity, setCapacity] = useState(30);
  const [advisorTeacher, setAdvisorTeacher] = useState('');
  const [status, setStatus] = useState<'فعال' | 'غیرفعال'>('فعال');

  const openCreateModal = () => {
    setEditingClass(null);
    setName('');
    setGrade('دهم');
    setCapacity(30);
    setAdvisorTeacher('');
    setStatus('فعال');
    setModalOpen(true);
  };

  const openEditModal = (cls: ClassRoom) => {
    setEditingClass(cls);
    setName(cls.name);
    setGrade(cls.grade);
    setCapacity(cls.capacity);
    setAdvisorTeacher(cls.advisorTeacher);
    setStatus(cls.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !advisorTeacher.trim()) {
      showToast('لطفاً نام کلاس و دبیر راهنما را وارد کنید.', 'error');
      return;
    }
    if (editingClass) {
      updateClassRoom({
        ...editingClass,
        name: name.trim(),
        grade,
        capacity,
        advisorTeacher: advisorTeacher.trim(),
        status,
      });
    } else {
      addClassRoom({
        name: name.trim(),
        grade,
        advisorTeacher: advisorTeacher.trim(),
        studentsCount: 0,
        capacity,
        status,
      });
    }
    setModalOpen(false);
  };

  const filtered = classes.filter((c) => {
    const matchSearch =
      !search.trim() ||
      c.name.includes(search.trim()) ||
      c.advisorTeacher.includes(search.trim());
    const matchGrade = gradeFilter === 'all' || c.grade === gradeFilter;
    const matchStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchSearch && matchGrade && matchStatus;
  });

  const activeClasses = classes.filter((c) => c.status === 'فعال').length;
  const totalStudents = classes.reduce((sum, c) => sum + c.studentsCount, 0);
  const totalCapacity = classes.reduce((sum, c) => sum + c.capacity, 0);
  const fillRate = totalCapacity > 0 ? Math.round((totalStudents / totalCapacity) * 100) : 92;

  return (
    <DashboardLayout breadcrumbs={[{ label: 'مدیریت کلاس‌ها' }]}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">مدیریت کلاس‌ها</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            مشاهده، دسته‌بندی و مدیریت کلاس‌های درسی، دبیران راهنما و ظرفیت دانش‌آموزان
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary-container text-label-lg px-4 py-2 rounded-lg shadow-sm transition-all duration-200 active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>افزودن کلاس جدید</span>
        </button>
      </div>

      {/* Bento Summary Cards */}
      <section aria-label="خلاصه وضعیت کلاس‌ها" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">کل کلاس‌های فعال</div>
            <div className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(14 + activeClasses)} کلاس
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">class</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">مجموع دانش‌آموزان</div>
            <div className="text-headline-md text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(346 + totalStudents)} نفر
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined">groups</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">میانگین تکمیل ظرفیت</div>
            <div className="text-headline-md text-on-surface mt-1 tabular-nums">
              {toPersianDigits(fillRate)}٪
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-container text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">trending_up</span>
          </div>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-6 relative">
            <span className="material-symbols-outlined text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2 text-[20px]">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو در نام کلاس یا دبیر راهنما..."
              className="w-full h-10 pr-10 pl-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
            >
              <option value="all">همه پایه‌ها</option>
              <option value="دهم">پایه دهم</option>
              <option value="یازدهم">پایه یازدهم</option>
              <option value="دوازدهم">پایه دوازدهم</option>
            </select>
          </div>
          <div className="md:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="فعال">فعال</option>
              <option value="غیرفعال">غیرفعال</option>
            </select>
          </div>
        </div>
      </section>

      {/* Classes Data Table Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant">نام کلاس</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant">پایه</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant">دبیر راهنما</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant">تعداد دانش‌آموزان</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant">وضعیت</th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filtered.map((cls) => (
                <tr key={cls.id} className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-4 px-4 text-title-md text-on-surface">{cls.name}</td>
                  <td className="py-4 px-4 text-body-md text-on-surface-variant">پایه {cls.grade}</td>
                  <td className="py-4 px-4 text-body-md text-on-surface">{cls.advisorTeacher}</td>
                  <td className="py-4 px-4 text-body-md text-on-surface tabular-nums">
                    {formatPersianNumber(cls.studentsCount)} نفر
                  </td>
                  <td className="py-4 px-4">
                    {cls.status === 'فعال' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-primary-fixed text-on-primary-fixed-variant whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        فعال
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-label-sm bg-surface-container-high text-on-surface-variant whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-outline" />
                        غیرفعال
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setViewClass(cls)}
                        className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                        title="مشاهده دانش‌آموزان"
                      >
                        <span className="material-symbols-outlined text-[20px]">visibility</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(cls)}
                        className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                        title="ویرایش"
                      >
                        <span className="material-symbols-outlined text-[20px]">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteClassRoom(cls.id)}
                        className="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors"
                        title="حذف"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-body-md text-on-surface-variant">
                    کلاسی با این مشخصات یافت نشد.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3.5 border-t border-outline-variant bg-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-body-sm text-on-surface-variant tabular-nums">
            نمایش ۱ تا {formatPersianNumber(filtered.length)} از {formatPersianNumber(classes.length)} کلاس
          </div>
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
              className="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container text-label-md tabular-nums"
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

      {/* View Students Modal */}
      {viewClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h3 className="text-title-lg text-on-surface">فهرست کلاس {viewClass.name}</h3>
              <button
                type="button"
                onClick={() => setViewClass(null)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="text-body-sm text-on-surface-variant flex justify-between bg-surface-container-low p-3 rounded-lg">
              <span>دبیر راهنما: {viewClass.advisorTeacher}</span>
              <span className="tabular-nums">
                ظرفیت: {formatPersianNumber(viewClass.studentsCount)} / {formatPersianNumber(viewClass.capacity)}
              </span>
            </div>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {students
                .filter((s) => s.grade === viewClass.grade)
                .map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-outline-variant/60 text-body-sm"
                  >
                    <span className="font-medium text-on-surface">
                      {s.firstName} {s.lastName}
                    </span>
                    <span className="text-primary font-semibold tabular-nums">
                      معدل: {toPersianDigits(s.averageScore.toFixed(2))}
                    </span>
                  </div>
                ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setViewClass(null)}
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Class Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-on-background/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="text-title-lg text-on-surface">
                {editingClass ? 'ویرایش کلاس' : 'افزودن کلاس جدید'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-label-md text-on-surface mb-1.5">نام کلاس</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: دهم ریاضی - ب"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-label-md text-on-surface mb-1.5">پایه تحصیلی</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
                  >
                    <option value="دهم">پایه دهم</option>
                    <option value="یازدهم">پایه یازدهم</option>
                    <option value="دوازدهم">پایه دوازدهم</option>
                  </select>
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-1.5">ظرفیت</label>
                  <input
                    type="number"
                    min={5}
                    max={60}
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-label-md text-on-surface mb-1.5">دبیر راهنما</label>
                <input
                  type="text"
                  required
                  value={advisorTeacher}
                  onChange={(e) => setAdvisorTeacher(e.target.value)}
                  placeholder="نام و نام خانوادگی دبیر"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface mb-1.5">وضعیت کلاس</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as 'فعال' | 'غیرفعال')}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
                >
                  <option value="فعال">فعال</option>
                  <option value="غیرفعال">غیرفعال</option>
                </select>
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-low text-label-lg"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary-container text-label-lg"
                >
                  {editingClass ? 'ذخیره تغییرات' : 'ثبت کلاس'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
