import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { formatPersianNumber } from '../utils/persian';

export const TeachersPage: React.FC = () => {
  const { teachers, deleteTeacher, navigate } = useApp();

  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = teachers.filter((t) => {
    const fullName = `${t.titlePrefix} ${t.firstName} ${t.lastName}`;
    const matchesSearch =
      !search.trim() ||
      fullName.includes(search.trim()) ||
      t.personnelCode.includes(search.trim()) ||
      t.email.includes(search.trim());
    const matchesSubject = subjectFilter === 'all' || t.subject === subjectFilter;
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter;
    return matchesSearch && matchesSubject && matchesStatus;
  });

  const activeTeachers = teachers.filter((t) => t.status === 'فعال').length;
  const inactiveTeachers = teachers.filter((t) => t.status === 'غیرفعال').length;
  const totalActiveClasses = teachers.reduce((sum, t) => sum + t.activeClassesCount, 0);

  const getInitials = (first: string, last: string) =>
    `${first.charAt(0)}${last.charAt(0)}`;

  return (
    <DashboardLayout breadcrumbs={[{ label: 'مدیریت دبیران' }]}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">مدیریت دبیران</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            مشاهده، جستجو و مدیریت اطلاعات دبیران، دروس تخصصی و وضعیت دسترسی آن‌ها
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('add-teacher')}
          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-label-lg px-4 py-2.5 rounded-lg shadow-sm transition-all duration-200 active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-lg">add</span>
          <span>افزودن دبیر جدید</span>
        </button>
      </div>

      {/* KPI Summary Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">کل دبیران</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(42 + teachers.length)}
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">groups</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">دبیران فعال</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(37 + activeTeachers)}
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined">verified_user</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">کلاس‌های فعال</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(101 + totalActiveClasses)}
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-surface-container text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">class</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">دبیران غیرفعال</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(5 + inactiveTeachers)}
            </div>
          </div>
          <div className="w-11 h-11 rounded-xl bg-error-container text-on-error-container flex items-center justify-center">
            <span className="material-symbols-outlined">person_off</span>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar + Data Table Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 md:p-6 border-b border-outline-variant flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-title-lg pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجوی نام یا کد پرسنلی دبیر..."
              className="w-full h-10 pr-10 pl-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label className="text-label-md text-on-surface-variant whitespace-nowrap" htmlFor="t-subject-filter">
                درس/رشته:
              </label>
              <select
                id="t-subject-filter"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
                className="h-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm text-on-surface pr-3 pl-8 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">همه دروس</option>
                <option value="ریاضی و آمار">ریاضی و آمار</option>
                <option value="فیزیک">فیزیک</option>
                <option value="شیمی">شیمی</option>
                <option value="زیست‌شناسی">زیست‌شناسی</option>
                <option value="ادبیات فارسی">ادبیات فارسی</option>
                <option value="زبان انگلیسی">زبان انگلیسی</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-label-md text-on-surface-variant whitespace-nowrap" htmlFor="t-status-filter">
                وضعیت:
              </label>
              <select
                id="t-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm text-on-surface pr-3 pl-8 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">همه</option>
                <option value="فعال">فعال</option>
                <option value="غیرفعال">غیرفعال</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant whitespace-nowrap">
                  نام و نام خانوادگی
                </th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant whitespace-nowrap">
                  کد پرسنلی
                </th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant whitespace-nowrap">
                  درس تخصصی
                </th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant whitespace-nowrap">
                  کلاس‌های فعال
                </th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant whitespace-nowrap">
                  وضعیت
                </th>
                <th className="py-3.5 px-4 text-label-md text-on-surface-variant whitespace-nowrap text-center">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filtered.map((t, idx) => (
                <tr key={t.id} className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full text-label-md font-bold flex items-center justify-center shrink-0 ${
                          idx % 3 === 0
                            ? 'bg-primary-fixed text-primary'
                            : idx % 3 === 1
                              ? 'bg-secondary-fixed text-secondary'
                              : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'
                        }`}
                      >
                        {getInitials(t.firstName, t.lastName)}
                      </div>
                      <div>
                        <div className="text-body-md font-semibold text-on-surface">
                          {t.titlePrefix} {t.firstName} {t.lastName}
                        </div>
                        <div className="text-label-sm text-on-surface-variant" dir="ltr">
                          {t.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-body-md text-on-surface tabular-nums">
                    {t.personnelCode}
                  </td>
                  <td className="py-3.5 px-4 text-body-md text-on-surface">{t.subject}</td>
                  <td className="py-3.5 px-4 text-body-md text-on-surface tabular-nums">
                    {formatPersianNumber(t.activeClassesCount)} کلاس
                  </td>
                  <td className="py-3.5 px-4">
                    {t.status === 'فعال' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-label-sm whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        فعال
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-label-sm whitespace-nowrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-error" />
                        غیرفعال
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center justify-center gap-1">
                      <button
                        type="button"
                        onClick={() => navigate('edit-teacher', { teacherId: t.id })}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                        title="ویرایش"
                      >
                        <span className="material-symbols-outlined text-title-lg">edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteTeacher(t.id)}
                        className="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
                        title="حذف"
                      >
                        <span className="material-symbols-outlined text-title-lg">delete</span>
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
            <span className="material-symbols-outlined text-headline-lg text-outline mb-2">
              search_off
            </span>
            <div className="text-title-md text-on-surface">دبیری با این مشخصات یافت نشد</div>
            <p className="text-body-sm text-on-surface-variant mt-1">
              لطفاً عبارت جستجو یا فیلترهای انتخاب‌شده را تغییر دهید.
            </p>
          </div>
        )}

        {/* Pagination */}
        <div className="px-4 md:px-6 py-4 border-t border-outline-variant bg-surface-container-lowest flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-body-sm text-on-surface-variant tabular-nums">
            نمایش <span className="font-semibold text-on-surface">۱ تا {formatPersianNumber(filtered.length)}</span> از{' '}
            <span className="font-semibold text-on-surface">{formatPersianNumber(teachers.length)}</span> دبیر
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled
              className="h-9 px-3 rounded-lg border border-outline-variant text-on-surface-variant disabled:opacity-50 text-label-md flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-title-md">chevron_right</span>
              <span>قبلی</span>
            </button>
            <button
              type="button"
              className="w-9 h-9 rounded-lg bg-primary text-on-primary text-label-md font-bold tabular-nums"
            >
              ۱
            </button>
            <button
              type="button"
              disabled
              className="h-9 px-3 rounded-lg border border-outline-variant text-on-surface-variant disabled:opacity-50 text-label-md flex items-center gap-1"
            >
              <span>بعدی</span>
              <span className="material-symbols-outlined text-title-md">chevron_left</span>
            </button>
          </div>
        </div>
      </section>
    </DashboardLayout>
  );
};
