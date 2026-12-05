import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

interface PublicLayoutProps {
  children: React.ReactNode;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children }) => {
  const { route, navigate, showToast } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<'privacy' | 'contact' | null>(null);
  const [contactSent, setContactSent] = useState(false);

  const navLinkClass = (active: boolean) =>
    `text-label-lg whitespace-nowrap shrink-0 py-1 transition-colors duration-200 ${
      active
        ? 'text-primary font-bold border-b-2 border-primary'
        : 'text-on-surface-variant hover:text-primary'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* TopNavBar (3-zone contract) */}
      <header className="sticky top-0 z-40 w-full h-16 bg-surface-container-lowest/95 backdrop-blur-md shadow-sm border-b border-outline-variant/40">
        <div className="w-full h-full flex items-center justify-between gap-8 px-4 md:px-6 max-w-7xl mx-auto">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="w-9 h-9 rounded-lg bg-primary-container text-on-primary flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-xl">quiz</span>
            </span>
            <span className="text-headline-sm font-extrabold tracking-tight text-primary">
              آزمون‌یار
            </span>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="منوی اصلی" className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('landing')}
              className={navLinkClass(route === 'landing')}
            >
              صفحه اصلی
            </button>
            <button
              type="button"
              onClick={() => navigate('features')}
              className={navLinkClass(route === 'features')}
            >
              امکانات
            </button>
            <button
              type="button"
              onClick={() => navigate('guide')}
              className={navLinkClass(route === 'guide')}
            >
              راهنمای کاربری
            </button>
            <button
              type="button"
              onClick={() => navigate('login')}
              className={navLinkClass(route === 'login')}
            >
              ورود
            </button>
          </nav>

          {/* Zone 3: Primary CTA + Mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-label-lg px-4 py-2 rounded-lg transition-all duration-200 active:scale-95 shadow-sm whitespace-nowrap shrink-0"
            >
              <span>شروع رایگان</span>
              <span className="material-symbols-outlined text-lg">arrow_back</span>
            </button>
            <button
              type="button"
              aria-label="منو"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors duration-200"
            >
              <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-surface-container-lowest border-t border-outline-variant/40 px-4 py-4 shadow-md">
            <nav className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('landing');
                }}
                className="text-right text-label-lg text-on-surface-variant hover:text-primary px-3 py-2 rounded-lg hover:bg-surface-container-low"
              >
                صفحه اصلی
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('features');
                }}
                className="text-right text-label-lg text-on-surface-variant hover:text-primary px-3 py-2 rounded-lg hover:bg-surface-container-low"
              >
                امکانات
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('guide');
                }}
                className="text-right text-label-lg text-on-surface-variant hover:text-primary px-3 py-2 rounded-lg hover:bg-surface-container-low"
              >
                راهنمای کاربری
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('login');
                }}
                className="text-right text-label-lg text-on-surface-variant hover:text-primary px-3 py-2 rounded-lg hover:bg-surface-container-low"
              >
                ورود
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('dashboard');
                }}
                className="inline-flex items-center justify-center gap-2 bg-primary-container text-on-primary text-label-lg px-4 py-2.5 rounded-lg mt-2"
              >
                <span>شروع رایگان</span>
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant bg-surface-container-low mt-auto">
        <div className="w-full py-8 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-title-lg text-primary font-bold">آزمون‌یار</span>
            <span className="text-outline-variant">|</span>
            <p className="text-body-sm text-on-surface-variant">
              © ۱۴۰۳ آزمون‌یار. تمامی حقوق محفوظ است.
            </p>
          </div>
          <nav className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => navigate('features')}
              className="text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              امکانات
            </button>
            <button
              type="button"
              onClick={() => navigate('guide')}
              className="text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              راهنمای کاربری
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('privacy')}
              className="text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              حریم خصوصی
            </button>
            <button
              type="button"
              onClick={() => {
                setContactSent(false);
                setInfoModal('contact');
              }}
              className="text-label-md text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              تماس با ما
            </button>
          </nav>
        </div>
      </footer>

      {/* Privacy & Contact Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-xs"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 className="text-title-lg text-on-surface">
                {infoModal === 'privacy' ? 'حریم خصوصی و امنیت داده‌ها' : 'تماس با پشتیبانی آزمون‌یار'}
              </h2>
              <button
                type="button"
                aria-label="بستن"
                onClick={() => setInfoModal(null)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {infoModal === 'privacy' ? (
              <div className="space-y-3 text-body-md text-on-surface-variant leading-relaxed">
                <p>
                  تمامی داده‌های آزمون‌ها، پاسخ‌نامه‌ها و اطلاعات دانش‌آموزان در سامانه آزمون‌یار با استانداردهای رمزنگاری محافظت می‌شوند.
                </p>
                <p>
                  دسترسی به کارنامه‌ها و بانک سؤالات صرفاً بر اساس نقش کاربری تعیین‌شده توسط مدیر آموزشگاه انجام می‌پذیرد.
                </p>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setInfoModal(null)}
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary"
                  >
                    متوجه شدم
                  </button>
                </div>
              </div>
            ) : contactSent ? (
              <div className="py-4 text-center space-y-3">
                <span className="material-symbols-outlined text-4xl text-primary">check_circle</span>
                <p className="text-title-md text-on-surface">پیام شما با موفقیت ثبت شد</p>
                <p className="text-body-sm text-on-surface-variant">
                  کارشناسان پشتیبانی آموزشی در کمتر از ۲ ساعت کاری با شما تماس می‌گیرند.
                </p>
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  className="px-5 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg"
                >
                  بستن
                </button>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                  showToast('پیام شما برای تیم پشتیبانی ارسال شد.');
                }}
              >
                <div>
                  <label className="block text-label-md text-on-surface mb-1">نام مدرسه یا نام شما</label>
                  <input
                    required
                    type="text"
                    placeholder="مثال: دبیرستان علامه طباطبایی"
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-1">شماره تماس یا ایمیل</label>
                  <input
                    required
                    type="text"
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                  />
                </div>
                <div>
                  <label className="block text-label-md text-on-surface mb-1">پیام</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="درخواست خود را بنویسید..."
                    className="w-full p-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setInfoModal(null)}
                    className="px-4 py-2 rounded-lg border border-outline-variant text-label-lg text-on-surface"
                  >
                    انصراف
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary"
                  >
                    ارسال پیام
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
