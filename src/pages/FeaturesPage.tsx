import React, { useState } from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { ResilientImage } from '../components/ResilientImage';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../utils/persian';

export const FeaturesPage: React.FC = () => {
  const { navigate, showToast } = useApp();
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <PublicLayout>
      {/* Hero Header */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-right">
              <div className="inline-flex items-center gap-2 text-label-md text-primary font-semibold">
                <span className="material-symbols-outlined text-base">auto_awesome</span>
                <span>نسل جدید ارزیابی و آزمون‌سازی آنلاین</span>
              </div>
              <h1 className="text-headline-lg text-on-surface leading-tight text-balance">
                امکانات پیشرفته آزمون‌یار
              </h1>
              <p className="text-body-lg text-on-surface-variant max-w-2xl">
                پلتفرمی یکپارچه، دقیق و بدون حواس‌پرتی برای مدارس، آموزشگاه‌ها و اساتید. از طراحی هوشمند سؤالات تا تحلیل دقیق کارنامه و امنیت کامل در زمان برگزاری آزمون، همه چیز در یک محیط شفاف و استاندارد.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('dashboard')}
                  className="px-6 py-3 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary transition-colors duration-200 shadow-sm"
                >
                  شروع رایگان
                </button>
                <button
                  type="button"
                  onClick={() => navigate('exam-take', { examId: 1 })}
                  className="px-6 py-3 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant text-label-lg hover:bg-surface-container-low transition-colors duration-200 flex items-center gap-2"
                >
                  <span>تجربه محیط آزمون</span>
                  <span className="material-symbols-outlined text-lg">play_arrow</span>
                </button>
              </div>

              {/* Quick Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-outline-variant/60 max-w-lg">
                <div>
                  <div className="text-headline-md text-primary tabular-nums">+۵۰۰</div>
                  <div className="text-body-sm text-on-surface-variant">مدرسه و آموزشگاه</div>
                </div>
                <div>
                  <div className="text-headline-md text-primary tabular-nums">۹۹.۹٪</div>
                  <div className="text-body-sm text-on-surface-variant">پایداری سرورها</div>
                </div>
                <div>
                  <div className="text-headline-md text-primary tabular-nums">+۲M</div>
                  <div className="text-body-sm text-on-surface-variant">آزمون برگزار شده</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-xl bg-surface-container-lowest border border-outline-variant p-3 shadow-md">
                <ResilientImage
                  src={ASSETS.heroDashboard}
                  alt="محیط کاربری پیشرفته آزمون‌یار"
                  className="w-full h-72 md:h-80 object-cover rounded-lg"
                  fallbackTitle="امکانات پیشرفته آزمون‌یار"
                />
                <div className="absolute -bottom-4 right-6 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 shadow-md flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">verified_user</span>
                  </div>
                  <div>
                    <div className="text-title-md text-on-surface">تصحیح آنی و دقیق</div>
                    <div className="text-label-sm text-on-surface-variant">صدور کارنامه بلافاصله پس از اتمام</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Card Bento Grid */}
      <section className="py-16 bg-surface-container-low/60" id="features">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-label-md text-primary font-semibold">مجموعه ابزارهای تخصصی</span>
            <h2 className="text-headline-md text-on-surface">همه چیز برای یک آزمون استاندارد</h2>
            <p className="text-body-md text-on-surface-variant">
              ابزارهای آزمون‌یار با هدف کاهش خطای انسانی و افزایش تمرکز دانش‌آموزان و دبیران طراحی شده‌اند.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
            {/* 1. بانک سؤالات هوشمند */}
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">library_books</span>
                  </div>
                  <span className="text-label-sm text-on-surface-variant">دسته‌بندی موضوعی</span>
                </div>
                <h3 className="text-title-lg text-on-surface">بانک سؤالات هوشمند</h3>
                <p className="text-body-md text-on-surface-variant">
                  ذخیره‌سازی، برچسب‌گذاری و دسته‌بندی سؤالات بر اساس پایه، درس، مبحث و سطح دشواری (آسان، متوسط، سخت). امکان انتخاب تصادفی سؤال برای ساخت آزمون‌های استاندارد در چند ثانیه.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-outline-variant/60 flex flex-wrap items-center gap-3 text-label-sm text-on-surface-variant">
                <span>فیلتر سطح دشواری</span>
                <span aria-hidden="true">·</span>
                <span>ورود گروهی اکسل</span>
                <span aria-hidden="true">·</span>
                <span>جستجوی سریع</span>
              </div>
            </div>

            {/* 2. انواع سؤال استاندارد */}
            <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">quiz</span>
                  </div>
                  <span className="text-label-sm text-primary font-semibold">تصحیح ۱۰۰٪ خودکار</span>
                </div>
                <h3 className="text-title-lg text-on-surface">انواع سؤال استاندارد</h3>
                <p className="text-body-md text-on-surface-variant">
                  پشتیبانی کامل از قالب‌های عینی برای تصحیح آنی و دقیق، بدون نیاز به بررسی دستی سؤالات.
                </p>
                <ul className="space-y-2.5 pt-2">
                  <li className="flex items-center gap-2.5 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    <span>تستی چهارگزینه‌ای (با قابلیت تصادفی‌سازی گزینه‌ها)</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    <span>جای خالی (تطبیق هوشمند پاسخ دقیق)</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-body-sm text-on-surface">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    <span>صحیح و غلط (ارزیابی سریع مفاهیم)</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 3. زمان‌بندی دقیق آزمون */}
            <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">timer</span>
                </div>
                <h3 className="text-title-lg text-on-surface">زمان‌بندی دقیق آزمون</h3>
                <p className="text-body-md text-on-surface-variant">
                  تنظیم بازه شروع و پایان آزمون، محدودیت زمانی برای کل آزمون و ثبت خودکار پاسخ‌ها در لحظه اتمام وقت.
                </p>
              </div>
              <div className="mt-6 bg-surface-container-low rounded-lg p-3 flex items-center justify-between">
                <span className="text-label-md text-on-surface-variant">زمان باقی‌مانده</span>
                <span className="text-title-md text-primary tabular-nums">۴۵:۰۰</span>
              </div>
            </div>

            {/* 4. کارنامه و نمودارهای تحلیلی */}
            <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">analytics</span>
                </div>
                <h3 className="text-title-lg text-on-surface">کارنامه و نمودارهای تحلیلی</h3>
                <p className="text-body-md text-on-surface-variant">
                  محاسبه تراز، رتبه در کلاس و پایه، درصد هر درس و نمایش نمودار پیشرفت دانش‌آموز در طول ترم.
                </p>
              </div>
              <div className="mt-6 flex items-end gap-2 h-12 px-2">
                <div className="flex-1 bg-primary-fixed rounded-t-md h-5" />
                <div className="flex-1 bg-secondary-container rounded-t-md h-8" />
                <div className="flex-1 bg-primary-fixed rounded-t-md h-6" />
                <div className="flex-1 bg-primary-container rounded-t-md h-12" />
                <div className="flex-1 bg-primary rounded-t-md h-10" />
              </div>
            </div>

            {/* 5. مدیریت کلاس‌ها و پایه‌ها */}
            <div className="lg:col-span-4 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-2xl">group</span>
                </div>
                <h3 className="text-title-lg text-on-surface">مدیریت کلاس‌ها و پایه‌ها</h3>
                <p className="text-body-md text-on-surface-variant">
                  تعریف ساختار مدرسه، تخصیص دبیران به کلاس‌ها و ثبت‌نام گروهی دانش‌آموزان با فایل اکسل یا کد دعوت.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-primary text-label-md">
                <span className="material-symbols-outlined text-lg">domain</span>
                <span>ساختار سلسله‌مراتبی مدرسه</span>
              </div>
            </div>

            {/* 6. امنیت و جلوگیری از تقلب */}
            <div className="lg:col-span-12 bg-surface-container-lowest rounded-xl border border-outline-variant p-6 md:p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 space-y-3">
                  <div className="inline-flex items-center gap-2 text-tertiary text-label-sm font-semibold">
                    <span className="material-symbols-outlined text-base">shield</span>
                    <span>حفاظت پیشرفته از سلامت آزمون</span>
                  </div>
                  <h3 className="text-title-lg text-on-surface">امنیت و جلوگیری از تقلب</h3>
                  <p className="text-body-md text-on-surface-variant">
                    به‌هم‌ریختگی تصادفی ترتیب سؤالات و گزینه‌ها برای هر دانش‌آموز، غیرفعال‌سازی کپی و پیست، و ثبت تعداد دفعات خروج از صفحه آزمون برای حفظ عدالت آموزشی.
                  </p>
                </div>
                <div className="lg:col-span-4 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/60 text-center">
                    <span className="material-symbols-outlined text-primary mb-1">shuffle</span>
                    <div className="text-label-md text-on-surface">چیدمان تصادفی</div>
                  </div>
                  <div className="p-3 rounded-lg bg-surface-container-low border border-outline-variant/60 text-center">
                    <span className="material-symbols-outlined text-primary mb-1">visibility_off</span>
                    <div className="text-label-md text-on-surface">کنترل خروج از صفحه</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role Comparison Cards */}
      <section className="py-16" id="roles">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-label-md text-primary font-semibold">طراحی شده برای هر نقش</span>
            <h2 className="text-headline-md text-on-surface">تجربه اختصاصی برای تمام اعضای مدرسه</h2>
            <p className="text-body-md text-on-surface-variant">
              هر کاربر متناسب با مسئولیت خود به ابزارهای دقیق و بدون پیچیدگی دسترسی دارد.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">admin_panel_settings</span>
                  </div>
                  <div>
                    <h3 className="text-title-lg text-on-surface">مدیر</h3>
                    <span className="text-label-sm text-on-surface-variant">نظارت و مدیریت کلان</span>
                  </div>
                </div>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>تعریف پایه‌ها، کلاس‌ها و تخصیص دبیران</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>مشاهده گزارش‌های جامع عملکرد کل مدرسه</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>مدیریت دسترسی‌ها و نظارت بر تقویم آزمون‌ها</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl border-2 border-primary-container p-6 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-container text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined">edit_note</span>
                  </div>
                  <div>
                    <h3 className="text-title-lg text-on-surface">دبیر</h3>
                    <span className="text-label-sm text-primary">طراحی و تحلیل آموزشی</span>
                  </div>
                </div>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>طراحی سریع آزمون از بانک سؤالات هوشمند</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>تصحیح خودکار و دریافت تحلیل سؤال‌به‌سؤال</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>شناسایی نقاط ضعف هر کلاس و دانش‌آموز</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <h3 className="text-title-lg text-on-surface">دانش‌آموز</h3>
                    <span className="text-label-sm text-on-surface-variant">تمرکز و پیشرفت مستمر</span>
                  </div>
                </div>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>محیط آزمون بدون حواس‌پرتی در موبایل و دسکتاپ</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>دریافت آنی کارنامه و پاسخ‌نامه تشریحی</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-lg shrink-0">check</span>
                    <span>مشاهده نمودار روند پیشرفت در طول سال تحصیلی</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 md:py-16" id="cta">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="rounded-xl bg-primary-container text-on-primary p-8 md:p-12 shadow-md flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center md:text-right max-w-2xl">
              <h2 className="text-headline-md text-on-primary">همین حالا شروع کنید</h2>
              <p className="text-body-lg text-on-primary-container">
                در کمتر از دو دقیقه پنل مدرسه یا آموزشگاه خود را بسازید و اولین آزمون استاندارد را رایگان برگزار کنید.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="px-6 py-3 rounded-lg bg-surface-container-lowest text-primary text-label-lg hover:bg-primary-fixed transition-colors duration-200 shadow-sm"
              >
                شروع رایگان
              </button>
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className="px-6 py-3 rounded-lg border border-on-primary/40 text-on-primary text-label-lg hover:bg-primary transition-colors duration-200"
              >
                درخواست دمو
              </button>
            </div>
          </div>
        </div>
      </section>

      {demoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-xs"
          onClick={() => setDemoModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h3 className="text-title-lg text-on-surface">درخواست جلسه معرفی (دمو)</h3>
              <button
                type="button"
                onClick={() => setDemoModalOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setDemoModalOpen(false);
                showToast('درخواست دموی اختصاصی برای مدرسه شما ثبت شد.');
              }}
            >
              <div>
                <label className="block text-label-md text-on-surface mb-1">نام مرکز آموزشی</label>
                <input
                  required
                  type="text"
                  placeholder="مثال: مجتمع آموزشی شهید بهشتی"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface mb-1">شماره تماس مدیر</label>
                <input
                  required
                  type="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md tabular-nums focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-label-lg text-on-surface"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary"
                >
                  ثبت درخواست
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PublicLayout>
  );
};
