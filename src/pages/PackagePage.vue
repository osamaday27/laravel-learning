<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ExternalLink, CheckCircle2, XCircle, AlertTriangle, ShieldAlert, Shuffle, Hammer, TerminalSquare, Settings2, Sparkles } from 'lucide-vue-next'
import { packageById, categories } from '@/data/packages'
import { useProgress } from '@/stores/progress'
import CodeFileView from '@/components/lessons/CodeFileView.vue'
import NotFoundPage from './NotFoundPage.vue'

const route = useRoute()
const p = useProgress()
const pkg = computed(() => packageById[route.params.id as string])
const cat = computed(() => categories.find(c => c.id === pkg.value?.category))
watch(pkg, v => { if (v) p.readPackage(v.id, v.name) }, { immediate: true })
</script>
<template>
  <NotFoundPage v-if="!pkg" />
  <div v-else class="space-y-6 max-w-5xl">
    <header class="card p-6 !bg-deep">
      <div class="text-xs text-accent">{{ cat?.titleAr }}{{ pkg.official ? ' · حزمة رسمية من Laravel' : '' }}</div>
      <h1 class="text-2xl font-bold font-mono ltr text-right mt-1">{{ pkg.name }}</h1>
      <p class="mt-3 leading-loose">{{ pkg.what }}</p>
      <a :href="pkg.docs" target="_blank" rel="noopener" class="btn-ghost mt-4 inline-flex"><ExternalLink :size="15" /> التوثيق الرسمي</a>
    </header>

    <section class="grid md:grid-cols-2 gap-4">
      <div class="card p-4"><h2 class="font-semibold mb-2">المشكلة التي تحلها</h2><p class="text-sm leading-relaxed">{{ pkg.problem }}</p></div>
      <div class="card p-4"><h2 class="font-semibold mb-2">متى تستخدمها / متى لا</h2>
        <ul class="text-sm space-y-1.5"><li v-for="x in pkg.whenToUse" :key="x" class="flex gap-2"><CheckCircle2 :size="15" class="text-ok shrink-0 mt-0.5" />{{ x }}</li>
          <li v-for="x in pkg.whenNot ?? []" :key="x" class="flex gap-2"><XCircle :size="15" class="text-bad shrink-0 mt-0.5" />{{ x }}</li></ul></div>
    </section>

    <section class="card p-4">
      <h2 class="font-semibold mb-3">التوافق <span class="text-xs text-muted font-normal">آخر مراجعة: {{ pkg.compat.checked }}</span></h2>
      <p class="text-sm text-muted mb-3">{{ pkg.compat.summary }}</p>
      <div class="overflow-x-auto"><table class="w-full text-sm">
        <thead><tr class="text-xs text-muted border-b border-line text-right"><th class="py-2 px-2">إصدار الحزمة</th><th class="px-2">Laravel</th><th class="px-2">PHP</th><th class="px-2">ملاحظة</th></tr></thead>
        <tbody><tr v-for="r in pkg.compat.rows" :key="r.pkg" class="border-b border-line/50"><td class="py-2 px-2 font-mono ltr text-right">{{ r.pkg }}</td><td class="px-2">{{ r.laravel }}</td><td class="px-2">{{ r.php }}</td><td class="px-2 text-muted">{{ r.note ?? '—' }}</td></tr></tbody>
      </table></div>
    </section>

    <section class="space-y-3">
      <h2 class="h-section"><TerminalSquare :size="18" class="text-accent" /> التثبيت</h2>
      <CodeFileView :file="{ path: 'terminal', lang: 'bash', code: pkg.install }" />
      <div class="card p-4 text-sm leading-relaxed"><b class="flex items-center gap-2 mb-1"><Settings2 :size="15" class="text-accent" /> الإعداد</b>{{ pkg.configuration }}</div>
      <div v-if="pkg.commands.length" class="card overflow-hidden"><table class="w-full text-sm">
        <tbody><tr v-for="c in pkg.commands" :key="c.cmd" class="border-b border-line/50 last:border-0"><td class="p-2.5 font-mono text-xs ltr text-left text-accent">{{ c.cmd }}</td><td class="p-2.5">{{ c.desc }}</td></tr></tbody></table></div>
    </section>

    <section><h2 class="h-section"><Sparkles :size="18" class="text-accent" /> الميزات الرئيسية</h2>
      <div class="flex flex-wrap gap-2"><span v-for="f in pkg.features" :key="f" class="chip !text-sm">{{ f }}</span></div></section>

    <section class="space-y-3"><h2 class="h-section">أمثلة عملية</h2><CodeFileView v-for="(f, i) in pkg.code" :key="i" :file="f" /></section>

    <section class="card p-5"><h2 class="h-section"><Hammer :size="18" class="text-accent" /> مشروع مصغر: {{ pkg.miniProject.title }}</h2>
      <ol class="space-y-2 text-sm"><li v-for="(s, i) in pkg.miniProject.steps" :key="i" class="flex gap-3"><span class="w-6 h-6 shrink-0 grid place-items-center rounded-sm bg-brand text-accent text-xs font-mono">{{ i + 1 }}</span><span class="pt-0.5">{{ s }}</span></li></ol></section>

    <section class="grid md:grid-cols-3 gap-4">
      <div class="card p-4"><h3 class="font-semibold mb-2 flex items-center gap-2"><AlertTriangle :size="16" class="text-warn" /> أخطاء شائعة</h3><ul class="text-sm space-y-1.5 list-disc pr-5"><li v-for="x in pkg.mistakes" :key="x">{{ x }}</li></ul></div>
      <div class="card p-4"><h3 class="font-semibold mb-2 flex items-center gap-2"><ShieldAlert :size="16" class="text-bad" /> الأمان</h3><ul class="text-sm space-y-1.5 list-disc pr-5"><li v-for="x in pkg.security" :key="x">{{ x }}</li><li v-if="!pkg.security.length" class="text-muted list-none">لا اعتبارات خاصة.</li></ul></div>
      <div class="card p-4"><h3 class="font-semibold mb-2 flex items-center gap-2"><Shuffle :size="16" class="text-accent" /> البدائل</h3><ul class="text-sm space-y-1.5 list-disc pr-5"><li v-for="x in pkg.alternatives" :key="x">{{ x }}</li></ul></div>
    </section>
  </div>
</template>
