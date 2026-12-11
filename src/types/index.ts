export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface QuizQuestion {
  id: string
  type: 'mcq' | 'tf' | 'scenario' | 'code'
  question: string
  /** optional code snippet shown with the question */
  code?: string
  options: string[]
  answer: number
  /** detailed explanation of the correct answer */
  explanation: string
  /** explanation for specific wrong options */
  whyWrong?: Record<number, string>
}

/** One annotated source file inside a lesson */
export interface CodeFile {
  /** e.g. app/Http/Controllers/PostController.php */
  path: string
  lang: 'php' | 'blade' | 'bash' | 'js' | 'json' | 'env' | 'sql' | 'html' | 'text'
  /** class / file responsibility */
  responsibility?: string
  code: string
  /** line-by-line notes; `lines` is "3" or "5-8" (1-based) */
  notes?: { lines: string; text: string }[]
}

export interface VersionNote {
  /** e.g. "Livewire 4" */
  version: string
  text: string
  code?: string
}

export interface Exercise {
  task: string
  steps?: string[]
  hint?: string
  solution?: CodeFile
  /** optional playground challenge id */
  challenge?: string
}

/**
 * Lesson content follows the academy's 13-step methodology:
 * 1 what · 2 why · 3 problem · 4 internals · 5 where it fits · 6 real-world
 * 7 code · 8 line-by-line · 9 mistakes · 10 security · 11 performance · 12 exercise · 13 quiz
 */
export interface LessonContent {
  what: string[]
  why: string[]
  problem: string[]
  internals: string[]
  whereFits: string
  realWorld: string
  terms?: { en: string; ar: string }[]
  diagram?: string
  /** interactive diagram id from data/diagrams */
  interactiveDiagram?: string
  code: CodeFile[]
  /** execution flow in order */
  flow: string[]
  expected?: string
  mistakes: { wrong: string; fix: string }[]
  security: string[]
  performance: string[]
  exercise: Exercise
  quiz: QuizQuestion[]
  versionNotes?: VersionNote[]
}

export interface LessonMeta {
  id: string
  module: string
  title: string
  titleAr: string
  difficulty: Difficulty
  minutes: number
  related: string[]
}

export interface Lesson extends LessonMeta { content?: LessonContent }

export interface Module {
  id: string
  number: string
  title: string
  titleAr: string
  description: string
  icon: string
  lessons: string[]
  /** practical project for this module, shown on the roadmap */
  project?: { title: string; link?: string }
}

export interface ActivityEntry {
  at: number
  type: 'lesson' | 'quiz' | 'challenge' | 'package' | 'project' | 'diagram' | 'badge'
  label: string
  link?: string
}
