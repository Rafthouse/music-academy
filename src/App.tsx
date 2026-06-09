import React, { useEffect, useState } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  Brain,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Equal,
  Headphones,
  Layers3,
  MessageCircle,
  Moon,
  Music2,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const modules = [
  {
    title: 'Діагностика слуху',
    desc: 'Короткий стартовий тест, який визначає рівень і підбирає маршрут навчання.',
    icon: Brain,
    tag: 'Core',
  },
  {
    title: 'Frequency Trainer',
    desc: 'Завдання на частоти, проблемні області та точність розпізнавання спектра.',
    icon: Waves,
    tag: 'Ear training',
  },
  {
    title: 'EQ / Compression',
    desc: 'Тренажери на еквалізацію, динаміку, атаку та реліз.',
    icon: Equal,
    tag: 'Mix tools',
  },
  {
    title: 'Stereo / Space',
    desc: 'Панорама, ширина, реверберація, відстань і простір у міксі.',
    icon: Layers3,
    tag: 'Spatial',
  },
  {
    title: 'Курси та програми',
    desc: 'Окремі освітні модулі, які можна розширювати без зміни каркасу.',
    icon: Sparkles,
    tag: 'Courses',
  },
  {
    title: 'Mix Doctor',
    desc: 'Завантаження треку для розбору, консультації або покращення звучання.',
    icon: Cpu,
    tag: 'Service',
  },
]

const stats = [
  { label: 'Почни з тесту', value: '5 хв' },
  { label: 'Основні модулі', value: '6+' },
  { label: 'Формати', value: 'Курс + сервіс' },
  { label: 'Канал звʼязку', value: 'Telegram' },
]

const exercises = [
  'Frequency recognition',
  'EQ detection',
  'Compression hearing',
  'Stereo placement',
  'Interval training',
  'Track review',
]

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-black/70 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/60">
      {children}
    </span>
  )
}

function EmptyModuleCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
      <CardContent className="flex flex-col items-center gap-3 py-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/5 text-black/40 dark:bg-white/5 dark:text-white/30">
          <Sparkles className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold text-black/60 dark:text-white/60">{title}</h3>
        <p className="text-sm text-black/55 dark:text-white/55">{subtitle}</p>
        <ChevronRight className="mt-2 h-5 w-5 text-black/20 transition-all group-hover:translate-x-1 dark:text-white/20" />
      </CardContent>
    </Card>
  )
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true)

  // Reflect the dark-mode state as a real `.dark` class on <html> so that
  // every `dark:` Tailwind variant (the @custom-variant in index.css) resolves.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <MotionConfig reducedMotion="user">
    <div
      className="min-h-screen antialiased transition-colors duration-500 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,1)_0%,_rgba(245,245,247,1)_48%,_rgba(235,235,240,1)_100%)] text-black dark:bg-none dark:bg-[#0b0b0d] dark:text-white"
    >
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl dark:border-white/[0.06] dark:bg-[#0b0b0d]/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-black/60 dark:text-white/60" />
            <span className="text-sm font-semibold tracking-tight text-black/80 dark:text-white/80">
              EarTrainer
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`
                flex h-10 w-10 items-center justify-center
                rounded-full
                transition-all
                duration-300
                hover:scale-105
                ${
                  darkMode
                    ? 'bg-white/10 text-white hover:bg-white/15'
                    : 'bg-black/5 text-black hover:bg-black/10'
                }
              `}
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <Button variant="ghost" size="icon" aria-label="Помічник">
              <Bot className="h-4 w-4" />
            </Button>
            <Button size="default">
              Пройти тест <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Pill>🎧 Аудіошкола в Telegram</Pill>
          <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Розвивай слух
            <br />
            <span className="text-black/55 dark:text-white/55">свідомо</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-black/50 dark:text-white/50">
            Інтерактивна школа аудіотренування прямо в Telegram. Тести, частоти, EQ, компресія,
            стерео — без встановлення софту.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg">
              Почати тренування <ArrowRight className="ml-1.5 h-5 w-5" />
            </Button>
            <Button variant="ghost" size="lg">
              Дізнатись більше
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-4xl px-6 pb-16">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s, i) => (
            <Card key={i}>
              <CardContent className="flex flex-col items-center gap-1 py-6 text-center">
                <span className="text-2xl font-bold tracking-tight">{s.value}</span>
                <span className="text-xs text-black/50 dark:text-white/50">{s.label}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight">Модулі</h2>
          <Button variant="ghost" size="sm">
            Усі модулі <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => {
            const Icon = m.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                viewport={{ once: true }}
              >
                <Card className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
                  <CardContent className="flex flex-col gap-4">
                    <div className="flex items-start justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 dark:bg-white/5">
                        <Icon className="h-5 w-5 text-black/60 dark:text-white/60" />
                      </div>
                      <Pill>{m.tag}</Pill>
                    </div>
                    <div>
                      <h3 className="font-semibold">{m.title}</h3>
                      <p className="mt-1 text-sm text-black/50 dark:text-white/50">{m.desc}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-medium text-black/40 dark:text-white/40">
                      Почати <ArrowRight className="h-3 w-3" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Exercises list */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Card>
          <CardContent className="p-8">
            <div className="mb-6 flex items-center gap-3">
              <Music2 className="h-5 w-5 text-black/40 dark:text-white/40" />
              <h2 className="text-xl font-bold tracking-tight">Вправи</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {exercises.map((e, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-xl border border-black/5 bg-white/50 px-4 py-3 transition-colors hover:bg-white/80 dark:border-white/[0.06] dark:bg-white/[0.02] dark:hover:bg-white/[0.05]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-black/30 dark:text-white/30" />
                  <span className="text-sm">{e}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Telegram CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <Card className="bg-gradient-to-br from-black/[0.03] to-black/[0.01] dark:from-white/[0.04] dark:to-white/[0.01]">
          <CardContent className="flex flex-col items-center gap-6 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0088cc]/10">
              <MessageCircle className="h-6 w-6 text-[#0088cc]" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Telegram-бот</h2>
              <p className="mt-2 max-w-md text-sm text-black/50 dark:text-white/50">
                Весь функціонал доступний прямо в Telegram. Жодних встановлень — відкрив і
                тренуєшся.
              </p>
            </div>
            <Button size="lg" className="bg-[#0088cc] text-white hover:bg-[#0088cc]/90">
              Відкрити в Telegram <ArrowRight className="ml-1.5 h-5 w-5" />
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Empty future modules */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Скоро</h2>
          <p className="text-sm text-black/50 dark:text-white/50">Нові освітні модулі в розробці</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <EmptyModuleCard
            title="Синтезатор"
            subtitle="Основи синтезу та sound design"
          />
          <EmptyModuleCard
            title="Мікшування"
            subtitle="Повний цикл зведення треку"
          />
          <EmptyModuleCard
            title="Майстеринг"
            subtitle="Фінальна обробка та гучність"
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-black to-black/80 p-12 text-center text-white dark:from-white dark:to-white/80 dark:text-black">
          <h2 className="text-3xl font-bold tracking-tight">Готовий почати?</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-white/60 dark:text-black/60">
            5 хвилин — і ти дізнаєшся свій рівень аудіосприйняття.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-white/90 dark:bg-black dark:text-white dark:hover:bg-black/90"
            >
              Пройти діагностику <ArrowRight className="ml-1.5 h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              className="border-transparent bg-transparent text-white/70 hover:bg-white/10 hover:text-white dark:border-transparent dark:bg-transparent dark:text-black/70 dark:hover:bg-black/10 dark:hover:text-black"
            >
              Детальніше
            </Button>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-black/5 py-8 text-center text-xs text-black/30 dark:border-white/[0.06] dark:text-white/30">
        EarTrainer — аудіошкола © {new Date().getFullYear()}
      </footer>
    </div>
    </MotionConfig>
  )
}
