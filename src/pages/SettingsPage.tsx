import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { toPersianDigits } from '../utils/persian';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings, darkMode, toggleDarkMode, resetDemoData } = useApp();

  const [schoolName, setSchoolName] = useState(settings.schoolName);
  const [academicYear, setAcademicYear] = useState(settings.academicYear);
  const [defaultDuration, setDefaultDuration] = useState(settings.defaultDuration);
  const [autoSaveIntervalSec, setAutoSaveIntervalSec] = useState(settings.autoSaveIntervalSec);
  const [preventCopyPaste, setPreventCopyPaste] = useState(settings.preventCopyPaste);
  const [trackTabSwitches, setTrackTabSwitches] = useState(settings.trackTabSwitches);
  const [negativeMarkingDefault, setNegativeMarkingDefault] = useState(
    settings.negativeMarkingDefault
  );
  const [twoFactorRequired, setTwoFactorRequired] = useState(settings.twoFactorRequired);

  useEffect(() => {
    setSchoolName(settings.schoolName);
    setAcademicYear(settings.academicYear);
    setDefaultDuration(settings.defaultDuration);
    setAutoSaveIntervalSec(settings.autoSaveIntervalSec);
    setPreventCopyPaste(settings.preventCopyPaste);
    setTrackTabSwitches(settings.trackTabSwitches);
    setNegativeMarkingDefault(settings.negativeMarkingDefault);
    setTwoFactorRequired(settings.twoFactorRequired);
  }, [settings]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      schoolName: schoolName.trim(),
      academicYear: academicYear.trim(),
      defaultDuration,
      autoSaveIntervalSec,
      preventCopyPaste,
      trackTabSwitches,
      negativeMarkingDefault,
      twoFactorRequired,
    });
  };

  return (
    <DashboardLayout breadcrumbs={[{ label: 'تنظیمات سامانه' }]}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">تنظیمات و پیکربندی سامانه</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            مدیریت اطلاعات آموزشگاه، سیاست‌های امنیتی آزمون آنلاین و تنظیمات ظاهری
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="px-4 py-2 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:text-error hover:border-error/40 text-label-lg flex items-center gap-2 self-start sm:self-auto whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-lg">restart_alt</span>
          <span>بازنشانی داده‌های نمونه</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* School Identity */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/60">
              <span className="material-symbols-outlined text-primary">apartment</span>
              <h2 className="text-title-md text-on-surface">مشخصات مرکز آموزشی</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">نام مرکز یا مدرسه</label>
                <input
                  type="text"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">سال تحصیلی فعال</label>
                <input
                  type="text"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">
                  مدت پیش‌فرض آزمون (دقیقه)
                </label>
                <input
                  type="number"
                  min={10}
                  max={240}
                  value={defaultDuration}
                  onChange={(e) => setDefaultDuration(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">
                  بازه ذخیره خودکار پاسخ‌ها (ثانیه)
                </label>
                <input
                  type="number"
                  min={5}
                  max={60}
                  value={autoSaveIntervalSec}
                  onChange={(e) => setAutoSaveIntervalSec(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface tabular-nums"
                />
              </div>
            </div>
          </section>

          {/* Exam Security Policy */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-outline-variant/60">
              <span className="material-symbols-outlined text-primary">shield</span>
              <h2 className="text-title-md text-on-surface">سیاست‌های امنیت آزمون و تصحیح</h2>
            </div>

            <div className="space-y-3">
              {[
                {
                  title: 'جلوگیری از کپی و انتخاب متن در جلسه آزمون',
                  desc: 'غیرفعال‌سازی راست‌کلیک و میانبرهای کپی هنگام پاسخ‌دهی دانش‌آموزان',
                  checked: preventCopyPaste,
                  onChange: setPreventCopyPaste,
                },
                {
                  title: 'ثبت و هشدار خروج از تب آزمون',
                  desc: 'ثبت تعداد دفعات تغییر پنجره مرورگر در گزارش نظارتی دبیر',
                  checked: trackTabSwitches,
                  onChange: setTrackTabSwitches,
                },
                {
                  title: 'اعمال پیش‌فرض نمره منفی در آزمون‌های جدید',
                  desc: 'محاسبه کسر یک‌سوم برای پاسخ‌های اشتباه به صورت پیش‌فرض',
                  checked: negativeMarkingDefault,
                  onChange: setNegativeMarkingDefault,
                },
                {
                  title: 'الزام ورود دومرحله‌ای (OTP) برای مدیران و دبیران',
                  desc: 'افزایش امنیت دسترسی به بانک سؤالات و کارنامه‌ها',
                  checked: twoFactorRequired,
                  onChange: setTwoFactorRequired,
                },
              ].map((item) => (
                <label
                  key={item.title}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-low/60 border border-outline-variant/60 cursor-pointer"
                >
                  <div>
                    <div className="text-label-lg text-on-surface font-semibold">{item.title}</div>
                    <div className="text-body-sm text-on-surface-variant">{item.desc}</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={item.checked}
                    onChange={(e) => item.onChange(e.target.checked)}
                    className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary"
                  />
                </label>
              ))}
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-label-lg shadow-sm"
              >
                ذخیره تنظیمات سامانه
              </button>
            </div>
          </section>
        </div>

        {/* Appearance & Summary Column */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">palette</span>
              <h2 className="text-title-md text-on-surface">تم و ظاهر رابط کاربری</h2>
            </div>
            <p className="text-body-sm text-on-surface-variant">
              حالت روشنایی پیش‌فرض آزمون‌یار برای مطالعه طولانی‌مدت طراحی شده است. در صورت نیاز می‌توانید تم
              تیره را آزمایش کنید.
            </p>
            <button
              type="button"
              onClick={toggleDarkMode}
              className="w-full py-2.5 px-4 rounded-xl border border-outline-variant bg-surface-container-low hover:bg-surface-container flex items-center justify-between text-label-lg text-on-surface"
            >
              <span>{darkMode ? 'حالت تیره فعال است' : 'حالت روشن فعال است'}</span>
              <span className="material-symbols-outlined">
                {darkMode ? 'dark_mode' : 'light_mode'}
              </span>
            </button>
          </div>

          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-primary font-semibold text-title-md">
              <span className="material-symbols-outlined">verified</span>
              <span>وضعیت ذخیره‌سازی محلی</span>
            </div>
            <p className="text-body-sm text-on-surface-variant leading-relaxed">
              تمامی تغییرات آزمون‌ها، سؤالات، دبیران، دانش‌آموزان و کارنامه‌ها به صورت خودکار در مرورگر ذخیره
              می‌شوند. ذخیره خودکار پاسخ‌ها هر {toPersianDigits(autoSaveIntervalSec)} ثانیه انجام می‌گیرد.
            </p>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
};
