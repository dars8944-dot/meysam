import React, { useState } from 'react';
import { PublicLayout } from '../components/PublicLayout';
import { useApp } from '../context/AppContext';

type GuideRole = 'manager' | 'teacher' | 'student';

interface StepData {
  num: string;
  title: string;
  subtitles: Record<GuideRole, string>;
  descriptions: Record<GuideRole, string>;
  bullets: Record<GuideRole, string[]>;
}

const GUIDE_STEPS: StepData[] = [
  {
    num: '۱',
    title: '۱. ورود به سامانه',
    subtitles: {
      manager: 'ورود با کد پرسنلی مدیر و تایید دو مرحله‌ای',
      teacher: 'ورود به پنل دبیران و مدیریت کلاس‌ها',
      student: 'ورود سریع با کد ملی یا شماره همراه',
    },
    descriptions: {
      manager:
        'برای ورود به پنل مدیریت آموزشگاه، ابتدا وارد صفحه ورود شده و کد پرسنلی و رمز عبور خود را وارد کنید. در صورت فعال بودن تایید دو مرحله‌ای، کد پیامکی ارسال شده را ثبت نمایید.',
      teacher:
        'دبیران گرامی می‌توانند با نام کاربری دریافتی از مدیر آموزشگاه وارد پنل اختصاصی خود شوند. پس از ورود، لیست دروس و کلاس‌های تخصیص‌یافته نمایش داده می‌شود.',
      student:
        'دانش‌آموزان عزیز برای ورود به سامانه کافی است کد ملی یا شماره همراه ثبت‌شده در مدرسه را وارد کنند. رمز عبور اولیه توسط آموزشگاه در اختیار شما قرار می‌گیرد.',
    },
    bullets: {
      manager: [
        'امکان تعریف سطوح دسترسی برای معاونین آموزشی',
        'مشاهده وضعیت کلی کلاس‌ها و آزمون‌های فعال در داشبورد',
      ],
      teacher: ['تنظیم پروفایل و اطلاعات تماس', 'بررسی تقویم آزمون‌های پیش‌رو'],
      student: [
        'امکان بازیابی رمز عبور از طریق پیامک',
        'دسترسی مستقیم به آزمون‌های فعال روز',
      ],
    },
  },
  {
    num: '۲',
    title: '۲. شرکت در آزمون یا ایجاد آزمون',
    subtitles: {
      manager: 'برنامه‌ریزی زمان‌بندی و نظارت بر برگزاری آزمون‌ها',
      teacher: 'طراحی سوال از بانک سوالات و انتشار آزمون',
      student: 'ورود به محیط بدون حواس‌پرتی و ثبت پاسخ‌ها',
    },
    descriptions: {
      manager:
        'در بخش مدیریت آزمون‌ها می‌توانید بازه زمانی، نمره منفی، تصادفی‌سازی ترتیب سوالات و دسترسی کلاس‌ها را تنظیم و نظارت کنید.',
      teacher:
        'برای ایجاد آزمون جدید، وارد بخش «آزمون‌ها» شوید. می‌توانید سوالات را به‌صورت دستی طراحی کنید یا از بانک سوالات استاندارد انتخاب نمایید.',
      student:
        'در زمان مقرر روی دکمه «شروع آزمون» کلیک کنید. محیط آزمون به‌صورت تمام‌صفحه و بدون حواس‌پرتی باز می‌شود و تایمر معکوس در بالای صفحه نمایش داده خواهد شد.',
    },
    bullets: {
      manager: [
        'پایش زنده وضعیت حضور دانش‌آموزان در آزمون',
        'مدیریت درخواست‌های تمدید زمان در شرایط اضطراری',
      ],
      teacher: [
        'پشتیبانی از سوالات تستی، جای خالی و صحیح و غلط',
        'تعیین بارم هر سوال و کلید پاسخنامه',
      ],
      student: [
        'ذخیره خودکار پاسخ‌ها در لحظه',
        'امکان نشانه‌گذاری سوالات برای مرور مجدد',
      ],
    },
  },
  {
    num: '۳',
    title: '۳. مشاهده کارنامه و تحلیل‌ها',
    subtitles: {
      manager: 'گزارش‌های جامع عملکرد کل مدرسه و مقایسه‌ها',
      teacher: 'تحلیل آماری کلاس و تصحیح خودکار',
      student: 'دریافت کارنامه تحلیلی، تراز و پاسخنامه تشریحی',
    },
    descriptions: {
      manager:
        'پس از اتمام آزمون، گزارش‌های تحلیلی شامل میانگین نمره هر پایه، نمودار توزیع نمرات و مقایسه عملکرد کلاس‌ها به‌صورت خودکار تولید می‌شود.',
      teacher:
        'سوالات تستی و عینی بلافاصله تصحیح می‌شوند و آمار درصد پاسخگویی به هر سؤال برای تحلیل آموزشی کلاس در دسترس قرار می‌گیرد.',
      student:
        'بلافاصله پس از انتشار نتایج، می‌توانید کارنامه تحلیلی خود شامل نمره کل، رتبه در کلاس، نمودار پیشرفت و پاسخنامه تشریحی را مشاهده کنید.',
    },
    bullets: {
      manager: [
        'خروجی اکسل و CSV از نتایج',
        'شناسایی نقاط قوت و ضعف آموزشی در سطح مدرسه',
      ],
      teacher: [
        'مشاهده درصد پاسخگویی به هر سوال',
        'ارسال بازخورد متنی برای هر دانش‌آموز',
      ],
      student: ['بررسی سوالات غلط و نزده', 'مشاهده تراز و رتبه کلاسی'],
    },
  },
];

const FAQS = [
  {
    q: 'در صورت قطع شدن اینترنت حین آزمون، پاسخ‌های من از بین می‌رود؟',
    a: 'خیر، تمامی پاسخ‌های انتخاب‌شده به‌صورت لحظه‌ای در حافظه موقت مرورگر و سرور ذخیره می‌شوند. پس از برقراری مجدد اینترنت می‌توانید از ادامه آزمون خود را تکمیل کنید.',
  },
  {
    q: 'آیا امکان وارد کردن سوالات از فایل ورد یا اکسل وجود دارد؟',
    a: 'بله، دبیران می‌توانند سوالات خود را طبق الگوی استاندارد در فایل اکسل آماده کرده و به‌صورت گروهی در بانک سوالات بارگذاری نمایند.',
  },
  {
    q: 'کارنامه آزمون چه زمانی برای دانش‌آموزان قابل مشاهده است؟',
    a: 'در آزمون‌های تستی و عینی، کارنامه بلافاصله پس از پایان زمان آزمون (یا تایید دبیر) نمایش داده می‌شود.',
  },
  {
    q: 'چگونه می‌توانم رمز عبور فراموش‌شده را بازیابی کنم؟',
    a: 'در صفحه ورود، گزینه «فراموشی رمز عبور» را انتخاب کرده و شماره همراه ثبت‌شده خود را وارد کنید تا کد تایید برای شما پیامک شود.',
  },
];

export const GuidePage: React.FC = () => {
  const { showToast } = useApp();
  const [selectedRole, setSelectedRole] = useState<GuideRole>('manager');
  const [searchQuery, setSearchQuery] = useState('');
  const [openStep, setOpenStep] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [ticketModalOpen, setTicketModalOpen] = useState(false);

  const q = searchQuery.trim();
  const filteredSteps = GUIDE_STEPS.filter(
    (s) =>
      !q ||
      s.title.includes(q) ||
      s.subtitles[selectedRole].includes(q) ||
      s.descriptions[selectedRole].includes(q)
  );
  const filteredFaqs = FAQS.filter((f) => !q || f.q.includes(q) || f.a.includes(q));

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Hero & Search Section */}
        <section className="relative rounded-xl bg-surface-container-lowest border border-outline-variant p-6 md:p-10 mb-10 shadow-sm overflow-hidden">
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-1.5 text-label-sm text-primary font-semibold mb-3">
              <span className="material-symbols-outlined text-[16px]">menu_book</span>
              <span>مرکز آموزش و پشتیبانی</span>
            </span>
            <h1 className="text-headline-lg text-on-surface mb-3 text-balance">
              راهنمای استفاده از آزمون‌یار
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-8">
              تمامی مراحل ورود، برگزاری آزمون آنلاین، طراحی سوال و تحلیل کارنامه را بر اساس نقش خود در سامانه بیاموزید.
            </p>
            <div className="relative max-w-xl mx-auto">
              <span className="material-symbols-outlined absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در راهنما..."
                className="w-full h-12 pr-11 pl-4 rounded-xl border border-outline-variant bg-surface-bright text-on-surface text-body-md placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container focus:border-primary-container transition-all"
              />
            </div>
          </div>
        </section>

        {/* Role Tabs */}
        <section className="mb-10">
          <div
            role="tablist"
            aria-label="انتخاب نقش کاربری"
            className="flex flex-wrap items-center justify-center gap-3 mb-8"
          >
            {(
              [
                { id: 'manager', label: 'راهنمای مدیر', icon: 'admin_panel_settings' },
                { id: 'teacher', label: 'راهنمای دبیر', icon: 'cast_for_education' },
                { id: 'student', label: 'راهنمای دانش‌آموز', icon: 'person' },
              ] as const
            ).map((tab) => {
              const active = selectedRole === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRole(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-label-lg transition-all duration-200 ${
                    active
                      ? 'bg-primary-container text-on-primary shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant hover:bg-surface-container-low hover:text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Step-by-Step Accordion & Side Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-4">
              {filteredSteps.map((step, idx) => {
                const isOpen = openStep === idx;
                return (
                  <div
                    key={step.num}
                    className="rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm overflow-hidden transition-all duration-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenStep(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-right hover:bg-surface-container-low/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span className="w-10 h-10 rounded-xl bg-primary-fixed text-on-primary-fixed text-title-md flex items-center justify-center shrink-0">
                          {step.num}
                        </span>
                        <div>
                          <h2 className="text-title-lg text-on-surface">{step.title}</h2>
                          <p className="text-body-sm text-on-surface-variant mt-0.5">
                            {step.subtitles[selectedRole]}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 md:px-6 pb-6 pt-3 border-t border-outline-variant/60 text-body-md text-on-surface-variant space-y-3">
                        <p>{step.descriptions[selectedRole]}</p>
                        <ul className="list-disc pr-5 space-y-1.5">
                          {step.bullets[selectedRole].map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Side Bento Column */}
            <aside className="lg:col-span-4 space-y-4">
              <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6">
                <div className="flex items-center gap-2.5 text-primary mb-3">
                  <span className="material-symbols-outlined">tips_and_updates</span>
                  <h3 className="text-title-md">نکات کلیدی موفقیت</h3>
                </div>
                <ul className="space-y-3 text-body-sm text-on-surface-variant">
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">
                      check_circle
                    </span>
                    <span>پیش از شروع آزمون، از پایداری اتصال اینترنت خود اطمینان حاصل کنید.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">
                      check_circle
                    </span>
                    <span>پاسخ‌های شما در آزمون‌یار به‌صورت خودکار هر ۱۰ ثانیه ذخیره می‌شوند.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">
                      check_circle
                    </span>
                    <span>برای تجربه بهتر در موبایل، از مرورگرهای به‌روز کروم یا سافاری استفاده کنید.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl bg-surface-container-lowest border border-outline-variant p-6 shadow-sm">
                <h3 className="text-title-md text-on-surface mb-2">نیاز به پشتیبانی دارید؟</h3>
                <p className="text-body-sm text-on-surface-variant mb-4">
                  تیم پشتیبانی آزمون‌یار همه‌روزه از ساعت ۸ تا ۲۰ آماده پاسخگویی به سوالات شماست.
                </p>
                <button
                  type="button"
                  onClick={() => setTicketModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface text-label-lg hover:bg-surface-container-low transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">support_agent</span>
                  <span>ارسال تیکت پشتیبانی</span>
                </button>
              </div>
            </aside>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mt-14 pt-10 border-t border-outline-variant" id="faq">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-headline-md text-on-surface mb-2">سوالات متداول</h2>
              <p className="text-body-md text-on-surface-variant">
                پاسخ به پرسش‌های پرتکرار کاربران درباره نحوه کار با آزمون‌یار
              </p>
            </div>
            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl bg-surface-container-lowest border border-outline-variant shadow-sm overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-right hover:bg-surface-container-low/50 transition-colors"
                    >
                      <span className="text-title-md text-on-surface">{faq.q}</span>
                      <span
                        className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        expand_more
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-2 text-body-md text-on-surface-variant border-t border-outline-variant/60">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {filteredSteps.length === 0 && filteredFaqs.length === 0 && (
              <p className="text-center py-8 text-body-md text-on-surface-variant">
                موردی مطابق با جستجوی شما یافت نشد.
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Support Ticket Modal */}
      {ticketModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/40 backdrop-blur-xs"
          onClick={() => setTicketModalOpen(false)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h3 className="text-title-lg text-on-surface">ارسال تیکت پشتیبانی</h3>
              <button
                type="button"
                onClick={() => setTicketModalOpen(false)}
                className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                setTicketModalOpen(false);
                showToast('تیکت پشتیبانی شما با کد پیگیری ۱۴۸۲ ثبت شد.');
              }}
            >
              <div>
                <label className="block text-label-md text-on-surface mb-1">موضوع تیکت</label>
                <input
                  required
                  type="text"
                  placeholder="مثال: راهنمایی بارگذاری گروهی دانش‌آموزان"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
              <div>
                <label className="block text-label-md text-on-surface mb-1">شرح پیام</label>
                <textarea
                  required
                  rows={3}
                  placeholder="توضیحات خود را بنویسید..."
                  className="w-full p-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setTicketModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-label-lg text-on-surface"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary"
                >
                  ثبت تیکت
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PublicLayout>
  );
};
