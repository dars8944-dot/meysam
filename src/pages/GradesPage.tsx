import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { GradeLevel } from '../types';
import { formatPersianNumber, toPersianDigits } from '../utils/persian';

export const GradesPage: React.FC = () => {
  const { grades, addGrade, updateGrade, deleteGrade, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGrade, setEditingGrade] = useState<GradeLevel | null>(null);

  const [name, setName] = useState('');
  const [numberLabel, setNumberLabel] = useState('');
  const [level, setLevel] = useState<GradeLevel['level']>('متوسطه دوم');
  const [classesCount, setClassesCount] = useState(4);
  const [studentsCount, setStudentsCount] = useState(120);
  const [status, setStatus] = useState<'فعال' | 'غیرفعال'>('فعال');

  const openCreateModal = () => {
    setEditingGrade(null);
    setName('');
    setNumberLabel('۶');
    setLevel('متوسطه دوم');
    setClassesCount(4);
    setStudentsCount(120);
    setStatus('فعال');
    setModalOpen(true);
  };

  const openEditModal = (g: GradeLevel) => {
    setEditingGrade(g);
    setName(g.name);
    setNumberLabel(g.numberLabel);
    setLevel(g.level);
    setClassesCount(g.classesCount);
    setStudentsCount(g.studentsCount);
    setStatus(g.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('لطفاً نام پایه تحصیلی را وارد کنید.', 'error');
      return;
    }
    if (editingGrade) {
      updateGrade({
        ...editingGrade,
        name: name.trim(),
        numberLabel: toPersianDigits(numberLabel.trim() || '۱۰'),
        level,
        classesCount,
        studentsCount,
        status,
      });
    } else {
      addGrade({
        name: name.trim(),
        numberLabel: toPersianDigits(numberLabel.trim() || '۶'),
        level,
        classesCount,
        studentsCount,
        status,
      });
    }
    setModalOpen(false);
  };

  const filtered = grades.filter(
    (g) => !search.trim() || g.name.includes(search.trim()) || g.level.includes(search.trim())
  );

  const activeCount = grades.filter((g) => g.status === 'فعال').length;
  const totalStudents = grades.reduce((sum, g) => sum + g.studentsCount, 0);

  return (
    <DashboardLayout breadcrumbs={[{ label: 'مدیریت پایه‌ها' }]}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">مدیریت پایه‌ها</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            تعریف، ویرایش و سازمان‌دهی پایه‌های تحصیلی، کلاس‌ها و ظرفیت دانش‌آموزان
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-label-lg px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          <span>افزودن پایه جدید</span>
        </button>
      </div>

      {/* 3 Summary Stat Cards */}
      <section aria-label="آمار کلی پایه‌ها" className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">کل پایه‌ها</div>
            <div className="text-headline-lg text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(grades.length)}{' '}
              <span className="text-body-md text-on-surface-variant font-normal">پایه</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">layers</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">پایه‌های فعال</div>
            <div className="text-headline-lg text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(activeCount)}{' '}
              <span className="text-body-md text-on-surface-variant font-normal">پایه فعال</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-surface-container-high text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">check_circle</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">کل دانش‌آموزان</div>
            <div className="text-headline-lg text-on-surface mt-1 tabular-nums">
              {formatPersianNumber(totalStudents)}{' '}
              <span className="text-body-md text-on-surface-variant font-normal">نفر</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]">groups</span>
          </div>
        </div>
      </section>

      {/* Data Table Card */}
      <section className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 md:p-5 border-b border-outline-variant/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو در پایه‌ها..."
              className="w-full h-10 pr-10 pl-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary-container"
            />
          </div>
          <div className="text-body-sm text-on-surface-variant tabular-nums">
            نمایش {formatPersianNumber(filtered.length)} پایه تحصیلی
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low/70 border-b border-outline-variant/70">
                <th className="py-3.5 px-5 text-label-md text-on-surface-variant">نام پایه</th>
                <th className="py-3.5 px-5 text-label-md text-on-surface-variant">مقطع تحصیلی</th>
                <th className="py-3.5 px-5 text-label-md text-on-surface-variant">تعداد کلاس‌ها</th>
                <th className="py-3.5 px-5 text-label-md text-on-surface-variant">تعداد دانش‌آموزان</th>
                <th className="py-3.5 px-5 text-label-md text-on-surface-variant">وضعیت</th>
                <th className="py-3.5 px-5 text-label-md text-on-surface-variant text-left">عملیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50 text-body-md">
              {filtered.map((g) => (
                <tr key={g.id} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-4 px-5 font-semibold text-on-surface">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-lg text-label-lg flex items-center justify-center tabular-nums ${
                          g.status === 'غیرفعال'
                            ? 'bg-surface-container-high text-on-surface-variant'
                            : g.level === 'متوسطه دوم'
                              ? 'bg-primary-fixed text-primary'
                              : 'bg-secondary-fixed text-secondary'
                        }`}
                      >
                        {g.numberLabel}
                      </span>
                      <span>{g.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-on-surface-variant">{g.level}</td>
                  <td className="py-4 px-5 text-on-surface tabular-nums">
                    {formatPersianNumber(g.classesCount)} کلاس
                  </td>
                  <td className="py-4 px-5 text-on-surface tabular-nums">
                    {formatPersianNumber(g.studentsCount)} دانش‌آموز
                  </td>
                  <td className="py-4 px-5">
                    {g.status === 'فعال' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-label-sm whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        فعال
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-label-sm whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-outline" />
                        غیرفعال
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-5 text-left">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEditModal(g)}
                        aria-label={`ویرایش پایه ${g.name}`}
                        className="p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-fixed/50 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteGrade(g.id)}
                        aria-label={`حذف پایه ${g.name}`}
                        className="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add / Edit Grade Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-xs p-4"
        >
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-outline-variant/60">
              <h2 className="text-title-lg text-on-surface">
                {editingGrade ? 'ویرایش پایه تحصیلی' : 'افزودن پایه جدید'}
              </h2>
              <button
                type="button"
                aria-label="بستن"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="block text-label-md text-on-surface mb-1.5">نام پایه تحصیلی</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="مثلاً: ششم"
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-1.5">کد عددی</label>
                  <input
                    type="text"
                    value={numberLabel}
                    onChange={(e) => setNumberLabel(e.target.value)}
                    placeholder="۶"
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                  />
                </div>
              </div>
              <div>
                <label className="block text-label-md text-on-surface mb-1.5">مقطع تحصیلی</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as GradeLevel['level'])}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="متوسطه دوم">متوسطه دوم</option>
                  <option value="متوسطه اول">متوسطه اول</option>
                  <option value="ابتدایی">ابتدایی</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-label-md text-on-surface mb-1.5">تعداد کلاس‌ها</label>
                  <input
                    type="number"
                    min={1}
                    value={classesCount}
                    onChange={(e) => setClassesCount(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-1.5">تعداد دانش‌آموزان</label>
                  <input
                    type="number"
                    min={0}
                    value={studentsCount}
                    onChange={(e) => setStudentsCount(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                  />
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
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/60">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-label-lg hover:bg-surface-container-low"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-label-lg"
                >
                  ذخیره پایه
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
