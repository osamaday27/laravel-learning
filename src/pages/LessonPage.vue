<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Bookmark, BookmarkCheck, CheckCircle2, ArrowLeft, ArrowRight, AlertTriangle, ShieldAlert, Gauge, Dumbbell, Info, Code2, Workflow, NotebookPen, Link2 } from 'lucide-vue-next'
import { lessonById, availableLessons } from '@/data/lessons'
import { moduleById } from '@/data/modules'
import { diagramById } from '@/data/diagrams'
import { challengeById } from '@/data/challenges'
import { useProgress } from '@/stores/progress'
import CodeFileView from '@/components/lessons/CodeFileView.vue'
import MermaidDiagram from '@/components/diagrams/MermaidDiagram.vue'
import InteractiveDiagram from '@/components/diagrams/InteractiveDiagram.vue'
import QuizRunner from '@/components/quizzes/QuizRunner.vue'
import DifficultyChip from '@/components/ui/DifficultyChip.vue'
import NotFoundPage from './NotFoundPage.vue'

const route = useRoute()
const p = useProgress()
const id = computed(() => route.params.id as string)
const lesson = computed(() => lessonById[id.value])
const c = computed(() => lesson.value?.content)
const note = ref('')
const showSolution = ref(false)

watch(id, v => { if (lessonById[v]?.content) p.openLesson(v); note.value = p.s.notes[v] ?? ''; showSolution.value = false }, { immediate: true })
let t: number | undefined
watch(note, v => { clearTimeout(t); t = window.setTimeout(() => p.setNote(id.value, v), 400) })

const idx = computed(() => availableLessons.findIndex(l => l.id === id.value))
const prev = computed(() => availableLessons[idx.value - 1])
const next = computed(() => availableLessons[idx.value + 1])
const related = computed(() => (lesson.value?.related ?? []).map(r => lessonById[r]).filter(Boolean))

const toc = [
  ['s1', '1. ما هو؟'], ['s2', '2. لماذا نحتاجه؟'], ['s3', '3. ما المشكلة التي يحلها؟'], ['s4', '4. كيف يعمل داخليًا؟'],
  ['s5', '5. أين يقع في Laravel؟'], ['s6', '6. مثال من الواقع'], ['s7', '7–8. الكود والشرح سطرًا بسطر'], ['s9', '9. أخطاء شائعة'],
  ['s10', '10. اعتبارات الأمان'], ['s11', '11. اعتبارات الأداء'], ['s12', '12. تمرين عملي'], ['s13', '13. اختبر فهمك'],
] as const
function go(target: string) { document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
</script>

<template>
  <NotFoundPage v-if="!lesson || !c" />
  <div v-else class="grid xl:grid-cols-[minmax(0,1fr)_230px] gap-6">
    <article class="space-y-8 min-w-0">
      <header class="card p-6 !bg-deep">
        <div class="flex flex-wrap items-center gap-2 text-xs mb-2">
          <RouterLink :to="`/roadmap#${lesson.module}`" class="chip hover:text-accent">الوحدة {{ moduleById[lesson.module].number }}: {{ moduleById[lesson.module].titleAr }}</RouterLink>
          <DifficultyChip :level="lesson.difficulty" /><span class="chip">{{ lesson.minutes }} دقيقة</span>
        </div>
        <h1 class="text-2xl md:text-3xl font-bold">{{ lesson.titleAr }}</h1>
        <p class="text-muted text-sm mt-1 ltr text-right">{{ lesson.title }}</p>
        <div class="flex flex-wrap gap-2 mt-4">
          <button v-if="!p.isDone(lesson.id)" class="btn-primary" @click="p.completeLesson(lesson.id)"><CheckCircle2 :size="16" /> تحديد كمكتمل</button>
          <button v-else class="btn-ghost !border-ok !text-ok" @click="p.uncompleteLesson(lesson.id)"><CheckCircle2 :size="16" /> مكتمل</button>
          <button class="btn-ghost" :aria-pressed="p.s.bookmarks.includes(lesson.id)" @click="p.toggleBookmark(lesson.id)">
            <BookmarkCheck v-if="p.s.bookmarks.includes(lesson.id)" :size="16" class="text-accent" /><Bookmark v-else :size="16" />{{ p.s.bookmarks.includes(lesson.id) ? 'محفوظ' : 'حفظ' }}
          </button>
          <button class="btn-ghost" @click="go('s13')">انتقل للاختبار</button>
        </div>
      </header>

      <div v-for="v in c.versionNotes ?? []" :key="v.version" class="card p-4 !border-warn/50 flex gap-3">
        <Info :size="18" class="text-warn shrink-0 mt-1" />
        <div class="min-w-0"><b class="text-warn">الفرق في {{ v.version }}:</b> <span class="leading-relaxed">{{ v.text }}</span>
          <pre v-if="v.code" class="code mt-2 text-xs"><code>{{ v.code }}</code></pre></div>
      </div>

      <section id="s1" class="scroll-mt-20"><h2 class="h-section"><span class="text-accent font-mono">01</span> ما هو؟ <span class="text-xs text-muted font-normal">What is it?</span></h2>
        <div class="space-y-3 leading-loose text-[15px]"><p v-for="(x, i) in c.what" :key="i">{{ x }}</p></div>
        <div v-if="c.terms?.length" class="flex flex-wrap gap-2 mt-3"><span v-for="t in c.terms" :key="t.en" class="chip"><span class="term !bg-transparent !p-0">{{ t.en }}</span> {{ t.ar }}</span></div>
      </section>
      <section id="s2" class="scroll-mt-20"><h2 class="h-section"><span class="text-accent font-mono">02</span> لماذا نحتاجه؟</h2>
        <div class="space-y-3 leading-loose text-[15px]"><p v-for="(x, i) in c.why" :key="i">{{ x }}</p></div></section>
      <section id="s3" class="scroll-mt-20"><h2 class="h-section"><span class="text-accent font-mono">03</span> ما المشكلة التي يحلها؟</h2>
        <div class="card p-4 border-r-4 !border-r-bad/60 space-y-2 leading-loose"><p v-for="(x, i) in c.problem" :key="i">{{ x }}</p></div></section>
      <section id="s4" class="scroll-mt-20"><h2 class="h-section"><span class="text-accent font-mono">04</span> كيف يعمل داخليًا؟</h2>
        <ul class="space-y-3 leading-loose text-[15px]"><li v-for="(x, i) in c.internals" :key="i" class="flex gap-3"><span class="text-accent font-mono text-sm mt-1">▸</span><span>{{ x }}</span></li></ul>
        <div v-if="c.interactiveDiagram && diagramById[c.interactiveDiagram]" class="mt-4">
          <h3 class="font-semibold text-sm mb-2 flex items-center gap-2"><Workflow :size="16" class="text-accent" /> مخطط تفاعلي: {{ diagramById[c.interactiveDiagram].title }}</h3>
          <InteractiveDiagram :diagram="diagramById[c.interactiveDiagram]" />
        </div>
        <MermaidDiagram v-if="c.diagram" :code="c.diagram" class="mt-4" />
      </section>
      <section id="s5" class="scroll-mt-20"><h2 class="h-section"><span class="text-accent font-mono">05</span> أين يقع في Laravel؟</h2><p class="leading-loose">{{ c.whereFits }}</p></section>
      <section id="s6" class="scroll-mt-20"><h2 class="h-section"><span class="text-accent font-mono">06</span> مثال من الواقع</h2>
        <blockquote class="card p-4 border-r-4 !border-r-accent leading-loose">{{ c.realWorld }}</blockquote></section>

      <section id="s7" class="scroll-mt-20 space-y-4">
        <h2 class="h-section"><span class="text-accent font-mono">07–08</span> الكود الكامل والشرح سطرًا بسطر</h2>
        <p class="text-sm text-muted -mt-2">انقر رقم سطر ملوّن أو شرحه لإبرازه. يظهر لكل ملف مساره ومسؤوليته.</p>
        <CodeFileView v-for="(f, i) in c.code" :key="i" :file="f" />
        <div class="card p-4">
          <h3 class="font-semibold mb-2 flex items-center gap-2"><Code2 :size="16" class="text-accent" /> مسار التنفيذ <span class="text-xs text-muted font-normal">Execution flow</span></h3>
          <ol class="space-y-2 text-sm"><li v-for="(f, i) in c.flow" :key="i" class="flex gap-3"><span class="w-6 h-6 shrink-0 grid place-items-center rounded-sm bg-brand text-accent text-xs font-mono">{{ i + 1 }}</span><span class="leading-relaxed pt-0.5">{{ f }}</span></li></ol>
          <p v-if="c.expected" class="mt-3 text-sm p-3 bg-bg rounded-sm border border-line"><b class="text-ok">النتيجة المتوقعة:</b> {{ c.expected }}</p>
        </div>
      </section>

      <section id="s9" class="scroll-mt-20"><h2 class="h-section"><AlertTriangle :size="18" class="text-warn" /> <span class="text-accent font-mono">09</span> أخطاء شائعة</h2>
        <div class="grid gap-2"><div v-for="(m, i) in c.mistakes" :key="i" class="card p-3 grid sm:grid-cols-2 gap-3 text-sm">
          <div class="flex gap-2"><span class="text-bad font-bold">✗</span><span>{{ m.wrong }}</span></div>
          <div class="flex gap-2"><span class="text-ok font-bold">✓</span><span>{{ m.fix }}</span></div></div></div></section>
      <section id="s10" class="scroll-mt-20"><h2 class="h-section"><ShieldAlert :size="18" class="text-bad" /> <span class="text-accent font-mono">10</span> اعتبارات الأمان</h2>
        <ul class="card p-4 space-y-2 text-sm list-disc pr-8"><li v-for="(x, i) in c.security" :key="i" class="leading-relaxed">{{ x }}</li></ul></section>
      <section id="s11" class="scroll-mt-20"><h2 class="h-section"><Gauge :size="18" class="text-accent" /> <span class="text-accent font-mono">11</span> اعتبارات الأداء</h2>
        <ul class="card p-4 space-y-2 text-sm list-disc pr-8"><li v-for="(x, i) in c.performance" :key="i" class="leading-relaxed">{{ x }}</li></ul></section>

      <section id="s12" class="scroll-mt-20"><h2 class="h-section"><Dumbbell :size="18" class="text-accent" /> <span class="text-accent font-mono">12</span> تمرين عملي</h2>
        <div class="card p-5 space-y-3">
          <p class="leading-relaxed font-medium">{{ c.exercise.task }}</p>
          <ol v-if="c.exercise.steps" class="list-decimal pr-5 text-sm space-y-1"><li v-for="s in c.exercise.steps" :key="s">{{ s }}</li></ol>
          <p v-if="c.exercise.hint" class="text-sm text-muted"><b>تلميح:</b> {{ c.exercise.hint }}</p>
          <div class="flex flex-wrap gap-2">
            <button v-if="c.exercise.solution" class="btn-ghost" @click="showSolution = !showSolution">{{ showSolution ? 'إخفاء الحل' : 'عرض الحل' }}</button>
            <RouterLink v-if="c.exercise.challenge && challengeById[c.exercise.challenge]" :to="`/playground/${c.exercise.challenge}`" class="btn-primary">
              <Code2 :size="15" /> حل التحدي في ساحة الكود</RouterLink>
          </div>
          <CodeFileView v-if="showSolution && c.exercise.solution" :file="c.exercise.solution" />
        </div>
      </section>

      <section id="s13" class="scroll-mt-20"><h2 class="h-section"><span class="text-accent font-mono">13</span> اختبر فهمك <span class="text-xs text-muted font-normal">Quiz</span></h2>
        <QuizRunner :key="lesson.id" :questions="c.quiz" @finish="(s, n) => p.recordQuiz(`lesson:${lesson!.id}`, lesson!.titleAr, s, n)" /></section>

      <section id="notes" class="scroll-mt-20"><h2 class="h-section"><NotebookPen :size="18" class="text-accent" /> ملاحظاتي</h2>
        <textarea v-model="note" rows="4" class="input leading-relaxed" placeholder="ملاحظاتك الشخصية لهذا الدرس… تُحفظ تلقائيًا في متصفحك." aria-label="ملاحظات الدرس" /></section>
      <section v-if="related.length"><h2 class="h-section"><Link2 :size="18" class="text-accent" /> دروس مرتبطة</h2>
        <div class="flex flex-wrap gap-2"><template v-for="r in related" :key="r.id">
          <RouterLink v-if="r.content" :to="`/lessons/${r.id}`" class="btn-ghost">{{ r.titleAr }}</RouterLink>
          <span v-else class="chip">{{ r.titleAr }} (قيد الإعداد)</span></template></div></section>

      <nav class="flex justify-between gap-3 pt-4 border-t border-line" aria-label="التنقل بين الدروس">
        <RouterLink v-if="prev" :to="`/lessons/${prev.id}`" class="btn-ghost"><ArrowRight :size="15" /> {{ prev.titleAr }}</RouterLink><span v-else />
        <RouterLink v-if="next" :to="`/lessons/${next.id}`" class="btn-primary">{{ next.titleAr }} <ArrowLeft :size="15" /></RouterLink>
      </nav>
    </article>

    <aside class="hidden xl:block">
      <nav class="sticky top-20 card p-3" aria-label="منهجية الدرس">
        <div class="text-xs text-muted mb-2 px-2">منهجية الدرس (13 خطوة)</div>
        <button v-for="[tid, label] in toc" :key="tid" type="button" class="block w-full text-right px-2 py-1.5 text-sm text-muted hover:text-accent rounded-sm" @click="go(tid)">{{ label }}</button>
      </nav>
    </aside>
  </div>
</template>
