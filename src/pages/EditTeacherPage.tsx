import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { ASSETS, formatPersianNumber } from '../utils/persian';

export const EditTeacherPage: React.FC = () => {
  const { teachers, selectedTeacherId, updateTeacher, navigate, showToast } = useApp();

  const teacher = teachers.find((t) => t.id === selectedTeacherId) ?? teachers[0];

  const [firstName, setFirstName] = useState(teacher?.firstName ?? '');
  const [lastName, setLastName] = useState(teacher?.lastName ?? '');
  const [nationalId, setNationalId] = useState(teacher?.nationalId ?? '');
  const [mobile, setMobile] = useState(teacher?.mobile ?? '');
  const [personnelCode, setPersonnelCode] = useState(teacher?.personnelCode ?? '');
  const [subject, setSubject] = useState(teacher?.subject ?? 'ریاضی و آمار');
  const [assignedClasses, setAssignedClasses] = useState<string[]>(teacher?.assignedClasses ?? []);
  const [newClassName, setNewClassName] = useState('');
  const [addingClass, setAddingClass] = useState(false);
  const [isActive, setIsActive] = useState(teacher?.status === 'فعال');

  useEffect(() => {
    if (!teacher) return;
    setFirstName(teacher.firstName);
    setLastName(teacher.lastName);
    setNationalId(teacher.nationalId);
    setMobile(teacher.mobile);
    setPersonnelCode(teacher.personnelCode);
    setSubject(teacher.subject);
    setAssignedClasses(teacher.assignedClasses);
    setIsActive(teacher.status === 'فعال');
  }, [teacher]);

  if (!teacher) {
    return (
      <DashboardLayout breadcrumbs={[{ label: 'مدیریت دبیران', to: 'teachers' }, { label: 'ویرایش' }]}>
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-8 text-center">
          <p className="text-body-md text-on-surface-variant">دبیر مورد نظر یافت نشد.</p>
          <button
            type="button"
            onClick={() => navigate('teachers')}
            className="mt-4 px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg"
          >
            بازگشت به لیست دبیران
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const handleRemoveClass = (cls: string) => {
    setAssignedClasses((prev) => prev.filter((c) => c !== cls));
  };

  const handleAddClass = () => {
    const val = newClassName.trim() || 'دوازدهم ریاضی - ب';
    if (!assignedClasses.includes(val)) {
      setAssignedClasses((prev) => [...prev, val]);
    }
    setNewClassName('');
    setAddingClass(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateTeacher({
      ...teacher,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      nationalId: nationalId.trim(),
      mobile: mobile.trim(),
      personnelCode: personnelCode.trim(),
      subject,
      assignedClasses,
      activeClassesCount: assignedClasses.length,
      status: isActive ? 'فعال' : 'غیرفعال',
    });
    navigate('teachers');
  };

  return (
    <DashboardLayout
      breadcrumbs={[
        { label: 'مدیریت دبیران', to: 'teachers' },
        { label: 'ویرایش اطلاعات دبیر' },
      ]}
    >
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">ویرایش اطلاعات دبیر</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            به‌روزرسانی مشخصات فردی، اطلاعات شغلی و دسترسی‌های «{teacher.titlePrefix} {teacher.firstName}{' '}
            {teacher.lastName}»
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('teachers')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low text-label-lg self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          <span>بازگشت به لیست دبیران</span>
        </button>
      </div>

      {/* 12-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Card (8 cols) */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant/60 shadow-sm p-6">
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {/* Personal Info */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 pb-2 border-b border-outline-variant/50">
                <span className="material-symbols-outlined text-primary text-[20px]">person</span>
                <h2 className="text-title-md text-on-surface">مشخصات فردی</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-lg text-on-surface" htmlFor="et-first">
                    نام
                  </label>
                  <input
                    id="et-first"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-lg text-on-surface" htmlFor="et-last">
                    نام خانوادگی
                  </label>
                  <input
                    id="et-last"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-lg text-on-surface" htmlFor="et-nid">
                    کد ملی
                  </label>
                  <input
                    id="et-nid"
                    type="text"
                    dir="ltr"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface text-right tabular-nums"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-lg text-on-surface" htmlFor="et-mobile">
                    شماره موبایل
                  </label>
                  <input
                    id="et-mobile"
                    type="tel"
                    dir="ltr"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface text-right tabular-nums"
                  />
                </div>
              </div>
            </div>

            {/* Job & Academic Info */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 pb-2 border-b border-outline-variant/50">
                <span className="material-symbols-outlined text-primary text-[20px]">badge</span>
                <h2 className="text-title-md text-on-surface">اطلاعات شغلی و آموزشی</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-lg text-on-surface" htmlFor="et-code">
                    کد پرسنلی
                  </label>
                  <input
                    id="et-code"
                    type="text"
                    dir="ltr"
                    value={personnelCode}
                    onChange={(e) => setPersonnelCode(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface text-right tabular-nums"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-lg text-on-surface" htmlFor="et-subject">
                    درس تخصصی
                  </label>
                  <select
                    id="et-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                  >
                    <option value="ریاضی و آمار">ریاضی و آمار</option>
                    <option value="فیزیک">فیزیک</option>
                    <option value="شیمی">شیمی</option>
                    <option value="زیست‌شناسی">زیست‌شناسی</option>
                    <option value="ادبیات فارسی">ادبیات فارسی</option>
                    <option value="زبان انگلیسی">زبان انگلیسی</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-label-lg text-on-surface">کلاس‌های تخصیص‌یافته</label>
                <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-surface-container-low/70 border border-outline-variant/60">
                  {assignedClasses.map((cls) => (
                    <span
                      key={cls}
                      className="inline-flex items-center gap-1.5 bg-surface-container-lowest text-on-surface border border-outline-variant/80 px-3 py-1 rounded-full text-label-md shadow-sm"
                    >
                      {cls}
                      <button
                        type="button"
                        aria-label={`حذف ${cls}`}
                        onClick={() => handleRemoveClass(cls)}
                        className="text-on-surface-variant hover:text-error transition-colors flex items-center"
                      >
                        <span className="material-symbols-outlined text-[16px]">close</span>
                      </button>
                    </span>
                  ))}

                  {addingClass ? (
                    <div className="inline-flex items-center gap-1.5">
                      <input
                        type="text"
                        value={newClassName}
                        onChange={(e) => setNewClassName(e.target.value)}
                        placeholder="مثلاً: دوازدهم ریاضی - ب"
                        className="h-8 px-2.5 rounded-lg border border-primary bg-surface-container-lowest text-body-sm"
                      />
                      <button
                        type="button"
                        onClick={handleAddClass}
                        className="px-2.5 h-8 rounded-lg bg-primary-container text-on-primary text-label-sm"
                      >
                        تایید
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAddingClass(true)}
                      className="inline-flex items-center gap-1 text-primary hover:bg-primary-fixed/40 px-2.5 py-1 rounded-full text-label-md transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">add</span>
                      افزودن کلاس
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Submit Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/50">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-primary-container text-on-primary text-label-lg px-5 py-2.5 rounded-lg hover:bg-primary transition-colors shadow-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">check</span>
                  به‌روزرسانی اطلاعات
                </button>
                <button
                  type="button"
                  onClick={() =>
                    showToast(`لینک بازنشانی رمز عبور به شماره ${mobile} ارسال شد.`)
                  }
                  className="inline-flex items-center gap-2 bg-surface-container-low text-primary border border-outline-variant text-label-lg px-4 py-2.5 rounded-lg hover:bg-surface-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">lock_reset</span>
                  بازنشانی رمز عبور
                </button>
              </div>
              <button
                type="button"
                onClick={() => navigate('teachers')}
                className="inline-flex items-center justify-center bg-surface-container-lowest text-on-surface-variant border border-outline-variant text-label-lg px-4 py-2.5 rounded-lg hover:bg-surface-container-low transition-colors"
              >
                انصراف
              </button>
            </div>
          </form>
        </div>

        {/* Summary & Status Sidebar (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 shadow-sm p-6 flex flex-col items-center text-center gap-4">
            <ResilientImage
              src={ASSETS.avatarAdminMale}
              alt={`${teacher.titlePrefix} ${firstName} ${lastName}`}
              className="w-24 h-24 rounded-full object-cover border-2 border-primary-fixed shadow-sm"
              fallbackIcon="person"
            />
            <div>
              <h3 className="text-title-lg text-on-surface">
                {teacher.titlePrefix} {firstName} {lastName}
              </h3>
              <p className="text-body-sm text-on-surface-variant mt-0.5">
                دبیر تخصصی درس {subject}
              </p>
            </div>
            <div className="w-full grid grid-cols-2 gap-3 pt-2 border-t border-outline-variant/50">
              <div className="bg-surface-container-low rounded-lg p-3">
                <span className="block text-headline-sm text-primary tabular-nums">
                  {formatPersianNumber(teacher.activeExamsCount)}
                </span>
                <span className="text-label-sm text-on-surface-variant">آزمون فعال</span>
              </div>
              <div className="bg-surface-container-low rounded-lg p-3">
                <span className="block text-headline-sm text-primary tabular-nums">
                  {formatPersianNumber(teacher.studentsCount)}
                </span>
                <span className="text-label-sm text-on-surface-variant">دانش‌آموز</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/60 shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  verified_user
                </span>
                <h3 className="text-title-md text-on-surface">تغییر وضعیت حساب</h3>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-label-sm ${
                  isActive
                    ? 'bg-primary-fixed text-on-primary-fixed'
                    : 'bg-error-container text-on-error-container'
                }`}
              >
                {isActive ? 'فعال' : 'غیرفعال'}
              </span>
            </div>
            <p className="text-body-sm text-on-surface-variant">
              در صورت غیرفعال‌سازی، دسترسی {teacher.titlePrefix} {lastName} به پنل طراحی آزمون و
              کارنامه دانش‌آموزان موقتاً مسدود می‌شود.
            </p>
            <label className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low cursor-pointer">
              <span className="text-label-lg text-on-surface">حساب کاربری فعال باشد</span>
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="sr-only peer"
              />
              <div className="relative w-11 h-6 bg-outline-variant rounded-full peer peer-checked:bg-primary-container transition-colors after:content-[''] after:absolute after:top-0.5 after:right-0.5 after:bg-on-primary after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:-translate-x-5" />
            </label>
            <div className="flex items-center justify-between pt-2 border-t border-outline-variant/50 text-label-md text-on-surface-variant">
              <span>آخرین ورود به سامانه:</span>
              <span className="tabular-nums">{teacher.lastLogin}</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
