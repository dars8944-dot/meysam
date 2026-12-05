import React from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../utils/persian';

export const LandingPage: React.FC = () => {
  const { navigate } = useApp();

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Content */}
            <div className="lg:col-span-6 text-right space-y-6">
              <p className="inline-flex items-center gap-2 text-label-md text-primary font-semibold">
                <span className="material-symbols-outlined material-symbols-filled text-base">verified</span>
                <span>پلتفرم جامع ارزیابی و آزمون‌سازی مدارس و آموزشگاه‌ها</span>
              </p>
              <h1 className="text-headline-lg md:text-[40px] md:leading-[58px] font-extrabold text-on-surface tracking-tight text-balance">
                آزمون‌یار: سامانه هوشمند برگزاری آزمون‌های آنلاین
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
                طراحی آزمون‌های استاندارد با بانک سوالات طبقه‌بندی‌شده، تصحیح خودکار در کسری از ثانیه و ارائه کارنامه‌های تحلیلی دقیق برای دانش‌آموزان، دبیران و مدیران آموزشی؛ بدون پیچیدگی و کاملاً متمرکز بر کیفیت یادگیری.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-label-lg px-6 py-3 rounded-lg shadow-sm transition-all duration-200 active:scale-95 whitespace-nowrap"
                >
                  <span>شروع رایگان</span>
                  <span className="material-symbols-outlined text-lg">rocket_launch</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('features')}
                  className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest hover:bg-surface-container-low text-on-surface border border-outline-variant text-label-lg px-6 py-3 rounded-lg transition-all duration-200 active:scale-95 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-lg text-primary">visibility</span>
                  <span>مشاهده امکانات</span>
                </button>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-6">
              <div className="relative rounded-xl bg-surface-container-lowest border border-outline-variant/70 p-3 shadow-lg">
                <div className="rounded-lg overflow-hidden bg-surface-container-low aspect-[16/10]">
                  <ResilientImage
                    src={ASSETS.heroDashboard}
                    alt="نمای داشبورد تحلیلی و هوشمند آزمون‌یار در محیط آموزشی مدرن"
                    className="w-full h-full object-cover"
                    fallbackTitle="پیش‌نمایش داشبورد آزمون‌یار"
                    fallbackIcon="analytics"
                  />
                </div>
                {/* Floating Accuracy Metric */}
                <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 right-6 bg-surface-container-lowest border border-outline-variant/80 rounded-xl px-4 py-3 shadow-md">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined material-symbols-filled">analytics</span>
                  </div>
                  <div>
                    <div className="text-label-sm text-on-surface-variant">دقت تصحیح هوشمند</div>
                    <div className="text-title-md text-on-surface tabular-nums">۹۹.۸٪ آنی و بدون خطا</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats Bento Strip */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 rounded-xl bg-primary-fixed/70 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">school</span>
              </div>
              <div>
                <div className="text-headline-md text-on-surface tabular-nums">۱۲,۵۰۰+</div>
                <div className="text-body-md text-on-surface-variant">دانش‌آموز فعال در سامانه</div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">cast_for_education</span>
              </div>
              <div>
                <div className="text-headline-md text-on-surface tabular-nums">۴۵۰+</div>
                <div className="text-body-md text-on-surface-variant">دبیر و مدرس حرفه‌ای</div>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">assignment_turned_in</span>
              </div>
              <div>
                <div className="text-headline-md text-on-surface tabular-nums">۳,۲۰۰+</div>
                <div className="text-body-md text-on-surface-variant">آزمون برگزار شده موفق</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Feature Highlights */}
      <section className="py-16 md:py-20" id="features">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-label-md text-primary font-semibold">امکانات کلیدی</span>
            <h2 className="text-headline-md text-on-surface">ابزارهای هوشمند برای ارزیابی دقیق</h2>
            <p className="text-body-md text-on-surface-variant">
              تمامی مراحل طراحی، برگزاری و تحلیل آزمون در یک محیط یکپارچه و بدون حواس‌پرتی
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 space-y-4 shadow-sm hover:border-primary/40 transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">auto_awesome</span>
              </div>
              <h3 className="text-title-lg text-on-surface">طراحی آزمون هوشمند</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                انتخاب خودکار سوالات از بانک سوال استاندارد بر اساس سطح دشواری، مبحث درسی و زمان‌بندی دلخواه با قابلیت تصادفی‌سازی گزینه‌ها.
              </p>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 space-y-4 shadow-sm hover:border-primary/40 transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">bolt</span>
              </div>
              <h3 className="text-title-lg text-on-surface">تصحیح خودکار و آنی</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                محاسبه دقیق نمره خام، نمره منفی و تراز بلافاصله پس از اتمام آزمون؛ صرفه‌جویی چشمگیر در زمان دبیران و اعلام سریع نتایج به دانش‌آموزان.
              </p>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 space-y-4 shadow-sm hover:border-primary/40 transition-all duration-200">
              <div className="w-12 h-12 rounded-xl bg-surface-container-low text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">insights</span>
              </div>
              <h3 className="text-title-lg text-on-surface">کارنامه و تحلیل عملکرد</h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                ارائه نمودارهای پیشرفت فردی و کلاسی، شناسایی نقاط ضعف مبحثی و مقایسه عملکرد در آزمون‌های متوالی با رابط کاربری شفاف.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Role Cards Section */}
      <section className="py-16 md:py-20 bg-surface-container-low/60 border-t border-outline-variant/40" id="roles">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-label-md text-primary font-semibold">راهکارهای اختصاصی</span>
            <h2 className="text-headline-md text-on-surface">طراحی شده برای هر نقش آموزشی</h2>
            <p className="text-body-md text-on-surface-variant">
              پنل اختصاصی و ابزارهای متناسب با نیازهای مدیران مدارس، دبیران و دانش‌آموزان
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Role 1: مدیر */}
            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 flex flex-col justify-between space-y-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed/60 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">admin_panel_settings</span>
                  </div>
                  <span className="text-label-sm text-on-surface-variant">مدیریت یکپارچه</span>
                </div>
                <h3 className="text-title-lg text-on-surface">مدیر</h3>
                <p className="text-body-md text-on-surface-variant">
                  نظارت کامل بر تقویم آزمون‌های مدرسه، مدیریت دسترسی دبیران و دانش‌آموزان و مشاهده گزارش‌های کلان پیشرفت تحصیلی.
                </p>
              </div>
              <div className="space-y-4">
                <ul className="space-y-2.5 pt-2 border-t border-outline-variant/40">
                  <li className="flex items-center gap-2 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-base text-primary">check_circle</span>
                    <span>مدیریت کلاس‌ها و پایه‌های تحصیلی</span>
                  </li>
                  <li className="flex items-center gap-2 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-base text-primary">check_circle</span>
                    <span>گزارش‌گیری جامع عملکرد دبیران</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="w-full py-2.5 rounded-lg border border-outline-variant text-label-lg text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  ورود به پنل مدیریت
                </button>
              </div>
            </div>

            {/* Role 2: دبیر */}
            <div className="bg-surface-container-lowest border-2 border-primary-container/60 rounded-xl p-6 flex flex-col justify-between space-y-6 shadow-md">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-primary-container text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">edit_note</span>
                  </div>
                  <span className="text-label-sm text-primary font-semibold">پرکاربردترین</span>
                </div>
                <h3 className="text-title-lg text-on-surface">دبیر</h3>
                <p className="text-body-md text-on-surface-variant">
                  ساخت سریع آزمون‌های تستی و تشریحی، استفاده از بانک سوالات آماده و تحلیل دقیق پاسخ‌نامه هر دانش‌آموز.
                </p>
              </div>
              <div className="space-y-4">
                <ul className="space-y-2.5 pt-2 border-t border-outline-variant/40">
                  <li className="flex items-center gap-2 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-base text-primary">check_circle</span>
                    <span>طراحی آزمون در کمتر از ۵ دقیقه</span>
                  </li>
                  <li className="flex items-center gap-2 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-base text-primary">check_circle</span>
                    <span>تشخیص خودکار سوالات دشوار و پرتکرار</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => navigate('questions')}
                  className="w-full py-2.5 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary transition-colors"
                >
                  مشاهده بانک سؤالات
                </button>
              </div>
            </div>

            {/* Role 3: دانش‌آموز */}
            <div className="bg-surface-container-lowest border border-outline-variant/70 rounded-xl p-6 flex flex-col justify-between space-y-6 shadow-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">person_book</span>
                  </div>
                  <span className="text-label-sm text-on-surface-variant">محیط بدون حواس‌پرتی</span>
                </div>
                <h3 className="text-title-lg text-on-surface">دانش‌آموز</h3>
                <p className="text-body-md text-on-surface-variant">
                  شرکت در آزمون‌ها با رابط کاربری آرام و بدون حواس‌پرتی، مشاهده فوری کارنامه و مرور پاسخ‌های تشریحی.
                </p>
              </div>
              <div className="space-y-4">
                <ul className="space-y-2.5 pt-2 border-t border-outline-variant/40">
                  <li className="flex items-center gap-2 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-base text-primary">check_circle</span>
                    <span>حالت تمام‌صفحه و تمرکز بالا در آزمون</span>
                  </li>
                  <li className="flex items-center gap-2 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-base text-primary">check_circle</span>
                    <span>مشاهده روند رشد درسی در طول ترم</span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() => navigate('exam-take', { examId: 1 })}
                  className="w-full py-2.5 rounded-lg border border-outline-variant text-label-lg text-on-surface hover:bg-surface-container-low transition-colors"
                >
                  آزمون نمونه آنلاین
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
