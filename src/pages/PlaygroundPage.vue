<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Play, RotateCcw, Copy, Check, Eye, EyeOff, CheckCircle2, XCircle, Info, TerminalSquare, Columns2 } from 'lucide-vue-next'
import { challenges, challengeById } from '@/data/challenges'
import { useProgress } from '@/stores/progress'
import MonacoEditor from '@/components/code-editor/MonacoEditor.vue'
import CodeFileView from '@/components/lessons/CodeFileView.vue'
import DifficultyChip from '@/components/ui/DifficultyChip.vue'

const route = useRoute()
const router = useRouter()
const p = useProgress()
const ch = computed(() => challengeById[route.params.id as string] ?? challenges[0])
const DRAFT = (id: string) => `lea:draft:${id}`
const code = ref('')
const result = ref<{ ok: boolean; items: { ok: boolean; message: string }[] } | null>(null)
const showSolution = ref(false)
const copied = ref(false)

function loadDraft() {
  let saved: string | null = null
  try { saved = localStorage.getItem(DRAFT(ch.value.id)) } catch { /* ignore */ }
  code.value = saved ?? ch.value.starter
  result.value = null; showSolution.value = false
}
watch(() => ch.value.id, loadDraft, { immediate: true })
watch(code, v => { try { localStorage.setItem(DRAFT(ch.value.id), v) } catch { /* ignore */ } })

function run() {
  const items = ch.value.checks.map(c => {
    const found = new RegExp(c.pattern, c.flags ?? 'm').test(code.value)
    return { ok: found === c.mustMatch, message: c.message }
  })
  const ok = items.every(i => i.ok)
  result.value = { ok, items }
  if (ok) p.solveChallenge(ch.value.id, ch.value.title)
}
function reset() { code.value = ch.value.starter; result.value = null }
async function copy() { try { await navigator.clipboard.writeText(code.value); copied.value = true; setTimeout(() => (copied.value = false), 1500) } catch { /* blocked */ } }
</script>

<template>
  <div class="space-y-4">
    <header>
      <h1 class="text-2xl font-bold">ساحة الكود <span class="text-muted text-base font-normal">Interactive Code Playground</span></h1>
      <div class="card p-3 mt-3 flex gap-2 text-sm !border-warn/50 leading-relaxed"><Info :size="17" class="text-warn shrink-0 mt-0.5" />
        <span>هذه <b>ليست بيئة Laravel حقيقية</b> ولا ينفَّذ أي كود PHP في المتصفح أو على أي خادم. زر "تشغيل محاكاة" يفحص كودك بفحوص ثابتة لأنماط محددة، ثم يعرض النتيجة المتوقعة الموثقة. لتشغيل الكود فعليًا اتبع قسم "التشغيل محليًا".</span></div>
    </header>

    <div class="grid lg:grid-cols-[240px_minmax(0,1fr)] gap-4">
      <nav class="card p-2 h-fit lg:sticky lg:top-20" aria-label="التحديات">
        <button v-for="c in challenges" :key="c.id" type="button" @click="router.push(`/playground/${c.id}`)"
          class="w-full text-right px-3 py-2 rounded-sm text-sm flex items-center gap-2 transition-colors"
          :class="c.id === ch.id ? 'bg-surface-2 text-fg font-semibold' : 'text-muted hover:text-fg'">
          <CheckCircle2 v-if="p.s.challenges.includes(c.id)" :size="14" class="text-ok shrink-0" /><span v-else class="w-3.5 shrink-0" />
          <span class="flex-1 truncate">{{ c.title }}</span><span class="text-[10px] chip">{{ c.topic }}</span>
        </button>
      </nav>

      <div class="space-y-4 min-w-0">
        <div class="card p-4">
          <div class="flex flex-wrap items-center gap-2 mb-1"><h2 class="font-bold text-lg">{{ ch.title }}</h2><DifficultyChip :level="ch.difficulty" />
            <RouterLink v-if="ch.lesson" :to="`/lessons/${ch.lesson}`" class="text-xs text-accent ms-auto">الدرس المرتبط ←</RouterLink></div>
          <p class="leading-relaxed">{{ ch.task }}</p>
          <p class="text-xs text-muted mt-1">الملف: <code class="ltr font-mono">{{ ch.file }}</code></p>
        </div>

        <div class="flex flex-wrap gap-2">
          <button class="btn-primary" @click="run"><Play :size="15" /> تشغيل محاكاة</button>
          <button class="btn-ghost" @click="reset"><RotateCcw :size="15" /> إعادة الكود</button>
          <button class="btn-ghost" @click="copy"><Check v-if="copied" :size="15" /><Copy v-else :size="15" /> {{ copied ? 'تم النسخ' : 'نسخ' }}</button>
          <button class="btn-ghost ms-auto" @click="showSolution = !showSolution"><EyeOff v-if="showSolution" :size="15" /><Eye v-else :size="15" /> {{ showSolution ? 'إخفاء الحل' : 'قبل / بعد (الحل)' }}</button>
        </div>

        <MonacoEditor :key="ch.id" v-model="code" language="php" height="400px" />

        <Transition name="fade">
          <div v-if="result" class="card p-4" :class="result.ok ? '!border-ok/60' : '!border-bad/60'" aria-live="polite">
            <h3 class="font-semibold flex items-center gap-2" :class="result.ok ? 'text-ok' : 'text-bad'">
              <CheckCircle2 v-if="result.ok" :size="18" /><XCircle v-else :size="18" />{{ result.ok ? 'اجتاز كل الفحوص' : 'بعض الفحوص لم تنجح' }}</h3>
            <p class="text-sm text-muted mt-1">{{ result.items.filter(i => i.ok).length }} من {{ result.items.length }} فحوص ناجحة.</p>
            <ul v-if="!result.ok" class="mt-2 space-y-1 text-sm"><li v-for="(i, k) in result.items.filter(x => !x.ok)" :key="k" class="flex gap-2">
              <span class="text-bad">✗</span>{{ i.message }}</li></ul>
            <div v-if="result.ok" class="mt-3">
              <div class="text-xs text-muted mb-1 flex items-center gap-1"><TerminalSquare :size="13" /> المخرجات المتوقعة (موثقة، وليست تنفيذًا فعليًا)</div>
              <pre class="code text-xs"><code>{{ ch.expected }}</code></pre>
            </div>
          </div>
        </Transition>

        <div v-if="showSolution" class="space-y-2">
          <h3 class="font-semibold flex items-center gap-2"><Columns2 :size="16" class="text-accent" /> قبل وبعد</h3>
          <div class="grid xl:grid-cols-2 gap-3">
            <div><div class="text-xs text-bad mb-1">قبل (Before)</div><CodeFileView :file="{ path: ch.file, lang: 'php', code: ch.starter }" compact /></div>
            <div><div class="text-xs text-ok mb-1">بعد (After)</div><CodeFileView :file="{ path: ch.file, lang: 'php', code: ch.solution, notes: ch.lineNotes.map(n => ({ lines: String(n.line), text: n.text })) }" /></div>
          </div>
        </div>

        <div class="grid md:grid-cols-2 gap-4">
          <div class="card p-4"><h3 class="font-semibold mb-2">شرح الأخطاء المحتملة</h3>
            <dl class="space-y-2 text-sm"><template v-for="e in ch.errors" :key="e.error"><dt class="font-mono text-xs text-bad ltr text-left">{{ e.error }}</dt><dd class="leading-relaxed">{{ e.meaning }}</dd></template></dl></div>
          <div class="card p-4"><h3 class="font-semibold mb-2">التشغيل محليًا</h3><p class="text-sm leading-relaxed">{{ ch.runLocally }}</p></div>
        </div>
      </div>
    </div>
  </div>
</template>
