import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { toPersianDigits } from '../utils/persian';

export const AddStudentPage: React.FC = () => {
  const { addStudent, navigate, showToast } = useApp();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [grade, setGrade] = useState('');
  const [classroom, setClassroom] = useState('');
  const [studentCode, setStudentCode] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const fullNamePreview = `${firstName.trim()} ${lastName.trim()}`.trim() || '---';
  const gradePreview =
    grade && classroom
      ? `${grade} - کلاس ${classroom}`
      : grade || classroom || '---';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !nationalId.trim() || !grade || !classroom) {
      showToast('لطفاً تمام فیلدهای الزامی دانش‌آموز را تکمیل کنید.', 'error');
      return;
    }
    addStudent({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      nationalId: toPersianDigits(nationalId.trim()),
      studentCode: toPersianDigits(studentCode.trim() || '۱۴۰۳۰۱۲۷'),
      mobile: toPersianDigits(mobile.trim() || '۰۹۱۲۰۰۰۰۰۰۰'),
      email: email.trim() || 'student@azmoonyar.ir',
      grade,
      classroom,
      averageScore: 18.0,
      status: isActive ? 'فعال' : 'غیرفعال',
    });
    navigate('students');
  };

  return (
    <DashboardLayout
      breadcrumbs={[
        { label: 'مدیریت دانش‌آموزان', to: 'students' },
        { label: 'افزودن دانش‌آموز' },
      ]}
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">افزودن دانش‌آموز</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            اطلاعات فردی، مشخصات تحصیلی و دسترسی حساب کاربری دانش‌آموز جدید را وارد کنید.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('students')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors text-label-lg self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          <span>بازگشت به لیست دانش‌آموزان</span>
        </button>
      </div>

      {/* 12-Column Grid */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Form Column (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Section 1: اطلاعات فردی */}
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-outline-variant">
              <div className="w-8 h-8 rounded-lg bg-primary-fixed flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]">person</span>
              </div>
              <h2 className="text-title-lg text-on-surface">اطلاعات فردی</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-first">
                  نام <span className="text-error">*</span>
                </label>
                <input
                  id="st-first"
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="مثال: علی"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>

              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-last">
                  نام خانوادگی <span className="text-error">*</span>
                </label>
                <input
                  id="st-last"
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="مثال: رضایی"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>

              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-nid">
                  کد ملی <span className="text-error">*</span>
                </label>
                <input
                  id="st-nid"
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  value={nationalId}
                  onChange={(e) => setNationalId(e.target.value)}
                  placeholder="۱۰ رقم بدون خط تیره"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md tabular-nums focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>

              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-mobile">
                  شماره موبایل <span className="text-error">*</span>
                </label>
                <input
                  id="st-mobile"
                  type="tel"
                  dir="ltr"
                  inputMode="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="09123456789"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-right text-body-md tabular-nums focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-email">
                  ایمیل
                </label>
                <input
                  id="st-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-right text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
            </div>
          </section>

          {/* Section 2: اطلاعات تحصیلی */}
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-outline-variant">
              <div className="w-8 h-8 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[20px]">school</span>
              </div>
              <h2 className="text-title-lg text-on-surface">اطلاعات تحصیلی</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-grade">
                  پایه تحصیلی <span className="text-error">*</span>
                </label>
                <select
                  id="st-grade"
                  required
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
                >
                  <option value="">انتخاب پایه...</option>
                  <option value="دهم">دهم</option>
                  <option value="یازدهم">یازدهم</option>
                  <option value="دوازدهم">دوازدهم</option>
                </select>
              </div>

              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-class">
                  کلاس <span className="text-error">*</span>
                </label>
                <select
                  id="st-class"
                  required
                  value={classroom}
                  onChange={(e) => setClassroom(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md"
                >
                  <option value="">انتخاب کلاس...</option>
                  <option value="الف">کلاس الف (ریاضی)</option>
                  <option value="ب">کلاس ب (تجربی)</option>
                  <option value="ج">کلاس ج (انسانی)</option>
                </select>
              </div>

              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-code">
                  شماره دانش‌آموزی <span className="text-error">*</span>
                </label>
                <input
                  id="st-code"
                  type="text"
                  inputMode="numeric"
                  required
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  placeholder="مثال: ۱۴۰۳۰۱۲۵"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-body-md tabular-nums"
                />
              </div>
            </div>
          </section>

          {/* Section 3: وضعیت حساب */}
          <section className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6">
            <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-outline-variant">
              <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]">verified_user</span>
              </div>
              <h2 className="text-title-lg text-on-surface">وضعیت حساب</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low border border-outline-variant">
                <div>
                  <div className="text-label-lg text-on-surface">وضعیت حساب کاربری</div>
                  <div className="text-body-sm text-on-surface-variant mt-0.5">
                    {isActive ? 'حساب کاربری دانش‌آموز فعال است' : 'حساب کاربری دانش‌آموز غیرفعال است'}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isActive}
                  onClick={() => setIsActive((p) => !p)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                    isActive ? 'bg-primary-container' : 'bg-outline-variant'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-on-primary shadow transition duration-200 ${
                      isActive ? '-translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="st-pass">
                  رمز عبور اولیه <span className="text-error">*</span>
                </label>
                <div className="relative">
                  <input
                    id="st-pass"
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="حداقل ۸ کاراکتر"
                    className="w-full h-10 pl-10 pr-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-right text-body-md"
                  />
                  <button
                    type="button"
                    aria-label="نمایش رمز عبور"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute inset-y-0 left-0 px-3 flex items-center text-on-surface-variant hover:text-primary"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('students')}
              className="px-5 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low text-label-lg"
            >
              انصراف
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary hover:bg-primary shadow-sm text-label-lg"
            >
              <span className="material-symbols-outlined text-[18px]">check</span>
              <span>ذخیره اطلاعات</span>
            </button>
          </div>
        </div>

        {/* Side Info / Live Preview Column (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">badge</span>
              </div>
              <div>
                <h3 className="text-title-md text-on-surface">پیش‌نمایش کارت دانش‌آموز</h3>
                <p className="text-body-sm text-on-surface-variant">
                  اطلاعات پس از ذخیره در سیستم ثبت می‌شود
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-outline-variant text-body-sm">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">نام و نام خانوادگی:</span>
                <span className="font-medium text-on-surface">{fullNamePreview}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">پایه و کلاس:</span>
                <span className="font-medium text-on-surface">{gradePreview}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">وضعیت دسترسی:</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm ${
                    isActive
                      ? 'bg-primary-fixed text-primary'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  {isActive ? 'فعال' : 'غیرفعال'}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl border border-outline-variant p-5">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">info</span>
              <div>
                <h4 className="text-title-md text-on-surface mb-1">نکته امنیتی</h4>
                <p className="text-body-sm text-on-surface-variant leading-relaxed">
                  دانش‌آموز در اولین ورود خود به سامانه آزمون‌یار ملزم به تغییر رمز عبور اولیه خواهد بود.
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
};
