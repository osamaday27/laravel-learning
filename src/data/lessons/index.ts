import type { Lesson, LessonContent } from '@/types'
import { lessonMetas } from '@/data/modules'
import { livewire } from './livewire'
import { fundamentals } from './fundamentals'
import { eloquent } from './eloquent'
import { phpAuthValidation } from './php-auth-validation'
import { advanced } from './advanced'

const contentById: Record<string, LessonContent> = { ...livewire, ...fundamentals, ...eloquent, ...phpAuthValidation, ...advanced }

export const lessons: Lesson[] = lessonMetas.map(m => ({ ...m, content: contentById[m.id] }))
export const lessonById = Object.fromEntries(lessons.map(l => [l.id, l])) as Record<string, Lesson>
export const availableLessons = lessons.filter(l => l.content)
export const isAvailable = (id: string) => !!contentById[id]
export const orphanContent = Object.keys(contentById).filter(id => !lessonMetas.some(m => m.id === id))
