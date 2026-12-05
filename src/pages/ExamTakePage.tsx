import React, { useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { ExamResult } from '../types';
import { toPersianDigits } from '../utils/persian';

export const ExamTakePage: React.FC = () => {
  const { exams, questions, selectedExamId, submitExamAttempt, navigate, settings } = useApp();

  const exam = exams.find((e) => e.id === selectedExamId) ?? exams[0];

  const examQuestions = useMemo(() => {
    const matched = questions.filter((q) => q.subject === exam?.subject);
    return matched.length >= 2 ? matched : questions.slice(0, Math.min(5, questions.length));
  }, [questions, exam]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState((exam?.durationMinutes || 45) * 60);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [submittedResult, setSubmittedResult] = useState<ExamResult | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft((exam?.durationMinutes || 45) * 60);
    setSubmittedResult(null);
  }, [exam?.id, exam?.durationMinutes]);

  useEffect(() => {
    if (submittedResult) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submittedResult]);

  useEffect(() => {
    if (!settings.trackTabSwitches || submittedResult) return;
    const onVisibility = () => {
      if (document.hidden) {
        setTabWarnings((c) => c + 1);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [settings.trackTabSwitches, submittedResult]);

  if (!exam || examQuestions.length === 0) {
    return (
      <DashboardLayout breadcrumbs={[{ label: 'آزمون‌ها', to: 'exams' }, { label: 'برگزاری آزمون' }]}>
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-10 text-center space-y-4">
          <span className="material-symbols-outlined text-4xl text-outline">quiz</span>
          <p className="text-title-md text-on-surface">سؤالی برای این آزمون ثبت نشده است.</p>
          <button
            type="button"
            onClick={() => navigate('exams')}
            className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg"
          >
            بازگشت به لیست آزمون‌ها
          </button>
        </div>
      </DashboardLayout>
    );
  }

  const currentQuestion = examQuestions[currentIndex];
  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${toPersianDigits(String(mins).padStart(2, '0'))}:${toPersianDigits(
    String(secs).padStart(2, '0')
  )}`;

  const answeredCount = examQuestions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length;

  const handleFinish = () => {
    const res = submitExamAttempt(exam.id, answers, examQuestions);
    setSubmittedResult(res);
  };

  return (
    <DashboardLayout
      breadcrumbs={[
        { label: 'مدیریت آزمون‌ها', to: 'exams' },
        { label: exam.title },
      ]}
    >
      {/* Top Exam Banner */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-label-sm font-semibold">
              {exam.subject}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant text-label-sm">
              پایه {exam.grade}
            </span>
            {exam.negativeMarking && (
              <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-tertiary text-label-sm">
                دارای نمره منفی
              </span>
            )}
          </div>
          <h1 className="text-headline-sm text-on-surface">{exam.title}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {settings.trackTabSwitches && tabWarnings > 0 && !submittedResult && (
            <div className="px-3 py-1.5 rounded-lg bg-error-container text-on-error-container text-label-md flex items-center gap-1.5">
              <span className="material-symbols-outlined text-base">warning</span>
              <span>خروج از صفحه: {toPersianDigits(tabWarnings)} بار</span>
            </div>
          )}

          {!submittedResult ? (
            <div className="px-4 py-2 rounded-xl bg-primary-fixed/60 border border-primary/20 flex items-center gap-2 text-primary font-bold tabular-nums">
              <span className="material-symbols-outlined">timer</span>
              <span>زمان باقی‌مانده: {formattedTime}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate('reports')}
              className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-label-lg hover:bg-primary"
            >
              مشاهده کارنامه در بخش گزارش‌ها
            </button>
          )}
        </div>
      </div>

      {/* Main Content: Either Active Exam Runner or Instant Analytical Result */}
      {!submittedResult ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Card (8 cols) */}
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-outline-variant/60">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-lg bg-primary-container text-on-primary text-label-md font-bold tabular-nums">
                  سؤال {toPersianDigits(currentIndex + 1)} از {toPersianDigits(examQuestions.length)}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-label-sm">
                  {currentQuestion.type}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-label-sm">
                  {currentQuestion.difficulty}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({ ...prev, [currentQuestion.id]: !prev[currentQuestion.id] }))
                }
                className={`px-3 py-1.5 rounded-lg border text-label-md flex items-center gap-1.5 transition-colors ${
                  flagged[currentQuestion.id]
                    ? 'bg-tertiary-fixed border-tertiary text-tertiary'
                    : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low'
                }`}
              >
                <span className="material-symbols-outlined text-base">flag</span>
                <span>{flagged[currentQuestion.id] ? 'علامت‌گذاری شد' : 'نشان‌دار کردن'}</span>
              </button>
            </div>

            <p className="text-body-lg text-on-surface leading-relaxed font-medium">
              {currentQuestion.text}
            </p>

            {/* Answer Input by Question Type */}
            {currentQuestion.type === 'تستی چهارگزینه‌ای' && currentQuestion.options && (
              <div className="space-y-3">
                {currentQuestion.options.map((opt) => {
                  const selected = answers[currentQuestion.id] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }))}
                      className={`w-full text-right p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                        selected
                          ? 'border-primary bg-primary-fixed/40 text-on-primary-fixed font-semibold shadow-xs'
                          : 'border-outline-variant bg-surface-container-lowest hover:bg-surface-container-low text-on-surface'
                      }`}
                    >
                      <span>{opt}</span>
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selected ? 'border-primary bg-primary text-on-primary' : 'border-outline'
                        }`}
                      >
                        {selected && <span className="w-2 h-2 rounded-full bg-on-primary" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'صحیح و غلط' && (
              <div className="grid grid-cols-2 gap-4">
                {['صحیح', 'غلط'].map((opt) => {
                  const selected = answers[currentQuestion.id] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt }))}
                      className={`p-4 rounded-xl border text-center font-semibold transition-all ${
                        selected
                          ? 'border-primary bg-primary-fixed/40 text-on-primary-fixed shadow-xs'
                          : 'border-outline-variant hover:bg-surface-container-low text-on-surface'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQuestion.type === 'جای خالی' && (
              <div className="space-y-2">
                <label className="block text-label-md text-on-surface-variant">پاسخ کوتاه را وارد کنید:</label>
                <input
                  type="text"
                  value={answers[currentQuestion.id] ?? ''}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: e.target.value }))
                  }
                  placeholder="کلمه یا عدد صحیح را بنویسید..."
                  className="w-full h-12 px-4 rounded-xl border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/60">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-low disabled:opacity-40 text-label-lg flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-lg">arrow_forward</span>
                  <span>سؤال قبلی</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[currentQuestion.id];
                      return next;
                    })
                  }
                  className="px-3 py-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/30 text-label-md"
                >
                  پاک کردن پاسخ
                </button>
              </div>

              {currentIndex < examQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(examQuestions.length - 1, i + 1))}
                  className="px-5 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary text-label-lg flex items-center gap-1"
                >
                  <span>سؤال بعدی</span>
                  <span className="material-symbols-outlined text-lg">arrow_back</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="px-6 py-2 rounded-lg bg-secondary text-on-secondary hover:bg-primary text-label-lg flex items-center gap-1.5 shadow-sm"
                >
                  <span className="material-symbols-outlined text-lg">task_alt</span>
                  <span>ثبت نهایی و تصحیح آزمون</span>
                </button>
              )}
            </div>
          </div>

          {/* Question Palette Sidebar (4 cols) */}
          <aside className="lg:col-span-4 bg-surface-container-lowest rounded-2xl border border-outline-variant p-5 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h2 className="text-title-md text-on-surface">نقشه پاسخ‌برگ</h2>
              <span className="text-label-md text-on-surface-variant tabular-nums">
                {toPersianDigits(answeredCount)} از {toPersianDigits(examQuestions.length)} پاسخ‌داده
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {examQuestions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = (answers[q.id] ?? '').trim().length > 0;
                const isFlagged = Boolean(flagged[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-10 rounded-lg font-bold text-label-lg tabular-nums relative transition-all ${
                      isCurrent
                        ? 'bg-primary-container text-on-primary ring-2 ring-primary/30'
                        : isAnswered
                          ? 'bg-secondary-fixed text-on-secondary-fixed'
                          : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {toPersianDigits(idx + 1)}
                    {isFlagged && (
                      <span className="absolute -top-1 -left-1 w-2.5 h-2.5 rounded-full bg-tertiary" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="text-label-sm text-on-surface-variant space-y-1.5 pt-2 border-t border-outline-variant/60">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-primary-container inline-block" />
                <span>سؤال فعلی</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-secondary-fixed inline-block" />
                <span>پاسخ داده شده</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-tertiary inline-block" />
                <span>نشان‌دار برای مرور مجدد</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFinish}
              className="w-full py-2.5 rounded-xl bg-primary-container hover:bg-primary text-on-primary text-label-lg font-semibold transition-colors"
            >
              پایان و مشاهده کارنامه آنی
            </button>
          </aside>
        </div>
      ) : (
        /* Instant Analytical Result & Answer Key */
        <div className="space-y-6">
          <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-outline-variant/60">
              <div>
                <h2 className="text-headline-sm text-on-surface">کارنامه آنی و تحلیل پاسخ‌نامه</h2>
                <p className="text-body-md text-on-surface-variant mt-1">
                  تصحیح خودکار برای «{submittedResult.studentName}» انجام شد.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-5 py-3 rounded-2xl bg-primary-fixed text-on-primary-fixed text-center">
                  <span className="block text-label-sm">نمره کل از ۲۰</span>
                  <span className="text-headline-md font-bold tabular-nums">
                    {toPersianDigits(submittedResult.scoreOutOf20)}
                  </span>
                </div>
                <div className="px-5 py-3 rounded-2xl bg-secondary-fixed text-on-secondary-fixed text-center">
                  <span className="block text-label-sm">تراز / صدک</span>
                  <span className="text-headline-md font-bold tabular-nums">
                    {toPersianDigits(submittedResult.percentile)}٪
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5">
              <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between">
                <span className="text-body-md text-on-surface-variant">پاسخ صحیح</span>
                <span className="text-title-lg font-bold text-primary tabular-nums">
                  {toPersianDigits(submittedResult.correctCount)} سؤال
                </span>
              </div>
              <div className="p-4 rounded-xl bg-error-container/30 flex items-center justify-between">
                <span className="text-body-md text-on-surface-variant">پاسخ نادرست</span>
                <span className="text-title-lg font-bold text-error tabular-nums">
                  {toPersianDigits(submittedResult.wrongCount)} سؤال
                </span>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-low flex items-center justify-between">
                <span className="text-body-md text-on-surface-variant">نزده</span>
                <span className="text-title-lg font-bold text-on-surface tabular-nums">
                  {toPersianDigits(submittedResult.blankCount)} سؤال
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Answer Key */}
          <div className="space-y-4">
            <h3 className="text-title-lg text-on-surface">پاسخ‌نامه تشریحی سؤالات</h3>
            {examQuestions.map((q, idx) => {
              const userAns = (answers[q.id] ?? '').trim();
              const isCorrect = userAns === q.correctAnswer.trim();
              const isBlank = !userAns;
              return (
                <div
                  key={q.id}
                  className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-label-lg font-bold text-on-surface">
                      سؤال {toPersianDigits(idx + 1)}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-label-sm font-medium ${
                        isBlank
                          ? 'bg-surface-container-high text-on-surface-variant'
                          : isCorrect
                            ? 'bg-primary-fixed text-primary'
                            : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      {isBlank ? 'بی‌پاسخ' : isCorrect ? 'پاسخ صحیح' : 'پاسخ نادرست'}
                    </span>
                  </div>
                  <p className="text-body-md text-on-surface">{q.text}</p>
                  <div className="flex flex-wrap gap-4 text-body-sm bg-surface-container-low p-3 rounded-lg">
                    <span>
                      پاسخ شما:{' '}
                      <strong className={isCorrect ? 'text-primary' : 'text-error'}>
                        {userAns || 'ثبت نشده'}
                      </strong>
                    </span>
                    <span>
                      پاسخ صحیح: <strong className="text-primary">{q.correctAnswer}</strong>
                    </span>
                  </div>
                  {q.explanation && (
                    <p className="text-body-sm text-on-surface-variant">
                      <strong>توضیح تشریحی:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
