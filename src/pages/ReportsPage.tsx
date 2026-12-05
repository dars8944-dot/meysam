import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { ExamResult } from '../types';
import { downloadCsv, formatPersianNumber, toPersianDigits } from '../utils/persian';

export const ReportsPage: React.FC = () => {
  const { results, showToast, navigate } = useApp();
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('همه');
  const [selectedResult, setSelectedResult] = useState<ExamResult | null>(null);

  const filtered = results.filter((r) => {
    const matchSubject = subjectFilter === 'همه' || r.subject === subjectFilter;
    const matchSearch =
      !search.trim() ||
      r.studentName.includes(search.trim()) ||
      r.examTitle.includes(search.trim());
    return matchSubject && matchSearch;
  });

  const avgScore =
    results.length > 0
      ? (results.reduce((acc, r) => acc + r.scoreOutOf20, 0) / results.length).toFixed(2)
      : '۰';
  const topPercentile = results.length > 0 ? Math.max(...results.map((r) => r.percentile)) : 0;

  const handleExportCsv = () => {
    downloadCsv(
      'azmoonyar-results-report.csv',
      ['نام دانش‌آموز', 'عنوان آزمون', 'درس', 'نمره از ۲۰', 'صحیح', 'غلط', 'نزده', 'رتبه', 'صدک', 'تاریخ'],
      filtered.map((r) => [
        r.studentName,
        r.examTitle,
        r.subject,
        r.scoreOutOf20,
        r.correctCount,
        r.wrongCount,
        r.blankCount,
        r.rank,
        r.percentile,
        r.date,
      ])
    );
    showToast('گزارش تحلیلی کارنامه‌ها با موفقیت دریافت شد.');
  };

  return (
    <DashboardLayout breadcrumbs={[{ label: 'کارنامه و تحلیل' }]}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">کارنامه و تحلیل عملکرد</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            مشاهده نتایج تصحیح خودکار، رتبه، صدک پیشرفت و تحلیل دروس
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2.5 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container-low text-label-lg flex items-center gap-2 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-lg">download</span>
            <span>خروجی اکسل (CSV)</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('exams')}
            className="px-4 py-2.5 rounded-lg bg-primary-container hover:bg-primary text-on-primary text-label-lg flex items-center gap-2 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-lg">play_circle</span>
            <span>شرکت در آزمون</span>
          </button>
        </div>
      </div>

      {/* KPI Summary */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-lg text-on-surface-variant">تعداد کارنامه‌های صادرشده</p>
            <p className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(results.length)}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">assignment_turned_in</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-lg text-on-surface-variant">میانگین نمرات کل</p>
            <p className="text-headline-md text-on-surface tabular-nums mt-1">
              {toPersianDigits(avgScore)} <span className="text-body-sm text-on-surface-variant">از ۲۰</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined">grade</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-label-lg text-on-surface-variant">بالاترین صدک علمی</p>
            <p className="text-headline-md text-on-surface tabular-nums mt-1">
              {toPersianDigits(topPercentile)}٪
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-tertiary-fixed text-tertiary flex items-center justify-center">
            <span className="material-symbols-outlined">workspace_premium</span>
          </div>
        </div>
      </section>

      {/* Filters & Results Table */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 md:p-5 border-b border-outline-variant/60 grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl pointer-events-none">
              search
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="جستجو بر اساس نام دانش‌آموز یا عنوان آزمون..."
              className="w-full h-10 pr-10 pl-4 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            />
          </div>
          <div className="md:col-span-4">
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            >
              <option value="همه">همه دروس</option>
              <option value="ریاضی">ریاضی</option>
              <option value="فیزیک">فیزیک</option>
              <option value="شیمی">شیمی</option>
              <option value="ادبیات فارسی">ادبیات فارسی</option>
              <option value="زبان انگلیسی">زبان انگلیسی</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant text-on-surface-variant text-label-md">
                <th className="py-3.5 px-4 font-semibold">دانش‌آموز</th>
                <th className="py-3.5 px-4 font-semibold">عنوان آزمون</th>
                <th className="py-3.5 px-4 font-semibold">درس</th>
                <th className="py-3.5 px-4 font-semibold">نمره</th>
                <th className="py-3.5 px-4 font-semibold">رتبه / صدک</th>
                <th className="py-3.5 px-4 font-semibold">تاریخ</th>
                <th className="py-3.5 px-4 font-semibold text-center">جزئیات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40 text-body-md">
              {filtered.map((res) => (
                <tr key={res.id} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-on-surface">{res.studentName}</td>
                  <td className="py-3.5 px-4 text-on-surface-variant">{res.examTitle}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-label-sm">
                      {res.subject}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-primary tabular-nums">
                    {toPersianDigits(res.scoreOutOf20)} / ۲۰
                  </td>
                  <td className="py-3.5 px-4 text-on-surface tabular-nums">
                    رتبه {toPersianDigits(res.rank)} ({toPersianDigits(res.percentile)}٪)
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant tabular-nums">{res.date}</td>
                  <td className="py-3.5 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => setSelectedResult(res)}
                      className="p-1.5 rounded-lg text-on-surface-variant hover:text-primary hover:bg-primary-fixed/40 transition-colors"
                      title="مشاهده تحلیل کارنامه"
                    >
                      <span className="material-symbols-outlined text-xl">analytics</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Analytical Detail Modal */}
      {selectedResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-lg w-full p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">تحلیل کارنامه دانش‌آموز</h3>
              <button
                type="button"
                onClick={() => setSelectedResult(null)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="bg-surface-container-low rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-title-md text-on-surface">{selectedResult.studentName}</p>
                  <p className="text-body-sm text-on-surface-variant">{selectedResult.examTitle}</p>
                </div>
                <div className="text-left">
                  <span className="text-headline-md text-primary font-bold tabular-nums">
                    {toPersianDigits(selectedResult.scoreOutOf20)}
                  </span>
                  <span className="block text-label-sm text-on-surface-variant">از ۲۰</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl border border-outline-variant/60">
                  <span className="block text-label-sm text-on-surface-variant">صحیح</span>
                  <span className="text-title-lg text-primary font-bold tabular-nums">
                    {toPersianDigits(selectedResult.correctCount)}
                  </span>
                </div>
                <div className="p-3 rounded-xl border border-outline-variant/60">
                  <span className="block text-label-sm text-on-surface-variant">نادرست</span>
                  <span className="text-title-lg text-error font-bold tabular-nums">
                    {toPersianDigits(selectedResult.wrongCount)}
                  </span>
                </div>
                <div className="p-3 rounded-xl border border-outline-variant/60">
                  <span className="block text-label-sm text-on-surface-variant">نزده</span>
                  <span className="text-title-lg text-on-surface font-bold tabular-nums">
                    {toPersianDigits(selectedResult.blankCount)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-label-md">
                  <span className="text-on-surface-variant">درصد تسلط و صدک آماری</span>
                  <span className="font-bold text-primary tabular-nums">
                    {toPersianDigits(selectedResult.percentile)}٪
                  </span>
                </div>
                <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary-container rounded-full"
                    style={{ width: `${selectedResult.percentile}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedResult(null)}
                className="px-5 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg"
              >
                بستن
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
