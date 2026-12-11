<script setup lang="ts">
import { computed, ref } from 'vue'
import { CheckCircle2, XCircle, RotateCcw, ArrowLeft } from 'lucide-vue-next'
import type { QuizQuestion } from '@/types'
import { typeLabel } from '@/data/quizzes'
import { highlight } from '@/utils/highlight'

type Q = QuizQuestion & { key?: string; lessonTitle?: string; lessonId?: string }
const props = defineProps<{ questions: Q[] }>()
const emit = defineEmits<{ finish: [score: number, total: number] }>()

const pool = ref<Q[]>([...props.questions])
const idx = ref(0)
const picked = ref<number | null>(null)
const results = ref<Record<string, boolean>>({})
const done = ref(false)
const q = computed(() => pool.value[idx.value])
const keyOf = (x: Q) => x.key ?? x.id
const score = computed(() => Object.values(results.value).filter(Boolean).length)
const wrong = computed(() => props.questions.filter(x => results.value[keyOf(x)] === false))
const letters = ['أ', 'ب', 'ج', 'د', 'هـ']

function choose(i: number) { if (picked.value !== null) return; picked.value = i; results.value[keyOf(q.value)] = i === q.value.answer }
function next() {
  picked.value = null
  if (idx.value < pool.value.length - 1) idx.value++
  else { done.value = true; emit('finish', score.value, props.questions.length) }
}
function retryWrong() { pool.value = [...wrong.value]; idx.value = 0; picked.value = null; done.value = false }
function restart() { pool.value = [...props.questions]; results.value = {}; idx.value = 0; picked.value = null; done.value = false }
</script>

<template>
  <div class="card p-5">
    <template v-if="!done && q">
      <div class="flex items-center justify-between text-xs text-muted mb-3">
        <span class="chip">{{ typeLabel[q.type] }}</span><span class="font-mono">{{ idx + 1 }} / {{ pool.length }}</span>
      </div>
      <p v-if="q.lessonTitle" class="text-xs text-muted mb-1">من درس: {{ q.lessonTitle }}</p>
      <h4 class="font-semibold mb-3 leading-relaxed">{{ q.question }}</h4>
      <pre v-if="q.code" class="code mb-4"><code v-html="highlight(q.code, 'php')" /></pre>
      <div class="grid gap-2">
        <button v-for="(o, i) in q.options" :key="i" type="button" :disabled="picked !== null" @click="choose(i)"
          class="text-right px-4 py-3 border rounded-sm text-sm transition-colors flex items-center gap-3"
          :class="picked === null ? 'border-line hover:border-accent hover:bg-surface-2' : i === q.answer ? 'border-ok bg-ok/10' : i === picked ? 'border-bad bg-bad/10' : 'border-line opacity-60'">
          <span class="w-6 h-6 shrink-0 grid place-items-center text-xs border border-line rounded-sm">{{ letters[i] }}</span>
          <span class="flex-1">{{ o }}</span>
          <CheckCircle2 v-if="picked !== null && i === q.answer" :size="18" class="text-ok" />
          <XCircle v-else-if="picked === i" :size="18" class="text-bad" />
        </button>
      </div>
      <Transition name="fade">
        <div v-if="picked !== null" class="mt-4 p-4 rounded-sm border text-sm leading-relaxed" aria-live="polite"
          :class="picked === q.answer ? 'border-ok/40 bg-ok/5' : 'border-bad/40 bg-bad/5'">
          <b>{{ picked === q.answer ? 'إجابة صحيحة ✓' : 'إجابة غير صحيحة' }}</b>
          <p v-if="picked !== q.answer" class="mt-1">الإجابة الصحيحة: <b>{{ q.options[q.answer] }}</b></p>
          <p class="mt-2"><b>الشرح:</b> {{ q.explanation }}</p>
          <p v-if="picked !== q.answer && q.whyWrong?.[picked]" class="mt-1 text-muted">{{ q.whyWrong[picked] }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <button class="btn-primary" @click="next">{{ idx < pool.length - 1 ? 'السؤال التالي' : 'عرض النتيجة' }} <ArrowLeft :size="15" /></button>
            <RouterLink v-if="q.lessonId && picked !== q.answer" :to="`/lessons/${q.lessonId}`" class="btn-ghost">راجع الدرس</RouterLink>
          </div>
        </div>
      </Transition>
    </template>
    <div v-else class="text-center py-4">
      <div class="text-4xl font-bold font-mono" :class="score === questions.length ? 'text-ok' : score / questions.length >= .6 ? 'text-accent' : 'text-bad'">{{ score }} / {{ questions.length }}</div>
      <p class="text-muted mt-1">{{ Math.round(score / questions.length * 100) }}% — {{ score === questions.length ? 'ممتاز! إتقان كامل.' : score / questions.length >= .6 ? 'جيد، راجع الأخطاء لتثبيت الفهم.' : 'راجع الدروس المرتبطة ثم أعد المحاولة.' }}</p>
      <div class="flex flex-wrap justify-center gap-2 mt-4">
        <button v-if="wrong.length" class="btn-primary" @click="retryWrong"><RotateCcw :size="15" /> إعادة الأسئلة الخاطئة ({{ wrong.length }})</button>
        <button class="btn-ghost" @click="restart">إعادة الاختبار كاملًا</button>
      </div>
    </div>
  </div>
</template>
