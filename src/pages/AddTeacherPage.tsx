import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { toPersianDigits } from '../utils/persian';

const GRADE_OPTIONS = ['هفتم', 'هشتم', 'نهم', 'دهم', 'یازدهم', 'دوازدهم'];

export const AddTeacherPage: React.FC = () => {
  const { addTeacher, navigate, showToast } = useApp();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [personnelCode, setPersonnelCode] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('ریاضی و آمار');
  const [selectedGrades, setSelectedGrades] = useState<string[]>(['دهم']);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isActive, setIsActive] = useState(true);

  const toggleGrade = (grade: string) => {
    setSelectedGrades((prev) =>
      prev.includes(grade) ? prev.filter((g) => g !== grade) : [...prev, grade]
    );
  };

  const generatePassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#';
    let pass = '';
    for (let i = 0; i < 10; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
    setShowPassword(true);
    showToast('رمز عبور ایمن تولید شد.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !nationalId.trim() || !personnelCode.trim()) {
      showToast('لطفاً فیلدهای الزامی مشخصات دبیر را تکمیل کنید.', 'error');
      return;
    }
    addTeacher({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      titlePrefix: 'استاد',
      nationalId: toPersianDigits(nationalId.trim()),
      personnelCode: toPersianDigits(personnelCode.trim()),
      mobile: toPersianDigits(mobile.trim() || '۰۹۱۲۰۰۰۰۰۰۰'),
      email: email.trim() || 'teacher@azmoonyar.ir',
      subject,
      grades: selectedGrades.length > 0 ? selectedGrades : ['دهم'],
      assignedClasses: selectedGrades.map((g) => `${g} - الف`),
      activeClassesCount: Math.max(1, selectedGrades.length * 2),
      activeExamsCount: 2,
      studentsCount: selectedGrades.length * 30,
      status: isActive ? 'فعال' : 'غیرفعال',
      lastLogin: 'ثبت اولیه - هم‌اکنون',
    });
    navigate('teachers');
  };

  return (
    <DashboardLayout
      breadcrumbs={[
        { label: 'مدیریت دبیران', to: 'teachers' },
        { label: 'افزودن دبیر جدید' },
      ]}
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">افزودن دبیر جدید</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            اطلاعات فردی، تخصصی و دسترسی دبیر را برای ایجاد حساب کاربری در سامانه وارد کنید.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('teachers')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low transition-colors text-label-lg self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          <span>بازگشت به لیست دبیران</span>
        </button>
      </div>

      {/* Clean Card Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm p-6 md:p-8 space-y-8"
      >
        {/* Section 1: اطلاعات فردی و تماس */}
        <div>
          <div className="flex items-center gap-2 pb-3 mb-5 border-b border-outline-variant/60">
            <span className="material-symbols-outlined text-primary text-[20px]">person</span>
            <h2 className="text-title-md text-on-surface">اطلاعات فردی و تماس</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-label-lg text-on-surface" htmlFor="t-first-name">
                نام <span className="text-error">*</span>
              </label>
              <input
                id="t-first-name"
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="مثال: علی"
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-label-lg text-on-surface" htmlFor="t-last-name">
                نام خانوادگی <span className="text-error">*</span>
              </label>
              <input
                id="t-last-name"
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="مثال: رضایی"
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-label-lg text-on-surface" htmlFor="t-national-id">
                کد ملی <span className="text-error">*</span>
              </label>
              <input
                id="t-national-id"
                type="text"
                inputMode="numeric"
                maxLength={10}
                required
                value={nationalId}
                onChange={(e) => setNationalId(e.target.value)}
                placeholder="۰۰۱۲۳۴۵۶۷۸"
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-label-lg text-on-surface" htmlFor="t-personnel-code">
                کد پرسنلی <span className="text-error">*</span>
              </label>
              <input
                id="t-personnel-code"
                type="text"
                inputMode="numeric"
                required
                value={personnelCode}
                onChange={(e) => setPersonnelCode(e.target.value)}
                placeholder="۱۴۰۳۰۲۵"
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-label-lg text-on-surface" htmlFor="t-mobile">
                شماره موبایل <span className="text-error">*</span>
              </label>
              <input
                id="t-mobile"
                type="tel"
                inputMode="tel"
                maxLength={11}
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-label-lg text-on-surface" htmlFor="t-email">
                ایمیل
              </label>
              <input
                id="t-email"
                type="email"
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="teacher@azmoonyar.ir"
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface text-right placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
            </div>
          </div>
        </div>

        {/* Section 2: اطلاعات آموزشی و تخصصی */}
        <div>
          <div className="flex items-center gap-2 pb-3 mb-5 border-b border-outline-variant/60">
            <span className="material-symbols-outlined text-primary text-[20px]">menu_book</span>
            <h2 className="text-title-md text-on-surface">اطلاعات آموزشی و تخصصی</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-label-lg text-on-surface" htmlFor="t-subject">
                درس تخصصی <span className="text-error">*</span>
              </label>
              <select
                id="t-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
              >
                <option value="ریاضی و آمار">ریاضی و آمار</option>
                <option value="فیزیک">فیزیک</option>
                <option value="شیمی">شیمی</option>
                <option value="زیست‌شناسی">زیست‌شناسی</option>
                <option value="ادبیات فارسی">ادبیات فارسی</option>
                <option value="زبان انگلیسی">زبان انگلیسی</option>
                <option value="عربی">عربی</option>
                <option value="علوم تجربی">علوم تجربی</option>
              </select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <label className="block text-label-lg text-on-surface">
                پایه‌های تدریس <span className="text-error">*</span>
              </label>
              <p className="text-body-sm text-on-surface-variant">
                یک یا چند پایه تحصیلی را انتخاب کنید:
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {GRADE_OPTIONS.map((grade) => {
                  const selected = selectedGrades.includes(grade);
                  return (
                    <button
                      key={grade}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleGrade(grade)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-label-md transition-all ${
                        selected
                          ? 'border-primary-container bg-primary-fixed text-primary font-semibold'
                          : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary-container hover:text-primary'
                      }`}
                    >
                      {selected && (
                        <span className="material-symbols-outlined text-[16px]">check</span>
                      )}
                      <span>پایه {grade}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: امنیت و وضعیت حساب */}
        <div>
          <div className="flex items-center gap-2 pb-3 mb-5 border-b border-outline-variant/60">
            <span className="material-symbols-outlined text-primary text-[20px]">
              admin_panel_settings
            </span>
            <h2 className="text-title-md text-on-surface">امنیت و وضعیت حساب</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="block text-label-lg text-on-surface" htmlFor="t-password">
                  رمز عبور اولیه <span className="text-error">*</span>
                </label>
                <button
                  type="button"
                  onClick={generatePassword}
                  className="text-label-sm text-primary hover:underline"
                >
                  تولید رمز خودکار
                </button>
              </div>
              <div className="relative">
                <input
                  id="t-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="حداقل ۸ کاراکتر"
                  className="w-full h-10 pl-10 pr-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
                <button
                  type="button"
                  aria-label="نمایش رمز عبور"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface p-1"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-label-lg text-on-surface">وضعیت حساب</span>
              <div className="h-10 px-4 rounded-lg border border-outline-variant bg-surface-container-low/40 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-label-sm ${
                      isActive
                        ? 'bg-primary-fixed text-primary'
                        : 'bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {isActive ? 'فعال' : 'غیرفعال'}
                  </span>
                  <span className="text-body-sm text-on-surface-variant">
                    امکان ورود به پنل دبیران
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-outline-variant rounded-full peer peer-checked:bg-primary-container transition-colors after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-surface-container-lowest after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:-translate-x-5" />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Form Action Buttons */}
        <div className="pt-6 border-t border-outline-variant/60 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('teachers')}
            className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-label-lg hover:bg-surface-container-low transition-colors"
          >
            انصراف
          </button>
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]">check_circle</span>
            <span>ذخیره اطلاعات</span>
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
};
