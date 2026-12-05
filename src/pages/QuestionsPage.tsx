import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';
import { useApp } from '../context/AppContext';
import { DifficultyLevel, Question, QuestionType } from '../types';
import { formatPersianNumber } from '../utils/persian';

export const QuestionsPage: React.FC = () => {
  const { questions, addQuestion, updateQuestion, deleteQuestion, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  const [text, setText] = useState('');
  const [subject, setSubject] = useState('ریاضی');
  const [grade, setGrade] = useState('دوازدهم');
  const [type, setType] = useState<QuestionType>('تستی چهارگزینه‌ای');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('متوسط');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('');
  const [explanation, setExplanation] = useState('');

  const openCreateModal = () => {
    setEditingQuestion(null);
    setText('');
    setSubject('ریاضی');
    setGrade('دوازدهم');
    setType('تستی چهارگزینه‌ای');
    setDifficulty('متوسط');
    setOptA('الف) ');
    setOptB('ب) ');
    setOptC('ج) ');
    setOptD('د) ');
    setCorrectAnswer('');
    setExplanation('');
    setModalOpen(true);
  };

  const openEditModal = (q: Question) => {
    setEditingQuestion(q);
    setText(q.text);
    setSubject(q.subject);
    setGrade(q.grade);
    setType(q.type);
    setDifficulty(q.difficulty);
    setOptA(q.options?.[0] ?? 'الف) ');
    setOptB(q.options?.[1] ?? 'ب) ');
    setOptC(q.options?.[2] ?? 'ج) ');
    setOptD(q.options?.[3] ?? 'د) ');
    setCorrectAnswer(q.correctAnswer);
    setExplanation(q.explanation ?? '');
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      showToast('لطفاً متن سؤال را وارد کنید.', 'error');
      return;
    }

    let options: string[] | undefined;
    let finalCorrect = correctAnswer.trim();

    if (type === 'تستی چهارگزینه‌ای') {
      options = [optA.trim(), optB.trim(), optC.trim(), optD.trim()].filter(Boolean);
      if (!finalCorrect && options.length > 0) finalCorrect = options[0];
    } else if (type === 'صحیح و غلط') {
      options = ['صحیح', 'غلط'];
      if (finalCorrect !== 'صحیح' && finalCorrect !== 'غلط') finalCorrect = 'صحیح';
    } else {
      options = undefined;
      if (!finalCorrect) finalCorrect = 'پاسخ';
    }

    if (editingQuestion) {
      updateQuestion({
        ...editingQuestion,
        text: text.trim(),
        subject,
        grade,
        type,
        difficulty,
        options,
        correctAnswer: finalCorrect,
        explanation: explanation.trim(),
      });
    } else {
      addQuestion({
        text: text.trim(),
        subject,
        grade,
        type,
        difficulty,
        options,
        correctAnswer: finalCorrect,
        explanation: explanation.trim(),
      });
    }
    setModalOpen(false);
  };

  const filteredQuestions = questions.filter((q) => {
    const matchSearch = !search.trim() || q.text.includes(search.trim());
    const matchSubject = !subjectFilter || q.subject === subjectFilter;
    const matchGrade = !gradeFilter || q.grade === gradeFilter;
    const matchType = !typeFilter || q.type === typeFilter;
    const matchDifficulty = !difficultyFilter || q.difficulty === difficultyFilter;
    return matchSearch && matchSubject && matchGrade && matchType && matchDifficulty;
  });

  const mcCount = questions.filter((q) => q.type === 'تستی چهارگزینه‌ای').length;
  const blankCount = questions.filter((q) => q.type === 'جای خالی').length;
  const tfCount = questions.filter((q) => q.type === 'صحیح و غلط').length;

  const getTypeBadgeStyle = (qType: QuestionType) => {
    if (qType === 'تستی چهارگزینه‌ای') return 'bg-primary-fixed text-on-primary-fixed-variant';
    if (qType === 'جای خالی') return 'bg-surface-container text-primary';
    return 'bg-tertiary-fixed text-on-tertiary-fixed-variant';
  };

  const getDiffBadgeStyle = (diff: DifficultyLevel) => {
    if (diff === 'آسان') return 'bg-primary-fixed text-on-primary-fixed';
    if (diff === 'متوسط') return 'bg-secondary-fixed text-on-secondary-fixed-variant';
    return 'bg-error-container text-on-error-container';
  };

  return (
    <DashboardLayout breadcrumbs={[{ label: 'بانک سؤالات' }]}>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-headline-md text-on-surface">بانک سؤالات</h1>
          <p className="text-body-md text-on-surface-variant mt-1">
            مدیریت، دسته‌بندی و ویرایش سؤالات استاندارد آزمون‌ها
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 bg-primary-container hover:bg-primary text-on-primary px-4 py-2.5 rounded-lg text-label-lg shadow-sm transition-all duration-200 active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span>+ افزودن سؤال جدید</span>
        </button>
      </div>

      {/* Bento Stats Summary */}
      <section aria-label="آمار کلی بانک سؤالات" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">کل سؤالات</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(1243 + questions.length)}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">library_books</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">تستی چهارگزینه‌ای</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(862 + mcCount)}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-secondary-fixed text-secondary flex items-center justify-center">
            <span className="material-symbols-outlined">check_circle</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">جای خالی</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(208 + blankCount)}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">edit_note</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-label-md text-on-surface-variant">صحیح و غلط</div>
            <div className="text-headline-md text-on-surface tabular-nums mt-1">
              {formatPersianNumber(173 + tfCount)}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-tertiary-fixed text-tertiary flex items-center justify-center">
            <span className="material-symbols-outlined">rule</span>
          </div>
        </div>
      </section>

      {/* Filters Card */}
      <section aria-label="فیلترهای جستجو" className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-1">
            <label className="block text-label-md text-on-surface-variant mb-1.5" htmlFor="q-search">
              جستجو در متن سؤال
            </label>
            <div className="relative">
              <input
                id="q-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="عبارت مورد نظر..."
                className="w-full h-10 pr-9 pl-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary-container"
              />
              <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-outline text-[20px]">
                search
              </span>
            </div>
          </div>

          <div>
            <label className="block text-label-md text-on-surface-variant mb-1.5" htmlFor="q-subject">
              درس
            </label>
            <select
              id="q-subject"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            >
              <option value="">همه دروس</option>
              <option value="ریاضی">ریاضی</option>
              <option value="فیزیک">فیزیک</option>
              <option value="شیمی">شیمی</option>
              <option value="ادبیات فارسی">ادبیات فارسی</option>
              <option value="زبان انگلیسی">زبان انگلیسی</option>
            </select>
          </div>

          <div>
            <label className="block text-label-md text-on-surface-variant mb-1.5" htmlFor="q-grade">
              پایه
            </label>
            <select
              id="q-grade"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            >
              <option value="">همه پایه‌ها</option>
              <option value="دهم">دهم</option>
              <option value="یازدهم">یازدهم</option>
              <option value="دوازدهم">دوازدهم</option>
            </select>
          </div>

          <div>
            <label className="block text-label-md text-on-surface-variant mb-1.5" htmlFor="q-type">
              نوع سؤال
            </label>
            <select
              id="q-type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            >
              <option value="">همه انواع</option>
              <option value="تستی چهارگزینه‌ای">تستی چهارگزینه‌ای</option>
              <option value="جای خالی">جای خالی</option>
              <option value="صحیح و غلط">صحیح و غلط</option>
            </select>
          </div>

          <div>
            <label className="block text-label-md text-on-surface-variant mb-1.5" htmlFor="q-diff">
              سطح دشواری
            </label>
            <select
              id="q-diff"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
            >
              <option value="">همه سطوح</option>
              <option value="آسان">آسان</option>
              <option value="متوسط">متوسط</option>
              <option value="سخت">سخت</option>
            </select>
          </div>
        </div>
      </section>

      {/* Question Cards List */}
      <section aria-label="لیست سؤالات" className="space-y-4">
        {filteredQuestions.map((q) => (
          <article
            key={q.id}
            className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm hover:border-primary-fixed-dim transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-1 rounded-full text-label-sm ${getTypeBadgeStyle(q.type)}`}>
                  {q.type}
                </span>
                <span className={`px-2.5 py-1 rounded-full text-label-sm ${getDiffBadgeStyle(q.difficulty)}`}>
                  {q.difficulty}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant text-label-sm">
                  {q.subject} • پایه {q.grade}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="ویرایش سؤال"
                  onClick={() => openEditModal(q)}
                  className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">edit</span>
                </button>
                <button
                  type="button"
                  aria-label="حذف سؤال"
                  onClick={() => deleteQuestion(q.id)}
                  className="p-2 rounded-lg text-on-surface-variant hover:bg-error-container hover:text-on-error-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">delete</span>
                </button>
              </div>
            </div>

            <p className="text-body-lg text-on-surface leading-relaxed">{q.text}</p>

            {q.options && q.options.length > 0 ? (
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 text-body-sm text-on-surface-variant">
                {q.options.map((opt) => {
                  const isRight = opt === q.correctAnswer;
                  return (
                    <div
                      key={opt}
                      className={`px-3 py-1.5 rounded-lg border ${
                        isRight
                          ? 'bg-primary-fixed/50 border-primary/30 text-on-primary-fixed font-medium'
                          : 'bg-surface-container-low border-outline-variant/50'
                      }`}
                    >
                      {opt}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-fixed/40 border border-primary/20 text-body-sm text-on-primary-fixed">
                <span>پاسخ صحیح:</span>
                <strong>{q.correctAnswer}</strong>
              </div>
            )}
          </article>
        ))}

        {filteredQuestions.length === 0 && (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-10 text-center">
            <span className="material-symbols-outlined text-outline text-[40px] mb-2">search_off</span>
            <div className="text-title-md text-on-surface">سؤالی با این مشخصات یافت نشد</div>
            <p className="text-body-md text-on-surface-variant mt-1">
              لطفاً فیلترهای جستجو را تغییر دهید یا سؤال جدیدی اضافه کنید.
            </p>
          </div>
        )}
      </section>

      {/* Pagination Footer */}
      <nav aria-label="صفحه‌بندی" className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <div className="text-body-sm text-on-surface-variant tabular-nums">
          نمایش {formatPersianNumber(filteredQuestions.length)} از {formatPersianNumber(questions.length)} سؤال فعال
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled
            aria-label="صفحه قبل"
            className="w-9 h-9 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant flex items-center justify-center disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_right</span>
          </button>
          <button
            type="button"
            className="w-9 h-9 rounded-lg bg-primary-container text-on-primary text-label-lg tabular-nums flex items-center justify-center shadow-sm"
          >
            ۱
          </button>
          <button
            type="button"
            disabled
            aria-label="صفحه بعد"
            className="w-9 h-9 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant flex items-center justify-center disabled:opacity-40"
          >
            <span className="material-symbols-outlined text-[20px]">chevron_left</span>
          </button>
        </div>
      </nav>

      {/* Create / Edit Question Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/45 backdrop-blur-xs p-4">
          <form
            onSubmit={handleSave}
            className="bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-outline-variant/60 pb-3">
              <h3 className="text-title-lg text-on-surface">
                {editingQuestion ? 'ویرایش سؤال' : 'افزودن سؤال جدید به بانک سؤالات'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-low"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-label-md text-on-surface-variant mb-1.5">متن سؤال</label>
                <textarea
                  rows={3}
                  required
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="صورت سؤال را وارد کنید..."
                  className="w-full p-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container"
                />
              </div>

              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">درس</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="ریاضی">ریاضی</option>
                  <option value="فیزیک">فیزیک</option>
                  <option value="شیمی">شیمی</option>
                  <option value="ادبیات فارسی">ادبیات فارسی</option>
                  <option value="زبان انگلیسی">زبان انگلیسی</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">پایه تحصیلی</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="دهم">دهم</option>
                  <option value="یازدهم">یازدهم</option>
                  <option value="دوازدهم">دوازدهم</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">نوع سؤال</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as QuestionType)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="تستی چهارگزینه‌ای">تستی چهارگزینه‌ای</option>
                  <option value="جای خالی">جای خالی</option>
                  <option value="صحیح و غلط">صحیح و غلط</option>
                </select>
              </div>

              <div>
                <label className="block text-label-md text-on-surface-variant mb-1.5">سطح دشواری</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md text-on-surface"
                >
                  <option value="آسان">آسان</option>
                  <option value="متوسط">متوسط</option>
                  <option value="سخت">سخت</option>
                </select>
              </div>

              {type === 'تستی چهارگزینه‌ای' && (
                <>
                  <div>
                    <label className="block text-label-md text-on-surface-variant mb-1">گزینه الف</label>
                    <input
                      type="text"
                      value={optA}
                      onChange={(e) => setOptA(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md text-on-surface-variant mb-1">گزینه ب</label>
                    <input
                      type="text"
                      value={optB}
                      onChange={(e) => setOptB(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md text-on-surface-variant mb-1">گزینه ج</label>
                    <input
                      type="text"
                      value={optC}
                      onChange={(e) => setOptC(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-label-md text-on-surface-variant mb-1">گزینه د</label>
                    <input
                      type="text"
                      value={optD}
                      onChange={(e) => setOptD(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-label-md text-on-surface-variant mb-1">گزینه صحیح</label>
                    <select
                      value={correctAnswer}
                      onChange={(e) => setCorrectAnswer(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md"
                    >
                      {[optA, optB, optC, optD].filter(Boolean).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {type === 'صحیح و غلط' && (
                <div className="sm:col-span-2">
                  <label className="block text-label-md text-on-surface-variant mb-1">پاسخ صحیح</label>
                  <select
                    value={correctAnswer === 'غلط' ? 'غلط' : 'صحیح'}
                    onChange={(e) => setCorrectAnswer(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md"
                  >
                    <option value="صحیح">صحیح</option>
                    <option value="غلط">غلط</option>
                  </select>
                </div>
              )}

              {type === 'جای خالی' && (
                <div className="sm:col-span-2">
                  <label className="block text-label-md text-on-surface-variant mb-1">کلمه یا عبارت صحیح</label>
                  <input
                    type="text"
                    required
                    value={correctAnswer}
                    onChange={(e) => setCorrectAnswer(e.target.value)}
                    placeholder="پاسخ دقیق جای خالی"
                    className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-md"
                  />
                </div>
              )}

              <div className="sm:col-span-2">
                <label className="block text-label-md text-on-surface-variant mb-1">پاسخ تشریحی (اختیاری)</label>
                <input
                  type="text"
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="توضیح آموزشی برای نمایش در کارنامه تحلیلی"
                  className="w-full h-10 px-3 rounded-lg border border-outline-variant bg-surface-container-lowest text-body-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-outline-variant/60">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg border border-outline-variant text-on-surface hover:bg-surface-container-low text-label-lg"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary text-label-lg"
              >
                {editingQuestion ? 'ذخیره تغییرات' : 'افزودن به بانک سؤالات'}
              </button>
            </div>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
};
