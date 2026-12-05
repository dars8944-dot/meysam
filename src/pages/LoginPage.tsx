import React, { useState } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types';
import { ASSETS } from '../utils/persian';

const ROLE_CONFIG: Record<
  UserRole,
  { label: string; icon: string; placeholder: string; defaultUser: string; displayName: string }
> = {
  student: {
    label: 'دانش‌آموز',
    icon: 'person',
    placeholder: '0012345678',
    defaultUser: '0023456789',
    displayName: 'امیرحسین رضایی',
  },
  teacher: {
    label: 'دبیر',
    icon: 'co_present',
    placeholder: 'teacher_1403',
    defaultUser: '984120',
    displayName: 'استاد رضا محمدی',
  },
  admin: {
    label: 'مدیر اصلی',
    icon: 'admin_panel_settings',
    placeholder: 'admin_sys',
    defaultUser: 'admin_sys',
    displayName: 'دکتر علی رضایی',
  },
};

export const LoginPage: React.FC = () => {
  const { navigate, setRole, setCurrentUserName, showToast } = useApp();
  const [selectedRole, setSelectedRole] = useState<UserRole>('admin');
  const [username, setUsername] = useState('admin_sys');
  const [password, setPassword] = useState('12345678');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [forgotModalOpen, setForgotModalOpen] = useState(false);

  const handleSelectRole = (nextRole: UserRole) => {
    setSelectedRole(nextRole);
    setUsername(ROLE_CONFIG[nextRole].defaultUser);
    setErrorBanner(null);
  };

  const passwordTooShort = password.length > 0 && password.length < 8;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorBanner('لطفاً نام کاربری یا کد ملی خود را وارد کنید.');
      return;
    }
    if (password.length < 8) {
      setErrorBanner('کد ملی یا رمز عبور وارد شده با اطلاعات سامانه مطابقت ندارد. لطفاً مجدداً بررسی کنید.');
      return;
    }

    setRole(selectedRole);
    setCurrentUserName(ROLE_CONFIG[selectedRole].displayName);
    showToast(`خوش آمدید، ${ROLE_CONFIG[selectedRole].displayName}!`);
    if (selectedRole === 'student') {
      navigate('exams');
    } else {
      navigate('dashboard');
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex items-center justify-center p-4 md:p-6">
      <main className="w-full max-w-5xl bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Right Column: Login Form (RTL Primary) */}
        <section className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between">
          <div>
            {/* Brand Logo */}
            <div className="flex items-center justify-between mb-8">
              <button
                type="button"
                onClick={() => navigate('landing')}
                className="flex items-center gap-2 text-right"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined material-symbols-filled">school</span>
                </div>
                <div>
                  <span className="text-headline-sm text-primary block font-bold">آزمون‌یار</span>
                  <span className="text-label-sm text-on-surface-variant block">سامانه هوشمند آزمون و ارزشیابی</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() => navigate('guide')}
                className="text-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-base">help_outline</span>
                <span>راهنما</span>
              </button>
            </div>

            {/* Page Heading */}
            <div className="mb-6">
              <h1 className="text-headline-md text-on-surface mb-1">صفحه ورود کاربران</h1>
              <p className="text-body-md text-on-surface-variant">
                برای دسترسی به پنل آموزشی، نقش کاربری و مشخصات خود را وارد کنید.
              </p>
            </div>

            {/* Role Selector Tabs */}
            <div
              role="tablist"
              aria-label="انتخاب نقش کاربری"
              className="bg-surface-container-low p-1 rounded-lg border border-outline-variant grid grid-cols-3 gap-1 mb-6"
            >
              {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => {
                const active = selectedRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectRole(r)}
                    className={`py-2 px-3 rounded-lg text-label-lg transition-all duration-200 flex items-center justify-center gap-1.5 ${
                      active
                        ? 'bg-surface-container-lowest text-primary shadow-sm font-semibold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">{ROLE_CONFIG[r].icon}</span>
                    <span>{ROLE_CONFIG[r].label}</span>
                  </button>
                );
              })}
            </div>

            {/* Validation Banner */}
            {errorBanner && (
              <div
                role="alert"
                className="mb-4 p-3 rounded-lg bg-error-container border border-error/20 flex items-start gap-2.5 text-on-error-container"
              >
                <span className="material-symbols-outlined text-error text-lg shrink-0 mt-0.5">error</span>
                <div className="flex-1">
                  <p className="text-label-md text-on-error-container">{errorBanner}</p>
                </div>
                <button
                  type="button"
                  aria-label="بستن پیام خطا"
                  onClick={() => setErrorBanner(null)}
                  className="text-on-error-container/70 hover:text-on-error-container transition-colors"
                >
                  <span className="material-symbols-outlined text-base">close</span>
                </button>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label className="block text-label-lg text-on-surface mb-1.5" htmlFor="login-username">
                  نام کاربری / کد ملی
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none">
                    badge
                  </span>
                  <input
                    id="login-username"
                    type="text"
                    dir="ltr"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={ROLE_CONFIG[selectedRole].placeholder}
                    className="w-full h-10 pr-10 pl-3 rounded-lg border border-outline bg-surface-container-lowest text-on-surface text-body-md text-right placeholder:text-outline/60 focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-label-lg text-on-surface" htmlFor="login-password">
                    رمز عبور
                  </label>
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(true)}
                    className="text-label-md text-primary hover:text-on-primary-fixed-variant transition-colors"
                  >
                    فراموشی رمز عبور؟
                  </button>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg pointer-events-none">
                    lock
                  </span>
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full h-10 pr-10 pl-10 rounded-lg border bg-surface-container-lowest text-on-surface text-body-md text-right placeholder:text-outline/60 focus:outline-none focus:ring-2 transition-all ${
                      passwordTooShort
                        ? 'border-error focus:ring-error/30 focus:border-error'
                        : 'border-outline focus:ring-primary-container focus:border-primary-container'
                    }`}
                  />
                  <button
                    type="button"
                    aria-label="نمایش رمز عبور"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    <span className="material-symbols-outlined text-lg">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
                {passwordTooShort && (
                  <p className="mt-1 text-label-sm text-error flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">info</span>
                    <span>رمز عبور باید حداقل ۸ کاراکتر باشد.</span>
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="w-4 h-4 rounded border-outline text-primary-container focus:ring-primary-container"
                  />
                  <span className="text-body-sm text-on-surface-variant">مرا به خاطر بسپار</span>
                </label>
                <button
                  type="button"
                  onClick={() => navigate('landing')}
                  className="text-label-md text-on-surface-variant hover:text-primary"
                >
                  بازگشت به صفحه اصلی
                </button>
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-label-lg shadow-sm transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
              >
                <span>ورود به سامانه</span>
                <span className="material-symbols-outlined text-lg">login</span>
              </button>
            </form>
          </div>

          <div className="mt-8 pt-4 border-t border-outline-variant flex items-center justify-between text-on-surface-variant">
            <span className="text-body-sm">© ۱۴۰۳ آزمون‌یار</span>
            <span className="text-label-sm">پلتفرم ارزیابی مدارس</span>
          </div>
        </section>

        {/* Left Column: Calm Academic Visual & Trust Panel */}
        <aside className="hidden lg:flex lg:col-span-6 bg-surface-container-low border-r border-outline-variant p-8 flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-label-sm text-primary font-semibold mb-4">
              <span className="material-symbols-outlined text-sm">verified_user</span>
              <span>محیط امن و بدون حواس‌پرتی</span>
            </span>
            <h2 className="text-headline-sm text-on-surface mb-2">
              ارزشیابی دقیق، تحلیل هوشمند پیشرفت تحصیلی
            </h2>
            <p className="text-body-md text-on-surface-variant">
              طراحی‌شده برای تمرکز کامل دانش‌آموزان در زمان آزمون و ارائه کارنامه‌های تحلیلی شفاف برای دبیران و مدیران آموزشی.
            </p>
          </div>

          <div className="my-6 rounded-xl overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-sm">
            <ResilientImage
              src={ASSETS.loginIllustration}
              alt="محیط دیجیتال ارزیابی تحصیلی آزمون‌یار"
              className="w-full h-64 object-cover"
              fallbackTitle="ارزیابی هوشمند آزمون‌یار"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-outline-variant">
            <div>
              <div className="text-title-lg text-primary tabular-nums">۹۹.۹٪</div>
              <div className="text-label-sm text-on-surface-variant">پایداری در آزمون‌ها</div>
            </div>
            <div>
              <div className="text-title-lg text-primary tabular-nums">+۱۲۰ هزار</div>
              <div className="text-label-sm text-on-surface-variant">داوطلب فعال</div>
            </div>
            <div>
              <div className="text-title-lg text-primary">رمزنگاری</div>
              <div className="text-label-sm text-on-surface-variant">حفاظت از داده‌ها</div>
            </div>
          </div>
        </aside>
      </main>

      {forgotModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-xs"
          onClick={() => setForgotModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-sm p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="text-title-lg text-on-surface">بازیابی رمز عبور</h2>
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setForgotModalOpen(false);
                showToast('کد تایید بازیابی رمز عبور به شماره همراه شما پیامک شد.');
              }}
            >
              <div>
                <label className="block text-label-md text-on-surface mb-1.5">شماره موبایل یا کد ملی</label>
                <input
                  required
                  type="text"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md tabular-nums focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-label-lg text-on-surface"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary"
                >
                  ارسال کد بازیابی
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
