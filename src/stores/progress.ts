import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { ActivityEntry } from '@/types'
import { availableLessons, lessonById } from '@/data/lessons'
import { modules } from '@/data/modules'
import { packages } from '@/data/packages'
import { moduleById } from '@/data/modules'

const KEY = 'lea:progress:v1'

interface QuizResult { score: number; total: number; at: number }
interface State {
  completed: string[]
  bookmarks: string[]
  notes: Record<string, string>
  quizzes: Record<string, QuizResult>
  challenges: string[]
  packagesRead: string[]
  projectsOpened: string[]
  diagramsViewed: string[]
  recent: string[]
  activity: ActivityEntry[]
  activeDays: string[]
  lastLesson: string | null
  earnedBadges: string[]
}
const empty = (): State => ({ completed: [], bookmarks: [], notes: {}, quizzes: {}, challenges: [], packagesRead: [], projectsOpened: [], diagramsViewed: [], recent: [], activity: [], activeDays: [], lastLesson: null, earnedBadges: [] })

function load(): State {
  try { const raw = localStorage.getItem(KEY); return raw ? { ...empty(), ...JSON.parse(raw) } : empty() } catch { return empty() }
}
const localDay = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export function streakOf(days: string[]): number {
  const set = new Set(days); let n = 0; const d = new Date()
  if (!set.has(localDay(d))) d.setDate(d.getDate() - 1)
  while (set.has(localDay(d))) { n++; d.setDate(d.getDate() - 1) }
  return n
}

export interface BadgeDef { id: string; title: string; desc: string; icon: string; test: (s: State) => boolean }
const moduleDone = (s: State, id: string) => moduleById[id].lessons.filter(l => lessonById[l]?.content).every(l => s.completed.includes(l))
export const badgeDefs: BadgeDef[] = [
  { id: 'first', title: 'أول خطوة', desc: 'أكمل أول درس', icon: 'Footprints', test: s => s.completed.length >= 1 },
  { id: 'php', title: 'أساس متين', desc: 'أكمل الدروس المتاحة في وحدة PHP', icon: 'FileCode2', test: s => moduleDone(s, 'php') },
  { id: 'eloquent', title: 'سيد Eloquent', desc: 'أكمل الدروس المتاحة في وحدة قواعد البيانات', icon: 'Database', test: s => moduleDone(s, 'eloquent') },
  { id: 'livewire', title: 'Livewire Pro', desc: 'أكمل الدروس المتاحة في وحدة Livewire', icon: 'Zap', test: s => moduleDone(s, 'livewire') },
  { id: 'ten', title: 'مثابر', desc: 'أكمل 10 دروس', icon: 'BookOpen', test: s => s.completed.length >= 10 },
  { id: 'ace', title: 'إجابة كاملة', desc: '100% في أي اختبار', icon: 'Target', test: s => Object.values(s.quizzes).some(q => q.total > 0 && q.score === q.total) },
  { id: 'coder', title: 'مبرمج عملي', desc: 'حل 3 تحديات برمجية', icon: 'Code2', test: s => s.challenges.length >= 3 },
  { id: 'packages', title: 'مستكشف الحزم', desc: 'اقرأ 5 حزم', icon: 'Package', test: s => s.packagesRead.length >= 5 },
  { id: 'streak', title: 'استمرارية', desc: '3 أيام متتالية', icon: 'Flame', test: s => streakOf(s.activeDays) >= 3 },
]

export const useProgress = defineStore('progress', () => {
  const s = ref<State>(load())
  watch(s, v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* storage unavailable */ } }, { deep: true })

  const newBadge = ref<BadgeDef | null>(null)
  function touch() { const t = localDay(); if (!s.value.activeDays.includes(t)) s.value.activeDays.push(t) }
  function checkBadges() {
    for (const b of badgeDefs) if (!s.value.earnedBadges.includes(b.id) && b.test(s.value)) {
      s.value.earnedBadges.push(b.id)
      s.value.activity.unshift({ at: Date.now(), type: 'badge', label: `وسام جديد: ${b.title}` })
      newBadge.value = b
    }
  }
  function log(e: Omit<ActivityEntry, 'at'>) { touch(); s.value.activity.unshift({ ...e, at: Date.now() }); s.value.activity = s.value.activity.slice(0, 80); checkBadges() }
  const addUnique = (arr: string[], v: string) => { if (!arr.includes(v)) { arr.push(v); return true } return false }

  function openLesson(id: string) {
    touch(); s.value.lastLesson = id
    s.value.recent = [id, ...s.value.recent.filter(x => x !== id)].slice(0, 8)
  }
  function completeLesson(id: string) { if (addUnique(s.value.completed, id)) log({ type: 'lesson', label: `أكملت: ${lessonById[id]?.titleAr ?? id}`, link: `/lessons/${id}` }) }
  function uncompleteLesson(id: string) { s.value.completed = s.value.completed.filter(x => x !== id) }
  function toggleBookmark(id: string) { const b = s.value.bookmarks; s.value.bookmarks = b.includes(id) ? b.filter(x => x !== id) : [...b, id] }
  function setNote(id: string, text: string) { if (text.trim()) s.value.notes[id] = text; else delete s.value.notes[id] }
  function recordQuiz(key: string, label: string, score: number, total: number) {
    const prev = s.value.quizzes[key]
    s.value.quizzes[key] = { score: Math.max(score, prev?.score ?? 0), total, at: Date.now() }
    log({ type: 'quiz', label: `اختبار ${label}: ${score}/${total}` })
  }
  function solveChallenge(id: string, title: string) { if (addUnique(s.value.challenges, id)) log({ type: 'challenge', label: `حللت تحدي: ${title}`, link: `/playground/${id}` }) }
  function readPackage(id: string, name: string) { if (addUnique(s.value.packagesRead, id)) log({ type: 'package', label: `قرأت حزمة: ${name}`, link: `/packages/${id}` }); else touch() }
  function openProject(id: string, name: string) { if (addUnique(s.value.projectsOpened, id)) log({ type: 'project', label: `فتحت مشروع: ${name}`, link: `/projects/${id}` }); else touch() }
  function viewDiagram(id: string) { if (addUnique(s.value.diagramsViewed, id)) touch() }
  function reset() { s.value = empty() }

  const totalAvailable = computed(() => availableLessons.length)
  const completedCount = computed(() => s.value.completed.filter(id => lessonById[id]?.content).length)
  const percent = computed(() => totalAvailable.value ? Math.round(completedCount.value / totalAvailable.value * 100) : 0)
  const streak = computed(() => streakOf(s.value.activeDays))
  const isDone = (id: string) => s.value.completed.includes(id)
  const moduleProgress = (id: string) => {
    const avail = moduleById[id].lessons.filter(l => lessonById[l]?.content)
    const done = avail.filter(l => s.value.completed.includes(l)).length
    return { done, total: avail.length, percent: avail.length ? Math.round(done / avail.length * 100) : 0 }
  }
  const nextLesson = computed(() => availableLessons.find(l => !s.value.completed.includes(l.id)) ?? null)
  const packagePercent = computed(() => Math.round(s.value.packagesRead.filter(id => packages.some(p => p.id === id)).length / packages.length * 100))
  const points = computed(() => completedCount.value * 10 + s.value.challenges.length * 15
    + Object.values(s.value.quizzes).reduce((n, q) => n + Math.round(q.score / Math.max(q.total, 1) * 10), 0))
  const skill = computed(() => {
    const p = points.value
    if (p >= 500) return { label: 'Senior', ar: 'متقدم جدًا', next: null as number | null, p }
    if (p >= 250) return { label: 'Mid-level', ar: 'متوسط متقدم', next: 500, p }
    if (p >= 100) return { label: 'Junior', ar: 'مبتدئ متمكن', next: 250, p }
    return { label: 'Beginner', ar: 'مبتدئ', next: 100, p }
  })
  const weekly = computed(() => {
    const names = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']
    return Array.from({ length: 7 }, (_, k) => {
      const d = new Date(); d.setDate(d.getDate() - (6 - k)); const key = localDay(d)
      return { day: key, label: names[d.getDay()], count: s.value.activity.filter(a => localDay(new Date(a.at)) === key).length }
    })
  })
  const currentModule = computed(() => (nextLesson.value ? moduleById[nextLesson.value.module] : modules[modules.length - 1]))

  return { s, newBadge, openLesson, completeLesson, uncompleteLesson, toggleBookmark, setNote, recordQuiz, solveChallenge, readPackage, openProject, viewDiagram, reset,
    totalAvailable, completedCount, percent, streak, isDone, moduleProgress, nextLesson, packagePercent, skill, weekly, currentModule }
})
