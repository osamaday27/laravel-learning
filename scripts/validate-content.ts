/* Content integrity checks. Run: npm run validate */
import { lessons, orphanContent } from '@/data/lessons'
import { packages } from '@/data/packages'
import { projects } from '@/data/projects'
import { challenges } from '@/data/challenges'
import { diagrams } from '@/data/diagrams'
import { parseLines } from '@/utils/highlight'
import type { CodeFile, QuizQuestion } from '@/types'

const errors: string[] = []
const checkFile = (where: string, f: CodeFile) => {
  const n = f.code.split('\n').length
  for (const note of f.notes ?? []) {
    const ls = parseLines(note.lines)
    if (ls.some(l => !Number.isInteger(l) || l < 1 || l > n)) errors.push(`${where} ${f.path}: note L${note.lines} outside 1..${n}`)
  }
}
const checkQuiz = (where: string, q: QuizQuestion) => {
  if (q.answer < 0 || q.answer >= q.options.length) errors.push(`${where} ${q.id}: answer index out of range`)
  if (!q.explanation || q.explanation.length < 20) errors.push(`${where} ${q.id}: explanation too short`)
}

let files = 0, questions = 0
for (const l of lessons) {
  const c = l.content; if (!c) continue
  for (const f of c.code) { checkFile(`lesson ${l.id}`, f); files++ }
  if (c.exercise.solution) checkFile(`lesson ${l.id} solution`, c.exercise.solution)
  for (const q of c.quiz) { checkQuiz(`lesson ${l.id}`, q); questions++ }
  if (c.exercise.challenge && !challenges.some(ch => ch.id === c.exercise.challenge)) errors.push(`lesson ${l.id}: unknown challenge ${c.exercise.challenge}`)
  if (c.interactiveDiagram && !diagrams.some(d => d.id === c.interactiveDiagram)) errors.push(`lesson ${l.id}: unknown diagram ${c.interactiveDiagram}`)
  for (const r of l.related) if (!lessons.some(x => x.id === r)) errors.push(`lesson ${l.id}: unknown related ${r}`)
}
for (const p of packages) for (const f of p.code) { checkFile(`package ${p.id}`, f); files++ }
for (const p of projects) { for (const s of p.implementation) for (const f of s.files ?? []) { checkFile(`project ${p.id}`, f); files++ } checkFile(`project ${p.id} test`, p.testing) }
for (const d of diagrams) {
  const ids = new Set(d.nodes.map(n => n.id))
  for (const [a, b] of d.edges) if (!ids.has(a) || !ids.has(b)) errors.push(`diagram ${d.id}: bad edge ${a}->${b}`)
  for (const s of d.steps) if (!ids.has(s.node)) errors.push(`diagram ${d.id}: bad step node ${s.node}`)
}
for (const ch of challenges) {
  const pass = (code: string) => ch.checks.every(c => new RegExp(c.pattern, c.flags ?? 'm').test(code) === c.mustMatch)
  if (pass(ch.starter)) errors.push(`challenge ${ch.id}: starter already passes all checks`)
  if (!pass(ch.solution)) {
    const failing = ch.checks.filter(c => new RegExp(c.pattern, c.flags ?? 'm').test(ch.solution) !== c.mustMatch).map(c => c.message)
    errors.push(`challenge ${ch.id}: solution fails -> ${failing.join(' | ')}`)
  }
  const n = ch.solution.split('\n').length
  for (const ln of ch.lineNotes) if (ln.line < 1 || ln.line > n) errors.push(`challenge ${ch.id}: line note ${ln.line} > ${n}`)
}
if (orphanContent.length) errors.push(`content without curriculum entry: ${orphanContent.join(', ')}`)

console.log(`lessons with content: ${lessons.filter(l => l.content).length}/${lessons.length}, code files: ${files}, lesson questions: ${questions}, packages: ${packages.length}, projects: ${projects.length}, challenges: ${challenges.length}, diagrams: ${diagrams.length}`)
if (errors.length) { console.error(`\n${errors.length} problem(s):\n- ` + errors.join('\n- ')); process.exit(1) }
console.log('All content checks passed.')
