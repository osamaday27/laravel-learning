import type { QuizQuestion } from '@/types'
import { lessons } from '@/data/lessons'
import { modules } from '@/data/modules'

export interface TaggedQuestion extends QuizQuestion { key: string; lessonId: string; lessonTitle: string }

export function moduleQuestions(moduleId: string): TaggedQuestion[] {
  return lessons.filter(l => l.module === moduleId && l.content)
    .flatMap(l => l.content!.quiz.map(q => ({ ...q, key: `${l.id}:${q.id}`, lessonId: l.id, lessonTitle: l.titleAr })))
}
export const quizModules = modules.filter(m => moduleQuestions(m.id).length > 0)

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** Final exam: balanced across modules, then shuffled */
export function finalQuestions(count = 25): TaggedQuestion[] {
  const pools = quizModules.map(m => shuffle(moduleQuestions(m.id)))
  const total = pools.reduce((n, p) => n + p.length, 0)
  const out: TaggedQuestion[] = []
  let i = 0
  while (out.length < Math.min(count, total)) { const q = pools[i % pools.length].shift(); if (q) out.push(q); i++ }
  return shuffle(out)
}

export const typeLabel: Record<string, string> = { mcq: 'اختيار من متعدد', tf: 'صح / خطأ', scenario: 'سيناريو عملي', code: 'قراءة كود' }
