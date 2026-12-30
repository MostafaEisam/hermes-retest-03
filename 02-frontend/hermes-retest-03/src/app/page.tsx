'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle, Flame, Plus, BarChart2, Globe, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

interface Habit {
  id: string;
  title: string;
  frequency: 'daily' | 'weekly';
  category: string;
  streak: number;
  completed: boolean;
}

export default function LandingPage() {
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [habits, setHabits] = useState<Habit[]>([
    { id: '1', title: lang === 'en' ? 'Morning Meditation' : 'التأمل الصباحي', frequency: 'daily', category: lang === 'en' ? 'Mind' : 'الذهن', streak: 12, completed: true },
    { id: '2', title: lang === 'en' ? 'Read 20 pages' : 'قراءة 20 صفحة', frequency: 'daily', category: lang === 'en' ? 'Growth' : 'التطور', streak: 5, completed: false },
    { id: '3', title: lang === 'en' ? 'Workout session' : 'جلسة تمارين رياضية', frequency: 'weekly', category: lang === 'en' ? 'Health' : 'الصحة', streak: 3, completed: true },
  ]);
  const [newTitle, setNewTitle] = useState('');

  const t = {
    en: {
      brand: 'HabitPal',
      tagline: 'Build Better Habits, Transform Your Life',
      subtext: 'The bilingual habit tracking companion designed for consistency, growth, and lasting impact.',
      getStarted: 'Get Started Free',
      featuresTitle: 'Why Choose HabitPal?',
      f1Title: 'Smart Daily Check-ins',
      f1Desc: 'Track streaks and build momentum with effortless tap-to-complete interactions.',
      f2Title: 'Bilingual Support (Ar/En)',
      f2Desc: 'First-class Arabic RTL layout and English LTR experience built natively.',
      f3Title: 'Analytics & Progress',
      f3Desc: 'Visualize your weekly consistency and habit completion rates with clean charts.',
      previewTitle: 'Interactive Habit Simulator',
      previewSub: 'Test drive your future habits right here.',
      addPlaceholder: 'Add a new habit...',
      addBtn: 'Add Habit',
      streakLabel: 'day streak',
      footer: '© 2026 HabitPal (hermes-retest-03). All rights reserved.',
      apiDocs: 'API Contract v1 & Supabase Integration Ready',
    },
    ar: {
      brand: 'حيبت بال (HabitPal)',
      tagline: 'ابنِ عادات أفضل، وحوّل حياتك',
      subtext: 'رفيق تتبع العادات ثنائي اللغة المصمم للاستمرارية والنمو والتأثير المستدام.',
      getStarted: 'ابدأ مجاناً',
      featuresTitle: 'لماذا تختار HabitPal؟',
      f1Title: 'تسجيل يومي ذكي',
      f1Desc: 'تتبع السلاسل وابنِ الزخم بتفاعلات سهلة بنقرة واحدة.',
      f2Title: 'دعم ثنائي اللغة (عربي/إنجليزي)',
      f2Desc: 'دعم كامل لتخطيط الاتجاه من اليمين إلى اليسار (RTL) وتجربة إنجليزية أصلية.',
      f3Title: 'التحليلات والتقدم',
      f3Desc: 'تصور استمراريتك الأسبوعية ومعدلات إنجاز العادات برسوم بيانية نظيفة.',
      previewTitle: 'محاكي العادات التفاعلي',
      previewSub: 'جرب عاداتك المستقبلية هنا مباشرة.',
      addPlaceholder: 'أضف عادة جديدة...',
      addBtn: 'إضافة عادة',
      streakLabel: 'أيام متتالية',
      footer: '© 2026 HabitPal (hermes-retest-03). جميع الحقوق محفوظة.',
      apiDocs: 'جاهز لـ عقد API الإصدار 1 وتكامل Supabase',
    },
  }[lang];

  const toggleHabit = (id: string) => {
    setHabits(habits.map(h => h.id === id ? { ...h, completed: !h.completed, streak: !h.completed ? h.streak + 1 : h.streak - 1 } : h));
  };

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newH: Habit = {
      id: Date.now().toString(),
      title: newTitle,
      frequency: 'daily',
      category: lang === 'en' ? 'General' : 'عام',
      streak: 1,
      completed: false,
    };
    setHabits([newH, ...habits]);
    setNewTitle('');
  };

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <header className="border-b bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-md">
              HP
            </div>
            <span className="font-bold text-xl tracking-tight">{t.brand}</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-100 transition"
            >
              <Globe className="w-4 h-4 text-emerald-600" />
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <a
              href="#simulator"
              className="hidden sm:inline-flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow hover:bg-emerald-700 transition"
            >
              {t.getStarted} <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden py-20 px-6 bg-gradient-to-b from-white to-slate-100 border-b">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
            <Zap className="w-3.5 h-3.5" />
            {t.apiDocs}
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {t.tagline}
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto">
            {t.subtext}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <a
              href="#simulator"
              className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-emerald-700 transition flex items-center gap-2"
            >
              {t.getStarted} <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 max-w-7xl mx-auto w-full">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12">{t.featuresTitle}</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">{t.f1Title}</h3>
            <p className="text-slate-600">{t.f1Desc}</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">{t.f2Title}</h3>
            <p className="text-slate-600">{t.f2Desc}</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <BarChart2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold">{t.f3Title}</h3>
            <p className="text-slate-600">{t.f3Desc}</p>
          </div>
        </div>
      </section>

      <section id="simulator" className="py-16 px-6 max-w-3xl mx-auto w-full">
        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">{t.previewTitle}</h2>
            <p className="text-slate-500 text-sm">{t.previewSub}</p>
          </div>

          <form onSubmit={addHabit} className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              placeholder={t.addPlaceholder}
              className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
            />
            <button
              type="submit"
              className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-emerald-700 transition flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> {t.addBtn}
            </button>
          </form>

          <div className="space-y-3">
            {habits.map(habit => (
              <div
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className={`flex items-center justify-between p-4 rounded-2xl border transition cursor-pointer ${
                  habit.completed ? 'bg-emerald-50/50 border-emerald-200' : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  {habit.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 fill-emerald-100" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-300" />
                  )}
                  <div>
                    <h4 className={`font-semibold ${habit.completed ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {habit.title}
                    </h4>
                    <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {habit.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-orange-500 text-sm font-medium">
                  <Flame className="w-4 h-4 fill-orange-100" />
                  <span>{habit.streak} {t.streakLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-auto border-t bg-white py-8 px-6 text-center text-sm text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>{t.footer}</span>
          </div>
          <div className="text-xs text-slate-400">
            Next.js 14 App Router • TypeScript • Tailwind CSS • Bilingual RTL/LTR
          </div>
        </div>
      </footer>
    </div>
  );
}
