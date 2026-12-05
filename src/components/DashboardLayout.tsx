import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RouteId } from '../types';
import { ASSETS } from '../utils/persian';
import { ResilientImage } from './ResilientImage';

interface BreadcrumbItem {
  label: string;
  to?: RouteId;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  breadcrumbs: BreadcrumbItem[];
  showSearch?: boolean;
  searchPlaceholder?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  breadcrumbs,
  showSearch = false,
  searchPlaceholder = 'جستجو در آزمون‌ها، کاربران...',
}) => {
  const {
    route,
    navigate,
    role,
    setRole,
    currentUserName,
    setCurrentUserName,
    globalSearch,
    setGlobalSearch,
    activities,
    showToast,
  } = useApp();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isUsersActive =
    route === 'teachers' ||
    route === 'add-teacher' ||
    route === 'edit-teacher' ||
    route === 'students' ||
    route === 'add-student';

  const isStructureActive =
    route === 'classes' || route === 'grades' || route === 'subjects';

  const navBtnClass = (active: boolean) =>
    `w-full flex items-center gap-3 py-2.5 pr-3 pl-3 rounded-lg text-label-lg transition-all duration-200 text-right whitespace-nowrap shrink-0 ${
      active
        ? 'text-primary font-bold border-r-2 border-primary bg-surface-container-low'
        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
    }`;

  const subNavBtnClass = (active: boolean) =>
    `w-full flex items-center gap-2.5 py-2 pr-8 pl-3 rounded-lg text-body-sm transition-colors duration-150 text-right whitespace-nowrap shrink-0 ${
      active
        ? 'text-primary font-semibold bg-primary-fixed/40'
        : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
    }`;

  const roleLabel =
    role === 'admin' ? 'مدیر اصلی سیستم' : role === 'teacher' ? 'دبیر تخصصی' : 'دانش‌آموز';

  const handleNav = (to: RouteId) => {
    setMobileDrawerOpen(false);
    navigate(to);
  };

  const SidebarContent = (
    <div className="flex flex-col justify-between h-full">
      <div className="flex flex-col gap-5">
        {/* Brand Header */}
        <div className="flex items-center justify-between px-2 pt-1">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className="flex items-center gap-3 text-right"
          >
            <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-on-primary shadow-sm shrink-0">
              <span className="material-symbols-outlined material-symbols-filled">school</span>
            </div>
            <div className="flex flex-col">
              <span className="text-headline-sm text-primary font-bold tracking-tight">آزمون‌یار</span>
              <span className="text-label-sm text-on-surface-variant">پنل مدیریت آموزشی</span>
            </div>
          </button>
          <button
            type="button"
            aria-label="بستن منو"
            onClick={() => setMobileDrawerOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Navigation Links */}
        <nav aria-label="منوی اصلی" className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className={navBtnClass(route === 'dashboard')}
          >
            <span className={`material-symbols-outlined text-[20px] ${route === 'dashboard' ? 'material-symbols-filled' : ''}`}>
              dashboard
            </span>
            <span>داشبورد</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('exams')}
            className={navBtnClass(route === 'exams' || route === 'exam-take')}
          >
            <span className={`material-symbols-outlined text-[20px] ${route === 'exams' ? 'material-symbols-filled' : ''}`}>
              quiz
            </span>
            <span>آزمون‌ها</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('questions')}
            className={navBtnClass(route === 'questions')}
          >
            <span className={`material-symbols-outlined text-[20px] ${route === 'questions' ? 'material-symbols-filled' : ''}`}>
              library_books
            </span>
            <span>بانک سوالات</span>
          </button>

          <button
            type="button"
            onClick={() => handleNav('reports')}
            className={navBtnClass(route === 'reports')}
          >
            <span className={`material-symbols-outlined text-[20px] ${route === 'reports' ? 'material-symbols-filled' : ''}`}>
              analytics
            </span>
            <span>کارنامه و تحلیل</span>
          </button>

          {/* User Management Group */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => handleNav('teachers')}
              className={navBtnClass(isUsersActive)}
            >
              <span className={`material-symbols-outlined text-[20px] ${isUsersActive ? 'material-symbols-filled' : ''}`}>
                group
              </span>
              <span>مدیریت کاربران</span>
            </button>
            <div className="mt-1 space-y-0.5">
              <button
                type="button"
                onClick={() => handleNav('teachers')}
                className={subNavBtnClass(
                  route === 'teachers' || route === 'add-teacher' || route === 'edit-teacher'
                )}
              >
                <span className="material-symbols-outlined text-[16px]">co_present</span>
                <span>مدیریت دبیران</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('students')}
                className={subNavBtnClass(route === 'students' || route === 'add-student')}
              >
                <span className="material-symbols-outlined text-[16px]">person</span>
                <span>مدیریت دانش‌آموزان</span>
              </button>
            </div>
          </div>

          {/* Academic Structure Group */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => handleNav('classes')}
              className={navBtnClass(isStructureActive)}
            >
              <span className={`material-symbols-outlined text-[20px] ${isStructureActive ? 'material-symbols-filled' : ''}`}>
                domain
              </span>
              <span>ساختار آموزشی</span>
            </button>
            <div className="mt-1 space-y-0.5">
              <button
                type="button"
                onClick={() => handleNav('classes')}
                className={subNavBtnClass(route === 'classes')}
              >
                <span className="material-symbols-outlined text-[16px]">class</span>
                <span>مدیریت کلاس‌ها</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('grades')}
                className={subNavBtnClass(route === 'grades')}
              >
                <span className="material-symbols-outlined text-[16px]">layers</span>
                <span>مدیریت پایه‌ها</span>
              </button>
              <button
                type="button"
                onClick={() => handleNav('subjects')}
                className={subNavBtnClass(route === 'subjects')}
              >
                <span className="material-symbols-outlined text-[16px]">menu_book</span>
                <span>مدیریت دروس</span>
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleNav('settings')}
            className={navBtnClass(route === 'settings')}
          >
            <span className={`material-symbols-outlined text-[20px] ${route === 'settings' ? 'material-symbols-filled' : ''}`}>
              settings
            </span>
            <span>تنظیمات</span>
          </button>
        </nav>
      </div>

      {/* Footer Logout */}
      <div className="pt-4 border-t border-outline-variant space-y-1">
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="w-full flex items-center gap-3 py-2 px-3 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-all duration-200 text-label-md"
        >
          <span className="material-symbols-outlined text-[18px]">public</span>
          <span>صفحه معرفی سامانه</span>
        </button>
        <button
          type="button"
          onClick={() => {
            showToast('با موفقیت از حساب کاربری خارج شدید.', 'info');
            handleNav('login');
          }}
          className="w-full flex items-center gap-3 py-2.5 px-3 rounded-lg text-error hover:bg-error-container/40 transition-all duration-200 text-label-lg"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          <span>خروج</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-background text-on-background min-h-screen flex">
      {/* Desktop Persistent Sidebar (RTL Right-Aligned) */}
      <aside className="hidden lg:flex flex-col justify-between w-64 h-screen sticky top-0 p-4 bg-surface-container-lowest border-l border-outline-variant shadow-sm shrink-0 z-30 overflow-y-auto">
        {SidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-on-background/40 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="fixed right-0 top-0 bottom-0 w-64 bg-surface-container-lowest p-4 shadow-xl z-10 overflow-y-auto">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TopNavBar */}
        <header className="sticky top-0 z-20 w-full bg-surface-container-lowest shadow-sm h-16 border-b border-outline-variant/40">
          <div className="max-w-7xl mx-auto h-full px-4 md:px-6 flex items-center justify-between gap-4">
            {/* Right Side: Mobile Menu & Breadcrumbs */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                aria-label="باز کردن منو"
                onClick={() => setMobileDrawerOpen(true)}
                className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined">menu</span>
              </button>
              <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-body-md truncate">
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-primary text-base">home</span>
                  <span>داشبورد</span>
                </button>
                {breadcrumbs.map((crumb, idx) => (
                  <React.Fragment key={crumb.label + idx}>
                    <span className="text-outline select-none">/</span>
                    {crumb.to ? (
                      <button
                        type="button"
                        onClick={() => navigate(crumb.to!)}
                        className="text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
                      >
                        {crumb.label}
                      </button>
                    ) : (
                      <span className="text-on-surface font-semibold truncate">{crumb.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            </div>

            {/* Left Side: Search, Notifications, Profile */}
            <div className="flex items-center gap-3 md:gap-4 shrink-0">
              {showSearch && (
                <div className="hidden sm:flex items-center relative w-56 md:w-72">
                  <span className="material-symbols-outlined absolute right-3 text-on-surface-variant text-lg pointer-events-none">
                    search
                  </span>
                  <input
                    type="text"
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    placeholder={searchPlaceholder}
                    className="w-full h-10 pr-10 pl-4 rounded-lg border border-outline-variant bg-surface-container-low/50 text-body-sm text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-all"
                  />
                </div>
              )}

              {/* Notifications Popover */}
              <div className="relative">
                <button
                  type="button"
                  aria-label="اعلان‌ها"
                  onClick={() => {
                    setNotifOpen((p) => !p);
                    setProfileOpen(false);
                  }}
                  className="relative p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors"
                >
                  <span className="material-symbols-outlined">notifications</span>
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error" />
                </button>

                {notifOpen && (
                  <div className="absolute left-0 mt-2 w-80 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl p-4 z-50 space-y-3">
                    <div className="flex items-center justify-between border-b border-outline-variant/60 pb-2">
                      <span className="text-title-md text-on-surface">اعلان‌های اخیر</span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-label-sm text-primary hover:underline"
                      >
                        بستن
                      </button>
                    </div>
                    <div className="space-y-2.5 max-h-64 overflow-y-auto">
                      {activities.slice(0, 4).map((act) => (
                        <div key={act.id} className="flex items-start gap-2.5 text-body-sm">
                          <span className="material-symbols-outlined text-primary text-lg mt-0.5">
                            {act.icon}
                          </span>
                          <div>
                            <p className="text-on-surface">
                              {act.message.replace('{highlight}', act.highlight)}
                            </p>
                            <span className="text-label-sm text-on-surface-variant">{act.timeAgo}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Profile & Role Switcher */}
              <div className="relative pr-2 border-r border-outline-variant">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen((p) => !p);
                    setNotifOpen(false);
                  }}
                  className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-surface-container-low transition-colors"
                >
                  <ResilientImage
                    src={ASSETS.avatarAdminMale}
                    alt="تصویر پروفایل کاربر"
                    className="w-9 h-9 rounded-full object-cover border border-outline-variant"
                    fallbackIcon="person"
                  />
                  <div className="hidden md:flex flex-col text-right">
                    <span className="text-label-md text-on-surface font-semibold">{currentUserName}</span>
                    <span className="text-label-sm text-on-surface-variant">{roleLabel}</span>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-lg hidden md:block">
                    expand_more
                  </span>
                </button>

                {profileOpen && (
                  <div className="absolute left-0 mt-2 w-60 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl p-2 z-50 space-y-1">
                    <div className="px-3 py-2 border-b border-outline-variant/60">
                      <p className="text-label-sm text-on-surface-variant mb-1.5">تغییر نقش مشاهده پنل:</p>
                      <div className="grid grid-cols-3 gap-1 bg-surface-container-low p-1 rounded-lg">
                        <button
                          type="button"
                          onClick={() => {
                            setRole('admin');
                            setCurrentUserName('دکتر علی رضایی');
                            setProfileOpen(false);
                            showToast('نقش به مدیر اصلی تغییر یافت.');
                          }}
                          className={`py-1 rounded text-label-sm ${
                            role === 'admin' ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          مدیر
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setRole('teacher');
                            setCurrentUserName('استاد رضا محمدی');
                            setProfileOpen(false);
                            showToast('نقش به دبیر تغییر یافت.');
                          }}
                          className={`py-1 rounded text-label-sm ${
                            role === 'teacher' ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          دبیر
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setRole('student');
                            setCurrentUserName('امیرحسین رضایی');
                            setProfileOpen(false);
                            showToast('نقش به دانش‌آموز تغییر یافت.');
                          }}
                          className={`py-1 rounded text-label-sm ${
                            role === 'student' ? 'bg-primary-container text-on-primary' : 'text-on-surface-variant'
                          }`}
                        >
                          دانش‌آموز
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('settings');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-body-sm text-on-surface hover:bg-surface-container-low"
                    >
                      <span className="material-symbols-outlined text-[18px]">settings</span>
                      <span>تنظیمات سامانه</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('login');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-body-sm text-error hover:bg-error-container/40"
                    >
                      <span className="material-symbols-outlined text-[18px]">logout</span>
                      <span>خروج از حساب</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full border-t border-outline-variant bg-surface-container-low mt-auto">
          <div className="w-full py-6 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-body-sm text-on-surface-variant">
              © ۱۴۰۳ آزمون‌یار. تمامی حقوق محفوظ است.
            </p>
            <nav className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => navigate('features')}
                className="text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                امکانات
              </button>
              <button
                type="button"
                onClick={() => navigate('guide')}
                className="text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                راهنمای کاربری
              </button>
              <button
                type="button"
                onClick={() => navigate('reports')}
                className="text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                کارنامه و تحلیل
              </button>
              <button
                type="button"
                onClick={() => navigate('settings')}
                className="text-label-md text-on-surface-variant hover:text-primary transition-colors"
              >
                تنظیمات
              </button>
            </nav>
          </div>
        </footer>
      </div>
    </div>
  );
};
