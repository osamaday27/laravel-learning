<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { BookOpen, Package, BookA, FolderKanban, Code2, Lock } from 'lucide-vue-next'
import { lessons, isAvailable } from '@/data/lessons'
import { modules, difficultyLabel, moduleById } from '@/data/modules'
import { glossary } from '@/data/glossary'
import { packages } from '@/data/packages'
import { projects } from '@/data/projects'
import { challenges } from '@/data/challenges'
import DifficultyChip from '@/components/ui/DifficultyChip.vue'

const route = useRoute()
const router = useRouter()
const q = ref((route.query.q as string) ?? '')
const mod = ref('all')
const diff = ref('all')
watch(() => route.query.q, v => { q.value = (v as string) ?? '' })
watch(q, v => router.replace({ query: { ...route.query, q: v || undefined } }))
const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ً-ْ]/g, '')
const match = (...f: (string | undefined)[]) => { const s = norm(q.value.trim()); return !!s && f.some(x => x && norm(x).includes(s)) }

const lessonHits = computed(() => lessons.filter(l => (mod.value === 'all' || l.module === mod.value) && (diff.value === 'all' || l.difficulty === diff.value)
  && match(l.title, l.titleAr, ...(l.content?.what ?? []), ...(l.content?.terms?.flatMap(t => [t.en, t.ar]) ?? []), ...(l.content?.code.map(c => c.code) ?? []))))
const pkgHits = computed(() => packages.filter(p => match(p.name, p.what, ...p.features)))
const termHits = computed(() => glossary.filter(t => match(t.en, t.ar, t.def)).slice(0, 12))
const projectHits = computed(() => projects.filter(p => match(p.title, p.titleAr, p.summary)))
const challengeHits = computed(() => challenges.filter(c => match(c.title, c.task, c.topic)))
const total = computed(() => lessonHits.value.length + pkgHits.value.length + termHits.value.length + projectHits.value.length + challengeHits.value.length)
</script>
<template>
  <div class="space-y-5">
    <h1 class="text-2xl font-bold">البحث</h1>
    <div class="flex flex-wrap gap-3">
      <input v-model="q" class="input flex-1 min-w-60" placeholder="مثال: wire:model، N+1، Sanctum، lockForUpdate…" autofocus aria-label="نص البحث" />
      <select v-model="mod" class="input !w-56" aria-label="الوحدة"><option value="all">كل الوحدات</option><option v-for="m in modules" :key="m.id" :value="m.id">{{ m.titleAr }}</option></select>
      <select v-model="diff" class="input !w-36" aria-label="المستوى"><option value="all">كل المستويات</option><option v-for="(v, k) in difficultyLabel" :key="k" :value="k">{{ v }}</option></select>
    </div>
    <p v-if="q.trim()" class="text-sm text-muted">{{ total }} نتيجة لـ "{{ q }}" — البحث يشمل نص الدروس والكود.</p>
    <section v-if="lessonHits.length"><h2 class="h-section"><BookOpen :size="17" class="text-accent" /> الدروس</h2>
      <div class="grid md:grid-cols-2 gap-2">
        <component :is="isAvailable(l.id) ? 'RouterLink' : 'div'" v-for="l in lessonHits" :key="l.id" :to="`/lessons/${l.id}`" class="card p-3 flex items-center gap-3" :class="isAvailable(l.id) ? 'hover:border-accent' : 'opacity-55'">
          <Lock v-if="!isAvailable(l.id)" :size="14" />
          <div class="flex-1 min-w-0"><div class="font-medium text-sm truncate">{{ l.titleAr }}</div><div class="text-xs text-muted">{{ moduleById[l.module].titleAr }}</div></div><DifficultyChip :level="l.difficulty" />
        </component>
      </div></section>
    <section v-if="pkgHits.length"><h2 class="h-section"><Package :size="17" class="text-accent" /> الحزم</h2>
      <div class="flex flex-wrap gap-2"><RouterLink v-for="x in pkgHits" :key="x.id" :to="`/packages/${x.id}`" class="btn-ghost font-mono ltr">{{ x.name }}</RouterLink></div></section>
    <section v-if="challengeHits.length"><h2 class="h-section"><Code2 :size="17" class="text-accent" /> التحديات</h2>
      <div class="flex flex-wrap gap-2"><RouterLink v-for="x in challengeHits" :key="x.id" :to="`/playground/${x.id}`" class="btn-ghost">{{ x.title }}</RouterLink></div></section>
    <section v-if="projectHits.length"><h2 class="h-section"><FolderKanban :size="17" class="text-accent" /> المشاريع</h2>
      <div class="flex flex-wrap gap-2"><RouterLink v-for="x in projectHits" :key="x.id" :to="`/projects/${x.id}`" class="btn-ghost">{{ x.titleAr }}</RouterLink></div></section>
    <section v-if="termHits.length"><h2 class="h-section"><BookA :size="17" class="text-accent" /> المصطلحات</h2>
      <div class="grid md:grid-cols-2 gap-2"><div v-for="t in termHits" :key="t.en" class="card p-3"><span class="term">{{ t.en }}</span> <b class="text-sm">{{ t.ar }}</b><p v-if="t.def" class="text-xs text-muted mt-1">{{ t.def }}</p></div></div></section>
    <p v-if="q.trim() && !total" class="text-muted">لا توجد نتائج. جرّب مصطلحًا إنجليزيًا أو كلمة أقصر.</p>
  </div>
</template>
